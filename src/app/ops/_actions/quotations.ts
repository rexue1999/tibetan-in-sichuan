'use server';

import { redirect } from 'next/navigation';
import { actionUserWith, logAudit } from '@/lib/ops/auth';
import { one, run } from '@/lib/ops/db';
import { uid } from '@/lib/ops/constants';
import { cancelAutoTask, closeAutoTask, getClientRaw, getQuotation } from '@/lib/ops/data';
import { addDays, dueFromDate, todaySH } from '@/lib/ops/time';
import { nnum, safeReturn, sn, s } from './util';

function quotationFields(fd: FormData) {
  return {
    product: sn(fd, 'product'),
    destination: sn(fd, 'destination'),
    travel_date: sn(fd, 'travel_date'),
    party_size: nnum(fd, 'party_size'),
    vehicle_type: sn(fd, 'vehicle_type'),
    days: nnum(fd, 'days'),
    daily_rate: nnum(fd, 'daily_rate'),
    extras: sn(fd, 'extras'),
    total: nnum(fd, 'total'),
    currency: s(fd, 'currency') || 'CNY',
    inclusions: sn(fd, 'inclusions'),
    exclusions: sn(fd, 'exclusions'),
    valid_until: sn(fd, 'valid_until'),
    notes: sn(fd, 'notes'),
  };
}

export async function createQuotationAction(fd: FormData) {
  const user = await actionUserWith('quotations.manage');
  const clientId = s(fd, 'client_id');
  const client = await getClientRaw(clientId);
  if (!client) redirect('/ops/clients');
  const f = quotationFields(fd);
  const id = uid();
  const now = new Date().toISOString();
  await run(
    `INSERT INTO ops_quotations (id, client_id, product, destination, travel_date, party_size, vehicle_type, days, daily_rate, extras, total, currency, inclusions, exclusions, valid_until, status, notes, created_by, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'draft', ?, ?, ?, ?)`,
    [
      id,
      clientId,
      f.product,
      f.destination,
      f.travel_date,
      f.party_size,
      f.vehicle_type,
      f.days,
      f.daily_rate,
      f.extras,
      f.total,
      f.currency,
      f.inclusions,
      f.exclusions,
      f.valid_until,
      f.notes,
      user.id,
      now,
      now,
    ],
  );
  await logAudit(user.id, 'quotation.create', 'quotation', id, `${client.name} | total ${f.currency} ${f.total ?? '—'}`);
  redirect(`/ops/clients/${clientId}?quotation=1#quotations`);
}

export async function updateQuotationAction(fd: FormData) {
  const user = await actionUserWith('quotations.manage');
  const id = s(fd, 'id');
  const q = await getQuotation(id);
  if (!q) redirect('/ops/quotations');
  const f = quotationFields(fd);
  await run(
    `UPDATE ops_quotations SET product=?, destination=?, travel_date=?, party_size=?, vehicle_type=?, days=?, daily_rate=?, extras=?, total=?, currency=?, inclusions=?, exclusions=?, valid_until=?, notes=?, updated_at=? WHERE id=?`,
    [
      f.product,
      f.destination,
      f.travel_date,
      f.party_size,
      f.vehicle_type,
      f.days,
      f.daily_rate,
      f.extras,
      f.total,
      f.currency,
      f.inclusions,
      f.exclusions,
      f.valid_until,
      f.notes,
      new Date().toISOString(),
      id,
    ],
  );
  await logAudit(user.id, 'quotation.update', 'quotation', id, null);
  redirect(safeReturn(fd, `/ops/clients/${q.client_id}?saved=1#quotations`));
}

export async function setQuotationStatusAction(fd: FormData) {
  const user = await actionUserWith('quotations.manage');
  const id = s(fd, 'id');
  const next = s(fd, 'status');
  const q = await getQuotation(id);
  if (!q) redirect('/ops/quotations');
  if (!['draft', 'sent', 'accepted', 'declined', 'expired'].includes(next)) redirect(`/ops/clients/${q.client_id}`);
  const now = new Date().toISOString();
  const client = await getClientRaw(q.client_id);

  if (next === 'sent') {
    await run(`UPDATE ops_quotations SET status='sent', sent_at=coalesce(sent_at, ?), updated_at=? WHERE id=?`, [now, now, id]);
    const early = ['new_inquiry', 'awaiting_information', 'qualified', 'planning', 'follow_up'];
    if (client && early.includes(client.status)) {
      await run(`UPDATE ops_clients SET status='quotation_sent', updated_at=? WHERE id=?`, [now, client.id]);
      await run(`INSERT INTO ops_status_history (id, client_id, from_status, to_status, note, changed_by, created_at) VALUES (?, ?, ?, 'quotation_sent', ?, ?, ?)`, [
        uid(),
        client.id,
        client.status,
        `Quotation sent (${q.currency} ${q.total ?? '—'})`,
        user.id,
        now,
      ]);
      await closeAutoTask(`quote_prepare:${client.id}`, user.id);
    }
    await run(`UPDATE ops_clients SET next_follow_up_at=?, last_contact_at=?, updated_at=? WHERE id=?`, [dueFromDate(addDays(todaySH(), 3)), now, now, q.client_id]);
    await run(
      `INSERT INTO ops_interactions (id, client_id, type, summary, body, occurred_at, created_by, created_at) VALUES (?, ?, 'quotation_sent', ?, ?, ?, ?, ?)`,
      [uid(), q.client_id, 'Quotation sent', `${q.destination || ''} · ${q.currency} ${q.total ?? '—'} · valid until ${q.valid_until || '—'}`, now, user.id, now],
    );
    await logAudit(user.id, 'quotation.sent', 'quotation', id, `${q.currency} ${q.total ?? '—'}`);
  } else {
    await run(`UPDATE ops_quotations SET status=?, updated_at=? WHERE id=?`, [next, now, id]);
    if (next === 'accepted' || next === 'declined' || next === 'expired') {
      await cancelAutoTask(`quote_followup:${id}`, user.id);
    }
    await logAudit(user.id, `quotation.${next}`, 'quotation', id, null);
  }
  redirect(`/ops/clients/${q.client_id}?quotation=1#quotations`);
}
