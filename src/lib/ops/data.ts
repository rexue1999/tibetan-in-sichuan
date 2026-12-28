/**
 * Ops Desk data access + automatic task generation.
 * Every function here runs on the server only.
 */
import { all, one, run } from './db';
import { uid, type Role } from './constants';
import { addDays, dueFromDate, shanghaiDate, todaySH } from './time';
import type { OpsUser } from './auth';

export type ClientRow = {
  id: string;
  name: string;
  country: string | null;
  email: string | null;
  phone: string | null;
  contact_channel: string | null;
  preferred_language: string | null;
  party_size: number | null;
  travel_dates: string | null;
  destinations: string | null;
  days: number | null;
  budget_range: string | null;
  preferences: string | null;
  special_needs: string | null;
  assigned_to: string | null;
  status: string;
  source: string | null;
  notes: string | null;
  created_by: string | null;
  created_at: string;
  updated_at: string;
  last_contact_at: string | null;
  next_follow_up_at: string | null;
  assignee_name?: string | null;
};

export type StatusHistoryRow = {
  id: string;
  client_id: string;
  from_status: string | null;
  to_status: string;
  note: string | null;
  changed_by: string | null;
  created_at: string;
  actor_name?: string | null;
};

export type InteractionRow = {
  id: string;
  client_id: string;
  type: string;
  summary: string | null;
  body: string | null;
  occurred_at: string;
  created_by: string | null;
  created_at: string;
  actor_name?: string | null;
};

export type QuotationRow = {
  id: string;
  client_id: string;
  product: string | null;
  destination: string | null;
  travel_date: string | null;
  party_size: number | null;
  vehicle_type: string | null;
  days: number | null;
  daily_rate: number | null;
  extras: string | null;
  total: number | null;
  currency: string | null;
  inclusions: string | null;
  exclusions: string | null;
  valid_until: string | null;
  sent_at: string | null;
  status: string;
  notes: string | null;
  created_by: string | null;
  created_at: string;
  updated_at: string;
  client_name?: string | null;
};

export type OrderRow = {
  id: string;
  client_id: string;
  quotation_id: string | null;
  confirmation_date: string | null;
  vehicle: string | null;
  driver: string | null;
  guide: string | null;
  party_size: number | null;
  payment_status: string;
  amount_total: number | null;
  amount_paid: number | null;
  important_terms: string | null;
  pre_trip_todos: string | null;
  trip_start_date: string | null;
  trip_end_date: string | null;
  status: string;
  created_by: string | null;
  created_at: string;
  updated_at: string;
  client_name?: string | null;
  assignee?: string | null;
};

export type TaskRow = {
  id: string;
  client_id: string | null;
  order_id: string | null;
  type: string | null;
  title: string;
  due_at: string | null;
  priority: string;
  status: string;
  assigned_to: string | null;
  note: string | null;
  auto_key: string | null;
  created_by: string | null;
  created_at: string;
  completed_at: string | null;
  completed_by: string | null;
  client_name?: string | null;
  assignee_name?: string | null;
};

export type ReviewRow = {
  id: string;
  client_id: string;
  order_id: string | null;
  status: string;
  channel: string | null;
  invited_at: string | null;
  reminder_due_at: string | null;
  reminded_at: string | null;
  platform: string | null;
  rating: number | null;
  review_text: string | null;
  review_url: string | null;
  received_at: string | null;
  reply_status: string | null;
  reply_text: string | null;
  reply_published_at: string | null;
  website_display_allowed: number | null;
  website_sync_status: string | null;
  notes: string | null;
  created_by: string | null;
  created_at: string;
  updated_at: string;
  client_name?: string | null;
  trip_end_date?: string | null;
};

export type TemplateRow = {
  id: string;
  category: string;
  name: string;
  language: string;
  subject: string | null;
  body: string;
  sort_order: number;
  is_active: number;
  created_at: string;
  updated_at: string;
};

export async function getSettings(): Promise<Record<string, string>> {
  const rows = await all<{ key: string; value: string }>(`SELECT key, value FROM ops_settings`);
  return Object.fromEntries(rows.map((r) => [r.key, r.value]));
}

export async function getUserMap(): Promise<Map<string, { name: string; role: Role; email: string }>> {
  const rows = await all<{ id: string; name: string; role: Role; email: string }>(`SELECT id, name, role, email FROM ops_users`);
  return new Map(rows.map((r) => [r.id, { name: r.name, role: r.role, email: r.email }]));
}

// ---------- Clients ----------

export async function listClients(opts: {
  user: OpsUser;
  q?: string;
  status?: string;
  assigned?: string;
  sort?: string;
}): Promise<ClientRow[]> {
  const where: string[] = [];
  const args: (string | number | null)[] = [];
  if (opts.user.role === 'staff') {
    where.push(`c.assigned_to = ?`);
    args.push(opts.user.id);
  } else if (opts.assigned) {
    where.push(`c.assigned_to = ?`);
    args.push(opts.assigned);
  }
  if (opts.status) {
    where.push(`c.status = ?`);
    args.push(opts.status);
  }
  if (opts.q) {
    const q = `%${opts.q.trim().toLowerCase()}%`;
    where.push(`(lower(c.name) LIKE ? OR lower(coalesce(c.email,'')) LIKE ? OR lower(coalesce(c.phone,'')) LIKE ? OR lower(coalesce(c.destinations,'')) LIKE ? OR lower(coalesce(c.country,'')) LIKE ?)`);
    args.push(q, q, q, q, q);
  }
  const orderMap: Record<string, string> = {
    created: 'c.created_at DESC',
    followup: `CASE WHEN c.next_follow_up_at IS NULL THEN 1 ELSE 0 END, c.next_follow_up_at ASC`,
    status: 'c.status ASC, c.created_at DESC',
    name: 'lower(c.name) ASC',
    updated: 'c.updated_at DESC',
  };
  const order = orderMap[opts.sort || 'created'] || orderMap.created;
  const sql = `SELECT c.*, u.name AS assignee_name FROM ops_clients c LEFT JOIN ops_users u ON u.id = c.assigned_to
    ${where.length ? 'WHERE ' + where.join(' AND ') : ''} ORDER BY ${order} LIMIT 200`;
  return all<ClientRow>(sql, args);
}

export async function getClientRaw(id: string): Promise<ClientRow | null> {
  return one<ClientRow>(
    `SELECT c.*, u.name AS assignee_name FROM ops_clients c LEFT JOIN ops_users u ON u.id = c.assigned_to WHERE c.id = ?`,
    [id],
  );
}

/** Returns the client only if this user is allowed to see it (staff: assigned only). */
export async function getClientScoped(id: string, user: OpsUser): Promise<ClientRow | null> {
  const client = await getClientRaw(id);
  if (!client) return null;
  if (user.role === 'staff' && client.assigned_to !== user.id) return null;
  return client;
}

export async function getStatusHistory(clientId: string): Promise<StatusHistoryRow[]> {
  return all<StatusHistoryRow>(
    `SELECT h.*, u.name AS actor_name FROM ops_status_history h LEFT JOIN ops_users u ON u.id = h.changed_by
     WHERE h.client_id = ? ORDER BY h.created_at DESC`,
    [clientId],
  );
}

export async function getInteractions(clientId: string): Promise<InteractionRow[]> {
  return all<InteractionRow>(
    `SELECT i.*, u.name AS actor_name FROM ops_interactions i LEFT JOIN ops_users u ON u.id = i.created_by
     WHERE i.client_id = ? ORDER BY i.occurred_at DESC, i.created_at DESC`,
    [clientId],
  );
}

export async function findDuplicateClients(
  input: { name?: string | null; email?: string | null; phone?: string | null },
  excludeId?: string,
): Promise<ClientRow[]> {
  const email = (input.email || '').trim().toLowerCase();
  const phoneDigits = (input.phone || '').replace(/\D/g, '');
  const name = (input.name || '').trim().toLowerCase();
  const conds: string[] = [];
  const args: (string | null)[] = [];
  if (email) {
    conds.push(`lower(coalesce(c.email,'')) = ?`);
    args.push(email);
  }
  if (phoneDigits.length >= 6) {
    conds.push(`replace(replace(replace(replace(coalesce(c.phone,''),' ',''),'-',''),'+',''),'(','') LIKE ?`);
    args.push(`%${phoneDigits.slice(-8)}%`);
  }
  if (name.length >= 3) {
    conds.push(`lower(c.name) = ?`);
    args.push(name);
  }
  if (!conds.length) return [];
  let sql = `SELECT c.*, u.name AS assignee_name FROM ops_clients c LEFT JOIN ops_users u ON u.id = c.assigned_to WHERE (${conds.join(' OR ')})`;
  if (excludeId) {
    sql += ` AND c.id != ?`;
    args.push(excludeId);
  }
  sql += ` ORDER BY c.created_at DESC LIMIT 10`;
  return all<ClientRow>(sql, args);
}

// ---------- Quotations / orders ----------

export async function getQuotations(clientId?: string): Promise<QuotationRow[]> {
  if (clientId) {
    return all<QuotationRow>(
      `SELECT q.*, c.name AS client_name FROM ops_quotations q LEFT JOIN ops_clients c ON c.id = q.client_id WHERE q.client_id = ? ORDER BY q.created_at DESC`,
      [clientId],
    );
  }
  return all<QuotationRow>(
    `SELECT q.*, c.name AS client_name FROM ops_quotations q LEFT JOIN ops_clients c ON c.id = q.client_id ORDER BY q.created_at DESC LIMIT 200`,
  );
}

export async function getQuotation(id: string): Promise<QuotationRow | null> {
  return one<QuotationRow>(`SELECT * FROM ops_quotations WHERE id = ?`, [id]);
}

export async function getOrders(clientId?: string): Promise<OrderRow[]> {
  if (clientId) {
    return all<OrderRow>(
      `SELECT o.*, c.name AS client_name, c.assigned_to AS assignee FROM ops_orders o LEFT JOIN ops_clients c ON c.id = o.client_id WHERE o.client_id = ? ORDER BY o.created_at DESC`,
      [clientId],
    );
  }
  return all<OrderRow>(
    `SELECT o.*, c.name AS client_name, c.assigned_to AS assignee FROM ops_orders o LEFT JOIN ops_clients c ON c.id = o.client_id ORDER BY o.created_at DESC LIMIT 200`,
  );
}

export async function getOrder(id: string): Promise<OrderRow | null> {
  return one<OrderRow>(`SELECT * FROM ops_orders WHERE id = ?`, [id]);
}

// ---------- Tasks ----------

export async function listTasks(opts: { user: OpsUser; status?: string; clientId?: string; assigned?: string }): Promise<TaskRow[]> {
  const where: string[] = [];
  const args: (string | number | null)[] = [];
  if (opts.status && opts.status !== 'all') {
    where.push(`t.status = ?`);
    args.push(opts.status);
  }
  if (opts.clientId) {
    where.push(`t.client_id = ?`);
    args.push(opts.clientId);
  }
  if (opts.user.role === 'staff') {
    where.push(`(t.assigned_to = ? OR c.assigned_to = ?)`);
    args.push(opts.user.id, opts.user.id);
  } else if (opts.assigned) {
    where.push(`t.assigned_to = ?`);
    args.push(opts.assigned);
  }
  const sql = `SELECT t.*, c.name AS client_name, u.name AS assignee_name
    FROM ops_tasks t LEFT JOIN ops_clients c ON c.id = t.client_id LEFT JOIN ops_users u ON u.id = t.assigned_to
    ${where.length ? 'WHERE ' + where.join(' AND ') : ''}
    ORDER BY CASE WHEN t.status='open' THEN 0 ELSE 1 END, t.due_at ASC, t.created_at DESC LIMIT 300`;
  return all<TaskRow>(sql, args);
}

export async function ensureAutoTask(input: {
  key: string;
  type: string;
  title: string;
  clientId?: string | null;
  orderId?: string | null;
  dueAt: string;
  priority?: string;
  assignedTo?: string | null;
  note?: string | null;
}): Promise<void> {
  await run(
    `INSERT OR IGNORE INTO ops_tasks (id, client_id, order_id, type, title, due_at, priority, status, assigned_to, note, auto_key, created_by, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, 'open', ?, ?, ?, 'system', ?)`,
    [
      uid(),
      input.clientId ?? null,
      input.orderId ?? null,
      input.type,
      input.title,
      input.dueAt,
      input.priority ?? 'normal',
      input.assignedTo ?? null,
      input.note ?? null,
      input.key,
      new Date().toISOString(),
    ],
  );
}

export async function closeAutoTask(key: string, userId: string | null): Promise<void> {
  const now = new Date().toISOString();
  await run(
    `UPDATE ops_tasks SET status = 'done', completed_at = ?, completed_by = ? WHERE auto_key = ? AND status = 'open'`,
    [now, userId, key],
  );
}

export async function cancelAutoTask(key: string, userId: string | null): Promise<void> {
  const now = new Date().toISOString();
  await run(
    `UPDATE ops_tasks SET status = 'cancelled', completed_at = ?, completed_by = ? WHERE auto_key = ? AND status = 'open'`,
    [now, userId, key],
  );
}

// ---------- Reviews ----------

export async function getReviews(clientId?: string): Promise<ReviewRow[]> {
  if (clientId) {
    return all<ReviewRow>(
      `SELECT r.*, c.name AS client_name, o.trip_end_date AS trip_end_date
       FROM ops_reviews r LEFT JOIN ops_clients c ON c.id = r.client_id LEFT JOIN ops_orders o ON o.id = r.order_id
       WHERE r.client_id = ? ORDER BY r.created_at DESC`,
      [clientId],
    );
  }
  return all<ReviewRow>(
    `SELECT r.*, c.name AS client_name, o.trip_end_date AS trip_end_date
     FROM ops_reviews r LEFT JOIN ops_clients c ON c.id = r.client_id LEFT JOIN ops_orders o ON o.id = r.order_id
     ORDER BY r.created_at DESC LIMIT 200`,
  );
}

export async function getReview(id: string): Promise<ReviewRow | null> {
  return one<ReviewRow>(`SELECT * FROM ops_reviews WHERE id = ?`, [id]);
}

/** Creates the review record for a finished trip (idempotent per order). */
export async function ensureReviewForOrder(order: OrderRow, userId: string | null): Promise<ReviewRow | null> {
  const existing = await one<ReviewRow>(`SELECT * FROM ops_reviews WHERE order_id = ?`, [order.id]);
  if (existing) return existing;
  if (!order.trip_end_date || order.trip_end_date > todaySH()) return null;
  const id = uid();
  const now = new Date().toISOString();
  await run(
    `INSERT INTO ops_reviews (id, client_id, order_id, status, channel, website_display_allowed, website_sync_status, notes, created_by, created_at, updated_at)
     VALUES (?, ?, ?, 'scheduled', 'email', 0, 'not_applicable', ?, ?, ?, ?)`,
    [id, order.client_id, order.id, 'Auto-created when the trip ended. Confirm eligibility before inviting.', userId, now, now],
  );
  return getReview(id);
}

// ---------- Automatic task generation (idempotent) ----------

export async function syncAutoTasks(): Promise<void> {
  const nowIso = new Date().toISOString();
  const today = todaySH();
  const clients = await all<ClientRow>(`SELECT * FROM ops_clients`);
  const clientById = new Map(clients.map((c) => [c.id, c]));

  for (const c of clients) {
    if (c.status === 'new_inquiry') {
      await ensureAutoTask({
        key: `inquiry_reply:${c.id}`,
        type: 'inquiry_reply',
        title: `Reply to new inquiry — ${c.name}`,
        clientId: c.id,
        dueAt: new Date(new Date(c.created_at).getTime() + 4 * 3600000).toISOString(),
        priority: 'high',
        assignedTo: c.assigned_to,
        note: 'First reply to a new inquiry — aim for within 4 hours.',
      });
    }
    if (c.status === 'awaiting_information') {
      await ensureAutoTask({
        key: `info_needed:${c.id}`,
        type: 'info_needed',
        title: `Collect missing information — ${c.name}`,
        clientId: c.id,
        dueAt: dueFromDate(addDays(shanghaiDate(c.updated_at), 2)),
        assignedTo: c.assigned_to,
        note: 'Check the required fields checklist in Help / SOP.',
      });
    }
    if (c.status === 'qualified' || c.status === 'planning') {
      await ensureAutoTask({
        key: `quote_prepare:${c.id}`,
        type: 'quote_prepare',
        title: `Prepare quotation — ${c.name}`,
        clientId: c.id,
        dueAt: dueFromDate(addDays(shanghaiDate(c.updated_at), 1)),
        assignedTo: c.assigned_to,
      });
    }
  }

  const quotations = await all<QuotationRow>(`SELECT * FROM ops_quotations WHERE status = 'sent'`);
  for (const q of quotations) {
    const c = clientById.get(q.client_id);
    await ensureAutoTask({
      key: `quote_followup:${q.id}`,
      type: 'quote_followup',
      title: `Follow up on quotation — ${c?.name ?? 'Client'}`,
      clientId: q.client_id,
      dueAt: dueFromDate(addDays(shanghaiDate(q.sent_at || q.created_at), 3)),
      assignedTo: c?.assigned_to ?? null,
    });
  }

  const orders = await all<OrderRow>(`SELECT * FROM ops_orders`);
  for (const o of orders) {
    const c = clientById.get(o.client_id);
    if (o.status === 'confirmed') {
      await ensureAutoTask({
        key: `order_confirm:${o.id}`,
        type: 'order_confirm',
        title: `Confirm order details — ${c?.name ?? 'Client'}`,
        clientId: o.client_id,
        orderId: o.id,
        dueAt: dueFromDate(addDays(shanghaiDate(o.created_at), 1)),
        priority: 'high',
        assignedTo: c?.assigned_to ?? null,
        note: 'Vehicle, driver, guide (if any), party size, payment status, pre-trip checklist.',
      });
    }
    if (o.status === 'cancelled') continue;
    if (o.trip_start_date) {
      const daysTo = Math.round((Date.parse(o.trip_start_date) - Date.parse(today)) / 86400000);
      if (daysTo >= 0 && daysTo <= 14) {
        const dueDate = addDays(o.trip_start_date, -7);
        await ensureAutoTask({
          key: `pretrip:${o.id}`,
          type: 'pretrip_reminder',
          title: `Pre-trip reminder — ${c?.name ?? 'Client'} (${o.trip_start_date})`,
          clientId: o.client_id,
          orderId: o.id,
          dueAt: dueFromDate(dueDate < today ? today : dueDate),
          assignedTo: c?.assigned_to ?? null,
          note: 'Send pre-trip reminder, confirm pickup details and driver contact.',
        });
      }
    }
    if (o.trip_end_date && o.trip_end_date <= today) {
      await ensureAutoTask({
        key: `posttrip:${o.id}`,
        type: 'posttrip_followup',
        title: `Post-trip thank-you — ${c?.name ?? 'Client'}`,
        clientId: o.client_id,
        orderId: o.id,
        dueAt: dueFromDate(o.trip_end_date),
        assignedTo: c?.assigned_to ?? null,
        note: 'Day of trip end: thank the guest only. Do NOT ask for a review yet.',
      });
      const review = await ensureReviewForOrder(o, null);
      if (review && review.status === 'scheduled') {
        await ensureAutoTask({
          key: `review_invite:${review.id}`,
          type: 'review_invite',
          title: `Send review invitation — ${c?.name ?? 'Client'}`,
          clientId: o.client_id,
          orderId: o.id,
          dueAt: dueFromDate(addDays(o.trip_end_date, 7)),
          assignedTo: c?.assigned_to ?? null,
          note: 'Day 7 after trip end. One invitation only; OTA guests use the OTA review flow.',
        });
      }
    }
  }

  const reviews = await all<ReviewRow>(`SELECT * FROM ops_reviews`);
  for (const r of reviews) {
    const c = clientById.get(r.client_id);
    if (r.status === 'scheduled') {
      const o = r.order_id ? orders.find((x) => x.id === r.order_id) : null;
      const dueDate = o?.trip_end_date ? addDays(o.trip_end_date, 7) : today;
      await ensureAutoTask({
        key: `review_invite:${r.id}`,
        type: 'review_invite',
        title: `Send review invitation — ${c?.name ?? 'Client'}`,
        clientId: r.client_id,
        orderId: r.order_id,
        dueAt: dueFromDate(dueDate),
        assignedTo: c?.assigned_to ?? null,
      });
    }
    if (r.status === 'invitation_sent' && !r.reminded_at && r.reminder_due_at) {
      await ensureAutoTask({
        key: `review_reminder:${r.id}`,
        type: 'review_reminder',
        title: `One-time review reminder — ${c?.name ?? 'Client'}`,
        clientId: r.client_id,
        orderId: r.order_id,
        dueAt: dueFromDate(r.reminder_due_at),
        assignedTo: c?.assigned_to ?? null,
        note: 'Only if there is no review and no decline. Never more than two contacts in total.',
      });
      if (r.reminder_due_at <= today) {
        await run(`UPDATE ops_reviews SET status = 'reminder_due', updated_at = ? WHERE id = ? AND status = 'invitation_sent'`, [
          nowIso,
          r.id,
        ]);
      }
    }
    if (['review_received', 'declined', 'closed', 'not_eligible'].includes(r.status)) {
      await cancelAutoTask(`review_invite:${r.id}`, null);
      await cancelAutoTask(`review_reminder:${r.id}`, null);
    }
  }
}
