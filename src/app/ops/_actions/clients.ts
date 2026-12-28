'use server';

import { redirect } from 'next/navigation';
import { actionUser, actionUserWith, logAudit } from '@/lib/ops/auth';
import { one, run } from '@/lib/ops/db';
import { can, uid, type ClientStatus } from '@/lib/ops/constants';
import { closeAutoTask, cancelAutoTask, ensureAutoTask, getClientRaw, getClientScoped } from '@/lib/ops/data';
import { addDays, dueFromDate, fromDateInput, todaySH } from '@/lib/ops/time';
import { nnum, safeReturn, sn, s } from './util';

export async function createClientAction(fd: FormData) {
  const user = await actionUserWith('clients.create');
  const name = s(fd, 'name');
  if (!name) redirect('/ops/clients/new?error=name');
  const id = uid();
  const now = new Date().toISOString();
  const assigned = can(user.role, 'clients.assign') ? sn(fd, 'assigned_to') || user.id : user.id;
  const followUp = s(fd, 'next_follow_up_at');
  await run(
    `INSERT INTO ops_clients (id, name, country, email, phone, contact_channel, preferred_language, party_size, travel_dates, destinations, days, budget_range, preferences, special_needs, assigned_to, status, source, notes, created_by, created_at, updated_at, next_follow_up_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'new_inquiry', ?, ?, ?, ?, ?, ?)`,
    [
      id,
      name,
      sn(fd, 'country'),
      sn(fd, 'email'),
      sn(fd, 'phone'),
      sn(fd, 'contact_channel'),
      sn(fd, 'preferred_language'),
      nnum(fd, 'party_size'),
      sn(fd, 'travel_dates'),
      sn(fd, 'destinations'),
      nnum(fd, 'days'),
      sn(fd, 'budget_range'),
      sn(fd, 'preferences'),
      sn(fd, 'special_needs'),
      assigned,
      sn(fd, 'source'),
      sn(fd, 'notes'),
      user.id,
      now,
      now,
      followUp ? dueFromDate(followUp) : null,
    ],
  );
  await run(
    `INSERT INTO ops_status_history (id, client_id, from_status, to_status, note, changed_by, created_at) VALUES (?, ?, NULL, 'new_inquiry', ?, ?, ?)`,
    [uid(), id, 'Client created', user.id, now],
  );
  await run(
    `INSERT INTO ops_interactions (id, client_id, type, summary, body, occurred_at, created_by, created_at) VALUES (?, ?, 'inquiry_received', ?, ?, ?, ?, ?)`,
    [uid(), id, 'New inquiry received', sn(fd, 'notes'), now, user.id, now],
  );
  await logAudit(user.id, 'client.create', 'client', id, name);
  await ensureAutoTask({
    key: `inquiry_reply:${id}`,
    type: 'inquiry_reply',
    title: `Reply to new inquiry — ${name}`,
    clientId: id,
    dueAt: new Date(Date.now() + 4 * 3600000).toISOString(),
    priority: 'high',
    assignedTo: assigned,
    note: 'First reply to a new inquiry — aim for within 4 hours.',
  });
  redirect(`/ops/clients/${id}?created=1`);
}

export async function updateClientAction(fd: FormData) {
  const user = await actionUserWith('clients.edit');
  const id = s(fd, 'id');
  const existing = await getClientRaw(id);
  if (!existing) redirect('/ops/clients?error=notfound');
  const assigned = can(user.role, 'clients.assign') ? sn(fd, 'assigned_to') || existing.assigned_to : existing.assigned_to;
  const followUp = s(fd, 'next_follow_up_at');
  await run(
    `UPDATE ops_clients SET name=?, country=?, email=?, phone=?, contact_channel=?, preferred_language=?, party_size=?, travel_dates=?, destinations=?, days=?, budget_range=?, preferences=?, special_needs=?, assigned_to=?, source=?, notes=?, next_follow_up_at=?, updated_at=? WHERE id=?`,
    [
      s(fd, 'name') || existing.name,
      sn(fd, 'country'),
      sn(fd, 'email'),
      sn(fd, 'phone'),
      sn(fd, 'contact_channel'),
      sn(fd, 'preferred_language'),
      nnum(fd, 'party_size'),
      sn(fd, 'travel_dates'),
      sn(fd, 'destinations'),
      nnum(fd, 'days'),
      sn(fd, 'budget_range'),
      sn(fd, 'preferences'),
      sn(fd, 'special_needs'),
      assigned,
      sn(fd, 'source'),
      sn(fd, 'notes'),
      followUp ? dueFromDate(followUp) : null,
      new Date().toISOString(),
      id,
    ],
  );
  await logAudit(user.id, 'client.update', 'client', id, null);
  redirect(`/ops/clients/${id}?saved=1`);
}

export async function changeStatusAction(fd: FormData) {
  const user = await actionUserWith('clients.status');
  const id = s(fd, 'id');
  const client = await getClientScoped(id, user);
  if (!client) redirect('/ops/clients?error=notfound');
  const next = s(fd, 'status') as ClientStatus;
  const note = sn(fd, 'note');
  if (!next || next === client.status) redirect(`/ops/clients/${id}`);
  const now = new Date().toISOString();
  await run(`UPDATE ops_clients SET status=?, updated_at=? WHERE id=?`, [next, now, id]);
  await run(`INSERT INTO ops_status_history (id, client_id, from_status, to_status, note, changed_by, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)`, [
    uid(),
    id,
    client.status,
    next,
    note,
    user.id,
    now,
  ]);

  // Housekeeping on automatic tasks that belong to an earlier stage.
  if (next !== 'new_inquiry') await closeAutoTask(`inquiry_reply:${id}`, user.id);
  if (next !== 'awaiting_information') await closeAutoTask(`info_needed:${id}`, user.id);
  if (['quotation_sent', 'follow_up', 'confirmed', 'lost', 'completed'].includes(next)) await closeAutoTask(`quote_prepare:${id}`, user.id);
  if (next === 'lost') {
    const open = await one<{ id: string }>(`SELECT id FROM ops_quotations WHERE client_id=? AND status='sent'`, [id]);
    if (open) await cancelAutoTask(`quote_followup:${open.id}`, user.id);
  }
  if (next === 'follow_up' && !client.next_follow_up_at) {
    await run(`UPDATE ops_clients SET next_follow_up_at=? WHERE id=?`, [dueFromDate(addDays(todaySH(), 3)), id]);
  }
  await logAudit(user.id, 'client.status_change', 'client', id, `${client.status} -> ${next}${note ? ' | ' + note : ''}`);
  redirect(`/ops/clients/${id}?status=1`);
}

export async function addInteractionAction(fd: FormData) {
  const user = await actionUserWith('interactions.log');
  const id = s(fd, 'client_id');
  const client = await getClientScoped(id, user);
  if (!client) redirect('/ops/clients?error=notfound');
  const type = s(fd, 'type') || 'note';
  const summary = s(fd, 'summary');
  const body = sn(fd, 'body');
  if (!summary && !body) redirect(`/ops/clients/${id}?error=empty`);
  const now = new Date().toISOString();
  await run(
    `INSERT INTO ops_interactions (id, client_id, type, summary, body, occurred_at, created_by, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [uid(), id, type, summary || null, body, now, user.id, now],
  );
  await run(`UPDATE ops_clients SET last_contact_at=?, updated_at=? WHERE id=?`, [now, now, id]);
  await logAudit(user.id, 'interaction.create', 'client', id, `${type}: ${(summary || '').slice(0, 80)}`);
  redirect(`/ops/clients/${id}?logged=1#timeline`);
}

export async function setFollowUpAction(fd: FormData) {
  const user = await actionUserWith('clients.status');
  const id = s(fd, 'id');
  const client = await getClientScoped(id, user);
  if (!client) redirect('/ops/clients?error=notfound');
  const date = s(fd, 'next_follow_up_at');
  await run(`UPDATE ops_clients SET next_follow_up_at=?, updated_at=? WHERE id=?`, [fromDateInput(date), new Date().toISOString(), id]);
  await logAudit(user.id, 'client.followup_set', 'client', id, date || 'cleared');
  redirect(`/ops/clients/${id}?saved=1`);
}
