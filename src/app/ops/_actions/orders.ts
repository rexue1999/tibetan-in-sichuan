'use server';

import { redirect } from 'next/navigation';
import { actionUserWith, logAudit } from '@/lib/ops/auth';
import { run } from '@/lib/ops/db';
import { uid } from '@/lib/ops/constants';
import { cancelAutoTask, closeAutoTask, ensureAutoTask, ensureReviewForOrder, getClientRaw, getOrder, getQuotation } from '@/lib/ops/data';
import { addDays, dueFromDate, todaySH } from '@/lib/ops/time';
import { nnum, safeReturn, sn, s } from './util';

function orderFields(fd: FormData) {
  return {
    confirmation_date: sn(fd, 'confirmation_date'),
    vehicle: sn(fd, 'vehicle'),
    driver: sn(fd, 'driver'),
    guide: sn(fd, 'guide'),
    party_size: nnum(fd, 'party_size'),
    payment_status: s(fd, 'payment_status') || 'unpaid',
    amount_total: nnum(fd, 'amount_total'),
    amount_paid: nnum(fd, 'amount_paid') ?? 0,
    important_terms: sn(fd, 'important_terms'),
    pre_trip_todos: sn(fd, 'pre_trip_todos'),
    trip_start_date: sn(fd, 'trip_start_date'),
    trip_end_date: sn(fd, 'trip_end_date'),
  };
}

export async function createOrderAction(fd: FormData) {
  const user = await actionUserWith('orders.manage');
  const clientId = s(fd, 'client_id');
  const client = await getClientRaw(clientId);
  if (!client) redirect('/ops/clients');
  const f = orderFields(fd);
  const quotationId = sn(fd, 'quotation_id');
  const id = uid();
  const now = new Date().toISOString();
  await run(
    `INSERT INTO ops_orders (id, client_id, quotation_id, confirmation_date, vehicle, driver, guide, party_size, payment_status, amount_total, amount_paid, important_terms, pre_trip_todos, trip_start_date, trip_end_date, status, created_by, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'confirmed', ?, ?, ?)`,
    [
      id,
      clientId,
      quotationId,
      f.confirmation_date || todaySH(),
      f.vehicle,
      f.driver,
      f.guide,
      f.party_size,
      f.payment_status,
      f.amount_total,
      f.amount_paid,
      f.important_terms,
      f.pre_trip_todos,
      f.trip_start_date,
      f.trip_end_date,
      user.id,
      now,
      now,
    ],
  );
  if (quotationId) {
    await run(`UPDATE ops_quotations SET status='accepted', updated_at=? WHERE id=? AND status IN ('draft','sent')`, [now, quotationId]);
    await cancelAutoTask(`quote_followup:${quotationId}`, user.id);
  }
  if (client.status !== 'completed') {
    await run(`UPDATE ops_clients SET status='confirmed', updated_at=? WHERE id=?`, [now, clientId]);
    await run(`INSERT INTO ops_status_history (id, client_id, from_status, to_status, note, changed_by, created_at) VALUES (?, ?, ?, 'confirmed', ?, ?, ?)`, [
      uid(),
      clientId,
      client.status,
      'Order created',
      user.id,
      now,
    ]);
  }
  await run(
    `INSERT INTO ops_interactions (id, client_id, type, summary, body, occurred_at, created_by, created_at) VALUES (?, ?, 'booking_confirmed', ?, ?, ?, ?, ?)`,
    [uid(), clientId, 'Booking confirmed', `Order ${id.slice(0, 8)} · ${f.vehicle || ''} · ${f.trip_start_date || ''} → ${f.trip_end_date || ''}`, now, user.id, now],
  );
  await logAudit(user.id, 'order.create', 'order', id, `${client.name} | ${f.vehicle || ''}`);
  await ensureAutoTask({
    key: `order_confirm:${id}`,
    type: 'order_confirm',
    title: `Confirm order details — ${client.name}`,
    clientId,
    orderId: id,
    dueAt: dueFromDate(addDays(todaySH(), 1)),
    priority: 'high',
    assignedTo: client.assigned_to,
  });
  redirect(`/ops/clients/${clientId}?order=1#orders`);
}

export async function updateOrderAction(fd: FormData) {
  const user = await actionUserWith('orders.manage');
  const id = s(fd, 'id');
  const existing = await getOrder(id);
  if (!existing) redirect('/ops/orders');
  const f = orderFields(fd);
  await run(
    `UPDATE ops_orders SET confirmation_date=?, vehicle=?, driver=?, guide=?, party_size=?, payment_status=?, amount_total=?, amount_paid=?, important_terms=?, pre_trip_todos=?, trip_start_date=?, trip_end_date=?, updated_at=? WHERE id=?`,
    [
      f.confirmation_date,
      f.vehicle,
      f.driver,
      f.guide,
      f.party_size,
      f.payment_status,
      f.amount_total,
      f.amount_paid,
      f.important_terms,
      f.pre_trip_todos,
      f.trip_start_date,
      f.trip_end_date,
      new Date().toISOString(),
      id,
    ],
  );
  if (existing.payment_status !== f.payment_status) {
    await logAudit(user.id, 'order.payment_status', 'order', id, `${existing.payment_status} -> ${f.payment_status} (manual)`);
  }
  await logAudit(user.id, 'order.update', 'order', id, null);
  redirect(safeReturn(fd, `/ops/clients/${existing.client_id}?saved=1#orders`));
}

export async function setOrderStatusAction(fd: FormData) {
  const user = await actionUserWith('orders.manage');
  const id = s(fd, 'id');
  const next = s(fd, 'status');
  const order = await getOrder(id);
  if (!order) redirect('/ops/orders');
  if (!['confirmed', 'in_progress', 'completed', 'cancelled'].includes(next)) redirect(`/ops/clients/${order.client_id}`);
  const now = new Date().toISOString();
  await run(`UPDATE ops_orders SET status=?, updated_at=? WHERE id=?`, [next, now, id]);
  if (next === 'completed') {
    await run(`UPDATE ops_clients SET status='completed', updated_at=? WHERE id=?`, [now, order.client_id]);
    await run(`INSERT INTO ops_status_history (id, client_id, from_status, to_status, note, changed_by, created_at) VALUES (?, ?, (SELECT status FROM ops_clients WHERE id=?), 'completed', 'Trip completed', ?, ?)`, [
      uid(),
      order.client_id,
      order.client_id,
      user.id,
      now,
    ]);
    await ensureReviewForOrder(order, user.id);
    await logAudit(user.id, 'order.completed', 'order', id, null);
  }
  if (next === 'cancelled') {
    await cancelAutoTask(`pretrip:${id}`, user.id);
    await cancelAutoTask(`posttrip:${id}`, user.id);
    await cancelAutoTask(`order_confirm:${id}`, user.id);
    await logAudit(user.id, 'order.cancelled', 'order', id, null);
  }
  if (next === 'in_progress' || next === 'confirmed') await closeAutoTask(`order_confirm:${id}`, user.id);
  redirect(safeReturn(fd, `/ops/clients/${order.client_id}?saved=1#orders`));
}

/** Create an order prefilled from an accepted quotation (same action target). */
export async function createOrderFromQuotationAction(fd: FormData) {
  const user = await actionUserWith('orders.manage');
  const quotationId = s(fd, 'quotation_id');
  const q = await getQuotation(quotationId);
  if (!q) redirect('/ops/quotations');
  const client = await getClientRaw(q.client_id);
  const id = uid();
  const now = new Date().toISOString();
  await run(
    `INSERT INTO ops_orders (id, client_id, quotation_id, confirmation_date, vehicle, guide, party_size, payment_status, amount_total, amount_paid, status, created_by, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, NULL, ?, 'unpaid', ?, 0, 'confirmed', ?, ?, ?)`,
    [id, q.client_id, q.id, todaySH(), q.vehicle_type, q.party_size, q.total, user.id, now, now],
  );
  await run(`UPDATE ops_quotations SET status='accepted', updated_at=? WHERE id=?`, [now, q.id]);
  await cancelAutoTask(`quote_followup:${q.id}`, user.id);
  if (client && client.status !== 'completed') {
    await run(`UPDATE ops_clients SET status='confirmed', updated_at=? WHERE id=?`, [now, client.id]);
    await run(`INSERT INTO ops_status_history (id, client_id, from_status, to_status, note, changed_by, created_at) VALUES (?, ?, ?, 'confirmed', ?, ?, ?)`, [
      uid(),
      client.id,
      client.status,
      'Order created from quotation',
      user.id,
      now,
    ]);
  }
  await logAudit(user.id, 'order.create_from_quotation', 'order', id, `quotation ${q.id}`);
  redirect(`/ops/clients/${q.client_id}?order=1#orders`);
}
