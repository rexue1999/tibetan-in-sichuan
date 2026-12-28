import Link from 'next/link';
import { notFound } from 'next/navigation';
import { requireUser } from '@/lib/ops/auth';
import {
  findDuplicateClients,
  getClientScoped,
  getInteractions,
  getOrders,
  getQuotations,
  getReviews,
  getSettings,
  getStatusHistory,
  getUserMap,
  listTasks,
  syncAutoTasks,
} from '@/lib/ops/data';
import {
  CLIENT_STATUSES,
  INTERACTION_TYPES,
  ORDER_STATUSES,
  PAYMENT_STATUSES,
  QUOTATION_STATUSES,
  REPLY_STATUSES,
  REVIEW_CHANNELS,
  REVIEW_PLATFORMS,
  REVIEW_STATUSES,
  TASK_PRIORITIES,
  TASK_TYPES,
  WEBSITE_SYNC_STATUSES,
  can,
  clientStatusMeta,
  type ClientStatus,
} from '@/lib/ops/constants';
import { dateOf, fmtDate, fmtDateTime, todaySH } from '@/lib/ops/time';
import {
  addInteractionAction,
  changeStatusAction,
  setFollowUpAction,
  updateClientAction,
} from '@/app/ops/_actions/clients';
import { createQuotationAction, setQuotationStatusAction, updateQuotationAction } from '@/app/ops/_actions/quotations';
import { createOrderAction, setOrderStatusAction, updateOrderAction } from '@/app/ops/_actions/orders';
import { createTaskAction } from '@/app/ops/_actions/tasks';
import {
  closeReviewAction,
  createReviewAction,
  markInvitationSentAction,
  markReminderSentAction,
  markReviewDeclinedAction,
  markReviewReceivedAction,
  updateReviewAction,
} from '@/app/ops/_actions/reviews';
import { ClientFields } from '@/app/ops/_components/client-fields';
import { QuotationForm } from '@/app/ops/_components/quotation-form';
import { TaskItem } from '@/app/ops/_components/task-item';
import { Badge, Card, Empty, Notice, btnDanger, btnPrimary, btnSecondary, btnSmall, inputCls, labelCls } from '@/app/ops/_components/ui';

export const dynamic = 'force-dynamic';

const STATUS_TONE: Record<string, string> = {
  draft: 'gray',
  sent: 'indigo',
  accepted: 'green',
  declined: 'red',
  expired: 'gray',
  confirmed: 'green',
  in_progress: 'indigo',
  completed: 'green',
  cancelled: 'gray',
};

export default async function ClientDetailPage({
  params,
  searchParams,
}: {
  params: { id: string };
  searchParams: { created?: string; saved?: string; status?: string; logged?: string; quotation?: string; order?: string; review?: string; error?: string };
}) {
  const user = await requireUser();
  await syncAutoTasks();
  const client = await getClientScoped(params.id, user);
  if (!client) notFound();

  const [history, interactions, quotations, orders, tasks, reviews, users, settings, duplicates] = await Promise.all([
    getStatusHistory(client.id),
    getInteractions(client.id),
    getQuotations(client.id),
    getOrders(client.id),
    listTasks({ user, clientId: client.id }),
    getReviews(client.id),
    getUserMap(),
    getSettings(),
    findDuplicateClients({ name: client.name, email: client.email, phone: client.phone }, client.id),
  ]);

  const meta = clientStatusMeta(client.status);
  const today = todaySH();
  const canEdit = can(user.role, 'clients.edit');
  const canQuote = can(user.role, 'quotations.manage');
  const canOrder = can(user.role, 'orders.manage');
  const canReview = can(user.role, 'reviews.manage');
  const canAssign = can(user.role, 'clients.assign');
  const assignOptions = Array.from(users.entries()).map(([id, u]) => ({ id, name: u.name, role: u.role }));
  const back = `/ops/clients/${client.id}`;

  return (
    <>
      <div className="mb-4">
        <Link href="/ops/clients" className="text-xs font-medium text-stone-500 hover:text-[#8C3B2E]">
          ← Clients
        </Link>
      </div>

      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-xl font-semibold tracking-tight text-stone-900 sm:text-2xl">{client.name}</h1>
            <Badge tone={meta.tone}>
              {meta.label} · {meta.labelZh}
            </Badge>
          </div>
          <p className="mt-1 text-sm text-stone-500">
            {[client.country, client.email, client.phone, client.preferred_language?.toUpperCase()].filter(Boolean).join(' · ') || 'No contact details yet'}
          </p>
          <p className="mt-0.5 text-xs text-stone-400">
            Owner: {client.assignee_name || 'Unassigned'} · Created {fmtDate(client.created_at)} · Last contact {fmtDateTime(client.last_contact_at)} · Next follow-up{' '}
            {client.next_follow_up_at ? fmtDate(client.next_follow_up_at) : 'not set'}
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5 text-xs">
          <a href="#timeline" className={btnSmall}>Timeline</a>
          <a href="#quotations" className={btnSmall}>Quotations ({quotations.length})</a>
          <a href="#orders" className={btnSmall}>Orders ({orders.length})</a>
          <a href="#reviews" className={btnSmall}>Reviews ({reviews.length})</a>
          <a href="#tasks" className={btnSmall}>Tasks ({tasks.filter((t) => t.status === 'open').length})</a>
        </div>
      </div>

      {searchParams.created ? <Notice tone="green">Client created. The first-reply task has been added to the dashboard.</Notice> : null}
      {searchParams.saved ? <Notice tone="green">Saved.</Notice> : null}
      {searchParams.status ? <Notice tone="green">Status updated and logged.</Notice> : null}
      {searchParams.logged ? <Notice tone="green">Communication logged on the timeline.</Notice> : null}
      {searchParams.quotation ? <Notice tone="green">Quotation updated.</Notice> : null}
      {searchParams.order ? <Notice tone="green">Order updated.</Notice> : null}
      {searchParams.review ? <Notice tone="green">Review record updated.</Notice> : null}
      {searchParams.error === 'empty' ? <Notice tone="red">Please enter a summary or a note.</Notice> : null}

      {duplicates.length > 0 ? (
        <Notice tone="amber">
          <strong>Possible duplicate client{duplicates.length > 1 ? 's' : ''}:</strong>{' '}
          {duplicates.map((d, i) => (
            <span key={d.id}>
              {i > 0 ? ', ' : ''}
              <Link href={`/ops/clients/${d.id}`} className="underline">
                {d.name}
              </Link>{' '}
              ({d.email || d.phone || d.country || 'no contact'}, created {fmtDate(d.created_at)})
            </span>
          ))}
          . Check before adding new orders or quotes.
        </Notice>
      ) : null}

      <div className="mb-5 grid gap-4 lg:grid-cols-2">
        <Card title={<span>Status <span className="ml-1 font-normal text-stone-400">客户状态</span></span>}>
          <form action={changeStatusAction} className="flex flex-wrap items-end gap-2">
            <input type="hidden" name="id" value={client.id} />
            <label className="min-w-[180px] flex-1">
              <span className={labelCls}>Move to</span>
              <select name="status" defaultValue={client.status} className={inputCls}>
                {CLIENT_STATUSES.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label} · {s.labelZh}
                  </option>
                ))}
              </select>
            </label>
            <label className="min-w-[200px] flex-[2]">
              <span className={labelCls}>Note (optional)</span>
              <input name="note" className={inputCls} placeholder="Reason / next step" />
            </label>
            <button type="submit" className={btnPrimary}>
              Update status
            </button>
          </form>
          <div className="mt-3 flex flex-wrap items-end gap-2 border-t border-stone-100 pt-3">
            <form action={setFollowUpAction} className="flex items-end gap-2">
              <input type="hidden" name="id" value={client.id} />
              <label>
                <span className={labelCls}>Next follow-up date</span>
                <input name="next_follow_up_at" type="date" defaultValue={client.next_follow_up_at ? dateOf(client.next_follow_up_at) : ''} className={inputCls} />
              </label>
              <button type="submit" className={btnSecondary}>
                Save date
              </button>
            </form>
          </div>
        </Card>

        <Card title={<span>Trip snapshot <span className="ml-1 font-normal text-stone-400">行程概况</span></span>}>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm sm:grid-cols-3">
            {[
              ['Destinations', client.destinations],
              ['Travel dates', client.travel_dates],
              ['Party size', client.party_size ? `${client.party_size} pax` : null],
              ['Days', client.days ? `${client.days} days` : null],
              ['Budget', client.budget_range],
              ['Channel', client.contact_channel],
            ].map(([k, v]) => (
              <div key={k as string}>
                <dt className="text-[11px] uppercase tracking-wide text-stone-400">{k}</dt>
                <dd className="text-stone-800">{v || '—'}</dd>
              </div>
            ))}
          </dl>
          {client.preferences || client.special_needs ? (
            <div className="mt-3 space-y-1 border-t border-stone-100 pt-3 text-sm">
              {client.preferences ? (
                <p>
                  <span className="text-xs text-stone-400">Preferences: </span>
                  {client.preferences}
                </p>
              ) : null}
              {client.special_needs ? (
                <p>
                  <span className="text-xs text-stone-400">Special needs: </span>
                  {client.special_needs}
                </p>
              ) : null}
            </div>
          ) : null}
        </Card>
      </div>

      <div className="space-y-5">
        <Card title={<span>Client profile <span className="ml-1 font-normal text-stone-400">客户资料</span></span>}>
          {canEdit ? (
            <form action={updateClientAction} className="space-y-4">
              <input type="hidden" name="id" value={client.id} />
              <ClientFields client={client} assignOptions={canAssign ? assignOptions : undefined} />
              {!canAssign ? <input type="hidden" name="assigned_to" value={client.assigned_to || user.id} /> : null}
              <div className="border-t border-stone-100 pt-4">
                <button type="submit" className={btnPrimary}>
                  Save profile
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-2 text-sm">
              <p className="text-xs text-stone-400">Staff can update status, log communication and create tasks. Profile editing is for Owner / Manager.</p>
              <dl className="grid gap-x-4 gap-y-2 sm:grid-cols-3">
                {[
                  ['Name', client.name],
                  ['Country', client.country],
                  ['Email', client.email],
                  ['Phone', client.phone],
                  ['Channel', client.contact_channel],
                  ['Language', client.preferred_language],
                  ['Party size', client.party_size],
                  ['Travel dates', client.travel_dates],
                  ['Days', client.days],
                  ['Destinations', client.destinations],
                  ['Budget', client.budget_range],
                  ['Source', client.source],
                ].map(([k, v]) => (
                  <div key={k as string}>
                    <dt className="text-[11px] uppercase tracking-wide text-stone-400">{k}</dt>
                    <dd className="break-words text-stone-800">{v === null || v === undefined || v === '' ? '—' : String(v)}</dd>
                  </div>
                ))}
              </dl>
              {client.preferences ? <p><span className="text-xs text-stone-400">Preferences: </span>{client.preferences}</p> : null}
              {client.special_needs ? <p><span className="text-xs text-stone-400">Special needs: </span>{client.special_needs}</p> : null}
              {client.notes ? <p><span className="text-xs text-stone-400">Notes: </span>{client.notes}</p> : null}
            </div>
          )}
        </Card>

        {/* ---------------- Timeline ---------------- */}
        <Card
          title={
            <span id="timeline">
              Communication timeline <span className="ml-1 font-normal text-stone-400">沟通时间线</span>
            </span>
          }
        >
          <form action={addInteractionAction} className="mb-5 grid gap-3 rounded-lg border border-stone-200 bg-stone-50 p-4 sm:grid-cols-4">
            <input type="hidden" name="client_id" value={client.id} />
            <label>
              <span className={labelCls}>Type</span>
              <select name="type" className={inputCls} defaultValue="note">
                {INTERACTION_TYPES.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label} · {t.labelZh}
                  </option>
                ))}
              </select>
            </label>
            <label className="sm:col-span-3">
              <span className={labelCls}>Summary</span>
              <input name="summary" className={inputCls} placeholder="e.g. Replied on WhatsApp with 2 route options" />
            </label>
            <label className="sm:col-span-4">
              <span className={labelCls}>Details (optional)</span>
              <textarea name="body" rows={2} className={inputCls} placeholder="What was said / agreed / next step" />
            </label>
            <div className="sm:col-span-4">
              <button type="submit" className={btnPrimary}>
                Log communication
              </button>
              <span className="ml-2 text-xs text-stone-400">Manual entry only — nothing is sent to the client from here.</span>
            </div>
          </form>

          {interactions.length === 0 ? (
            <Empty>No communication logged yet.</Empty>
          ) : (
            <ol className="space-y-3">
              {interactions.map((i) => {
                const t = INTERACTION_TYPES.find((x) => x.value === i.type);
                return (
                  <li key={i.id} className="flex gap-3 border-b border-stone-100 pb-3 last:border-0">
                    <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#8C3B2E]" />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge tone="gray">{t ? t.label : i.type}</Badge>
                        <span className="text-sm font-medium text-stone-900">{i.summary || '—'}</span>
                      </div>
                      {i.body ? <p className="mt-1 whitespace-pre-wrap text-sm text-stone-600">{i.body}</p> : null}
                      <p className="mt-1 text-[11px] text-stone-400">
                        {fmtDateTime(i.occurred_at)} · {i.actor_name || 'System'}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          )}

          {history.length ? (
            <details className="mt-4">
              <summary className="cursor-pointer text-xs font-medium text-stone-500 hover:text-stone-800">Status history ({history.length}) · 状态变更记录</summary>
              <ul className="mt-2 space-y-1.5 text-xs text-stone-600">
                {history.map((h) => (
                  <li key={h.id} className="flex flex-wrap gap-x-2">
                    <span className="text-stone-400">{fmtDateTime(h.created_at)}</span>
                    <span>
                      {h.from_status ? `${clientStatusMeta(h.from_status).label} → ` : ''}
                      <strong>{clientStatusMeta(h.to_status).label}</strong>
                    </span>
                    <span className="text-stone-400">by {h.actor_name || 'System'}</span>
                    {h.note ? <span>· {h.note}</span> : null}
                  </li>
                ))}
              </ul>
            </details>
          ) : null}
        </Card>

        {/* ---------------- Quotations ---------------- */}
        <Card
          title={
            <span id="quotations">
              Quotations <span className="ml-1 font-normal text-stone-400">报价记录</span>
            </span>
          }
        >
          {quotations.length === 0 ? (
            <Empty>No quotations yet.</Empty>
          ) : (
            <div className="space-y-4">
              {quotations.map((q) => (
                <div key={q.id} className="rounded-lg border border-stone-200 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold text-stone-900">
                        {q.product || 'Quotation'} · {q.destination || '—'}
                      </span>
                      <Badge tone={STATUS_TONE[q.status]}>{QUOTATION_STATUSES.find((x) => x.value === q.status)?.label || q.status}</Badge>
                    </div>
                    <span className="text-sm font-semibold tabular-nums text-stone-900">
                      {q.currency} {q.total ?? '—'}
                    </span>
                  </div>
                  <dl className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-stone-600 sm:grid-cols-4">
                    <div><dt className="text-stone-400">Travel date</dt><dd>{q.travel_date || '—'}</dd></div>
                    <div><dt className="text-stone-400">Party</dt><dd>{q.party_size ? `${q.party_size} pax` : '—'}</dd></div>
                    <div><dt className="text-stone-400">Vehicle</dt><dd>{q.vehicle_type || '—'}</dd></div>
                    <div><dt className="text-stone-400">Days × rate</dt><dd>{q.days ?? '—'} × {q.daily_rate ?? '—'}</dd></div>
                    <div><dt className="text-stone-400">Sent</dt><dd>{q.sent_at ? fmtDate(q.sent_at) : 'not sent'}</dd></div>
                    <div><dt className="text-stone-400">Valid until</dt><dd>{q.valid_until || '—'}</dd></div>
                    <div className="col-span-2"><dt className="text-stone-400">Extras</dt><dd>{q.extras || '—'}</dd></div>
                  </dl>
                  {(q.inclusions || q.exclusions) && (
                    <details className="mt-2 text-xs text-stone-600">
                      <summary className="cursor-pointer text-stone-500">Included / not included</summary>
                      {q.inclusions ? <p className="mt-1 whitespace-pre-wrap"><strong>Included:</strong> {q.inclusions}</p> : null}
                      {q.exclusions ? <p className="mt-1 whitespace-pre-wrap"><strong>Not included:</strong> {q.exclusions}</p> : null}
                    </details>
                  )}
                  {q.notes ? <p className="mt-1 text-xs text-stone-400">Internal: {q.notes}</p> : null}

                  {canQuote ? (
                    <div className="mt-3 flex flex-wrap items-center gap-1.5">
                      {q.status === 'draft' ? (
                        <form action={setQuotationStatusAction}>
                          <input type="hidden" name="id" value={q.id} />
                          <input type="hidden" name="status" value="sent" />
                          <button type="submit" className={btnSmall}>Mark as Sent</button>
                        </form>
                      ) : null}
                      {q.status === 'sent' ? (
                        <>
                          <form action={setQuotationStatusAction}>
                            <input type="hidden" name="id" value={q.id} />
                            <input type="hidden" name="status" value="accepted" />
                            <button type="submit" className={btnSmall}>Mark Accepted</button>
                          </form>
                          <form action={setQuotationStatusAction}>
                            <input type="hidden" name="id" value={q.id} />
                            <input type="hidden" name="status" value="declined" />
                            <button type="submit" className={btnSmall}>Mark Declined</button>
                          </form>
                          <form action={setQuotationStatusAction}>
                            <input type="hidden" name="id" value={q.id} />
                            <input type="hidden" name="status" value="expired" />
                            <button type="submit" className={btnSmall}>Mark Expired</button>
                          </form>
                        </>
                      ) : null}
                      {canOrder && q.status !== 'declined' ? (
                        <form action={createOrderAction}>
                          <input type="hidden" name="client_id" value={client.id} />
                          <input type="hidden" name="quotation_id" value={q.id} />
                          <input type="hidden" name="vehicle" value={q.vehicle_type || ''} />
                          <input type="hidden" name="party_size" value={q.party_size ?? ''} />
                          <input type="hidden" name="amount_total" value={q.total ?? ''} />
                          <input type="hidden" name="confirmation_date" value={today} />
                          <button type="submit" className={btnSmall}>Confirm booking → create order</button>
                        </form>
                      ) : null}
                      <details className="w-full">
                        <summary className="cursor-pointer text-xs text-stone-500 hover:text-stone-800">Edit quotation</summary>
                        <form action={updateQuotationAction} className="mt-3 grid gap-2 rounded-lg bg-stone-50 p-3 sm:grid-cols-3">
                          <input type="hidden" name="id" value={q.id} />
                          <input type="hidden" name="returnTo" value={`${back}?quotation=1#quotations`} />
                          {[
                            ['product', 'Product', q.product],
                            ['destination', 'Destination', q.destination],
                            ['travel_date', 'Travel date', q.travel_date],
                            ['party_size', 'Party size', q.party_size],
                            ['vehicle_type', 'Vehicle', q.vehicle_type],
                            ['days', 'Days', q.days],
                            ['daily_rate', 'Daily rate', q.daily_rate],
                            ['total', 'Total', q.total],
                            ['currency', 'Currency', q.currency],
                            ['extras', 'Extras', q.extras],
                            ['valid_until', 'Valid until', q.valid_until],
                            ['notes', 'Internal notes', q.notes],
                          ].map(([name, label, val]) => (
                            <label key={name as string} className="block">
                              <span className={labelCls}>{label}</span>
                              <input name={name as string} defaultValue={(val as string | number | null) ?? ''} className={inputCls} />
                            </label>
                          ))}
                          <label className="block sm:col-span-3">
                            <span className={labelCls}>Included</span>
                            <textarea name="inclusions" rows={2} defaultValue={q.inclusions || ''} className={inputCls} />
                          </label>
                          <label className="block sm:col-span-3">
                            <span className={labelCls}>Not included</span>
                            <textarea name="exclusions" rows={2} defaultValue={q.exclusions || ''} className={inputCls} />
                          </label>
                          <div className="sm:col-span-3">
                            <button type="submit" className={btnPrimary}>Save changes</button>
                          </div>
                        </form>
                      </details>
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          )}

          {canQuote ? (
            <details className="mt-4">
              <summary className="cursor-pointer text-sm font-medium text-[#8C3B2E]">+ New quotation</summary>
              <div className="mt-3">
                <QuotationForm
                  clientId={client.id}
                  settings={settings}
                  defaults={{ destination: client.destinations, party_size: client.party_size, travel_dates: client.travel_dates }}
                />
              </div>
            </details>
          ) : null}
        </Card>

        {/* ---------------- Orders ---------------- */}
        <Card
          title={
            <span id="orders">
              Orders <span className="ml-1 font-normal text-stone-400">订单</span>
            </span>
          }
        >
          {orders.length === 0 ? (
            <Empty>No confirmed orders yet.</Empty>
          ) : (
            <div className="space-y-4">
              {orders.map((o) => {
                const due = (Number(o.amount_total) || 0) - (Number(o.amount_paid) || 0);
                return (
                  <div key={o.id} className="rounded-lg border border-stone-200 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-semibold text-stone-900">
                          {o.trip_start_date || '—'} → {o.trip_end_date || '—'}
                        </span>
                        <Badge tone={STATUS_TONE[o.status]}>{ORDER_STATUSES.find((x) => x.value === o.status)?.label || o.status}</Badge>
                        <Badge tone={o.payment_status === 'paid_in_full' ? 'green' : o.payment_status === 'deposit_paid' ? 'amber' : 'red'}>
                          {PAYMENT_STATUSES.find((x) => x.value === o.payment_status)?.label || o.payment_status}
                        </Badge>
                      </div>
                      <span className="text-xs text-stone-500">Confirmed {o.confirmation_date || fmtDate(o.created_at)}</span>
                    </div>
                    <dl className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-stone-600 sm:grid-cols-4">
                      <div><dt className="text-stone-400">Vehicle</dt><dd>{o.vehicle || '—'}</dd></div>
                      <div><dt className="text-stone-400">Driver</dt><dd>{o.driver || 'TBC'}</dd></div>
                      <div><dt className="text-stone-400">Guide (separate)</dt><dd>{o.guide || 'None'}</dd></div>
                      <div><dt className="text-stone-400">Party</dt><dd>{o.party_size ? `${o.party_size} pax` : '—'}</dd></div>
                      <div><dt className="text-stone-400">Total</dt><dd>{o.amount_total ?? '—'}</dd></div>
                      <div><dt className="text-stone-400">Received</dt><dd>{o.amount_paid ?? 0}</dd></div>
                      <div><dt className="text-stone-400">Outstanding</dt><dd className="font-semibold">{due}</dd></div>
                    </dl>
                    {o.important_terms ? <p className="mt-2 whitespace-pre-wrap text-xs text-stone-600"><strong>Important agreements:</strong> {o.important_terms}</p> : null}
                    {o.pre_trip_todos ? <p className="mt-1 whitespace-pre-wrap text-xs text-stone-600"><strong>Pre-trip to-dos:</strong> {o.pre_trip_todos}</p> : null}

                    {canOrder ? (
                      <div className="mt-3 flex flex-wrap items-center gap-1.5">
                        {o.status === 'confirmed' ? (
                          <form action={setOrderStatusAction}>
                            <input type="hidden" name="id" value={o.id} />
                            <input type="hidden" name="status" value="in_progress" />
                            <input type="hidden" name="returnTo" value={`${back}?order=1#orders`} />
                            <button type="submit" className={btnSmall}>Start trip (In Progress)</button>
                          </form>
                        ) : null}
                        {o.status !== 'completed' && o.status !== 'cancelled' ? (
                          <form action={setOrderStatusAction}>
                            <input type="hidden" name="id" value={o.id} />
                            <input type="hidden" name="status" value="completed" />
                            <input type="hidden" name="returnTo" value={`${back}?order=1#orders`} />
                            <button type="submit" className={btnSmall}>Mark Completed</button>
                          </form>
                        ) : null}
                        {o.status !== 'cancelled' && o.status !== 'completed' ? (
                          <form action={setOrderStatusAction}>
                            <input type="hidden" name="id" value={o.id} />
                            <input type="hidden" name="status" value="cancelled" />
                            <input type="hidden" name="returnTo" value={`${back}?order=1#orders`} />
                            <button type="submit" className={btnDanger}>Cancel order</button>
                          </form>
                        ) : null}
                        <details className="w-full">
                          <summary className="cursor-pointer text-xs text-stone-500 hover:text-stone-800">Edit order</summary>
                          <form action={updateOrderAction} className="mt-3 grid gap-2 rounded-lg bg-stone-50 p-3 sm:grid-cols-3">
                            <input type="hidden" name="id" value={o.id} />
                            <input type="hidden" name="returnTo" value={`${back}?saved=1#orders`} />
                            <label className="block"><span className={labelCls}>Confirmation date</span><input name="confirmation_date" type="date" defaultValue={o.confirmation_date || ''} className={inputCls} /></label>
                            <label className="block"><span className={labelCls}>Vehicle</span><input name="vehicle" defaultValue={o.vehicle || ''} className={inputCls} /></label>
                            <label className="block"><span className={labelCls}>Driver</span><input name="driver" defaultValue={o.driver || ''} className={inputCls} /></label>
                            <label className="block"><span className={labelCls}>Guide (if arranged separately)</span><input name="guide" defaultValue={o.guide || ''} className={inputCls} /></label>
                            <label className="block"><span className={labelCls}>Party size</span><input name="party_size" type="number" min={1} defaultValue={o.party_size ?? ''} className={inputCls} /></label>
                            <label className="block">
                              <span className={labelCls}>Payment status (manual only)</span>
                              <select name="payment_status" defaultValue={o.payment_status} className={inputCls}>
                                {PAYMENT_STATUSES.map((p) => (
                                  <option key={p.value} value={p.value}>{p.label}</option>
                                ))}
                              </select>
                            </label>
                            <label className="block"><span className={labelCls}>Total amount</span><input name="amount_total" type="number" step="0.01" defaultValue={o.amount_total ?? ''} className={inputCls} /></label>
                            <label className="block"><span className={labelCls}>Amount received</span><input name="amount_paid" type="number" step="0.01" defaultValue={o.amount_paid ?? 0} className={inputCls} /></label>
                            <label className="block"><span className={labelCls}>Trip start date</span><input name="trip_start_date" type="date" defaultValue={o.trip_start_date || ''} className={inputCls} /></label>
                            <label className="block"><span className={labelCls}>Trip end date</span><input name="trip_end_date" type="date" defaultValue={o.trip_end_date || ''} className={inputCls} /></label>
                            <label className="block sm:col-span-3"><span className={labelCls}>Important agreements</span><textarea name="important_terms" rows={2} defaultValue={o.important_terms || ''} className={inputCls} /></label>
                            <label className="block sm:col-span-3"><span className={labelCls}>Pre-trip to-do list</span><textarea name="pre_trip_todos" rows={2} defaultValue={o.pre_trip_todos || ''} className={inputCls} /></label>
                            <div className="sm:col-span-3"><button type="submit" className={btnPrimary}>Save order</button></div>
                          </form>
                        </details>
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          )}

          {canOrder ? (
            <details className="mt-4">
              <summary className="cursor-pointer text-sm font-medium text-[#8C3B2E]">+ New order (confirmed booking)</summary>
              <form action={createOrderAction} className="mt-3 grid gap-3 rounded-lg border border-stone-200 bg-stone-50 p-4 sm:grid-cols-3">
                <input type="hidden" name="client_id" value={client.id} />
                <label className="block sm:col-span-3">
                  <span className={labelCls}>From quotation (optional)</span>
                  <select name="quotation_id" className={inputCls} defaultValue="">
                    <option value="">— No linked quotation —</option>
                    {quotations.map((q) => (
                      <option key={q.id} value={q.id}>
                        {q.product || 'Quotation'} · {q.destination || ''} · {q.currency} {q.total ?? '—'} ({q.status})
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block"><span className={labelCls}>Confirmation date</span><input name="confirmation_date" type="date" defaultValue={today} className={inputCls} /></label>
                <label className="block"><span className={labelCls}>Vehicle</span><input name="vehicle" className={inputCls} placeholder="5-seat SUV / 7-seat van" /></label>
                <label className="block"><span className={labelCls}>Driver</span><input name="driver" className={inputCls} placeholder="Name (TBC allowed)" /></label>
                <label className="block"><span className={labelCls}>Guide (if separately arranged)</span><input name="guide" className={inputCls} /></label>
                <label className="block"><span className={labelCls}>Party size</span><input name="party_size" type="number" min={1} defaultValue={client.party_size ?? ''} className={inputCls} /></label>
                <label className="block">
                  <span className={labelCls}>Payment status</span>
                  <select name="payment_status" className={inputCls} defaultValue="unpaid">
                    {PAYMENT_STATUSES.map((p) => (
                      <option key={p.value} value={p.value}>{p.label}</option>
                    ))}
                  </select>
                </label>
                <label className="block"><span className={labelCls}>Total amount</span><input name="amount_total" type="number" step="0.01" className={inputCls} /></label>
                <label className="block"><span className={labelCls}>Amount received</span><input name="amount_paid" type="number" step="0.01" defaultValue={0} className={inputCls} /></label>
                <label className="block"><span className={labelCls}>Trip start date</span><input name="trip_start_date" type="date" className={inputCls} /></label>
                <label className="block"><span className={labelCls}>Trip end date</span><input name="trip_end_date" type="date" className={inputCls} /></label>
                <label className="block sm:col-span-3"><span className={labelCls}>Important agreements</span><textarea name="important_terms" rows={2} className={inputCls} placeholder="What was agreed with the client" /></label>
                <label className="block sm:col-span-3"><span className={labelCls}>Pre-trip to-do list</span><textarea name="pre_trip_todos" rows={2} className={inputCls} placeholder="Driver assignment, hotel confirmation, tickets…" /></label>
                <div className="sm:col-span-3">
                  <button type="submit" className={btnPrimary}>Create order (Confirmed)</button>
                  <span className="ml-2 text-xs text-stone-500">Payment status is manual only — never set automatically.</span>
                </div>
              </form>
            </details>
          ) : null}
        </Card>

        {/* ---------------- Reviews ---------------- */}
        <Card
          title={
            <span id="reviews">
              Reviews <span className="ml-1 font-normal text-stone-400">评价管理</span>
            </span>
          }
        >
          <div className="mb-4 rounded-lg border border-stone-200 bg-stone-50 px-3 py-2 text-xs text-stone-600">
            SOP: invite only real guests · trip end day = thank-you only · day 7 = first invitation · one reminder 7 days later only if no review and no decline · stop on decline · max 2 contacts · OTA guests use the OTA review flow · no buying/inventing/rewarding reviews · replies are posted manually · no aggregateRating.
          </div>
          {reviews.length === 0 ? (
            <Empty>No review records yet. A record is created automatically when a trip ends (day 7 invitation).</Empty>
          ) : (
            <div className="space-y-4">
              {reviews.map((r) => {
                const metaR = REVIEW_STATUSES.find((x) => x.value === r.status);
                const canRemind = ['invitation_sent', 'reminder_due'].includes(r.status) && !r.reminded_at && (!r.reminder_due_at || r.reminder_due_at <= today);
                return (
                  <div key={r.id} className="rounded-lg border border-stone-200 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge tone={metaR?.tone}>{metaR?.label || r.status}</Badge>
                        {r.trip_end_date ? <span className="text-xs text-stone-500">Trip ended {r.trip_end_date}</span> : null}
                      </div>
                      <span className="text-xs text-stone-500">
                        {r.invited_at ? `Invited ${r.invited_at}` : ''}
                        {r.reminder_due_at && !r.reminded_at ? ` · reminder due ${r.reminder_due_at}` : ''}
                        {r.reminded_at ? ` · reminded ${r.reminded_at}` : ''}
                      </span>
                    </div>
                    {r.status === 'reminder_due' ? (
                      <p className="mt-1 text-xs font-medium text-amber-700">Reminder is due now — send only once, and only if there is no review and no decline.</p>
                    ) : null}
                    {r.review_text ? (
                      <div className="mt-2 rounded-lg bg-stone-50 p-3 text-sm">
                        <p className="text-xs text-stone-500">
                          {r.platform || 'platform'} · {r.rating ? `${r.rating}/5` : 'no rating'} · received {r.received_at || '—'}
                        </p>
                        <p className="mt-1 whitespace-pre-wrap text-stone-800">{r.review_text}</p>
                        {r.review_url ? (
                          <a href={r.review_url} target="_blank" rel="noreferrer noopener" className="mt-1 inline-block break-all text-xs text-[#8C3B2E] underline">
                            {r.review_url}
                          </a>
                        ) : null}
                      </div>
                    ) : null}

                    {canReview ? (
                      <>
                        <div className="mt-3 flex flex-wrap items-center gap-1.5">
                          {r.status === 'scheduled' ? (
                            <form action={markInvitationSentAction} className="flex items-end gap-1.5">
                              <input type="hidden" name="id" value={r.id} />
                              <input type="hidden" name="returnTo" value={`${back}?review=1#reviews`} />
                              <label>
                                <span className={labelCls}>Channel</span>
                                <select name="channel" defaultValue={r.channel || 'email'} className={inputCls}>
                                  {REVIEW_CHANNELS.map((c) => (
                                    <option key={c.value} value={c.value}>{c.label}</option>
                                  ))}
                                </select>
                              </label>
                              <button type="submit" className={btnSmall}>Mark invitation sent (day 7)</button>
                            </form>
                          ) : null}
                          {canRemind ? (
                            <form action={markReminderSentAction}>
                              <input type="hidden" name="id" value={r.id} />
                              <input type="hidden" name="returnTo" value={`${back}?review=1#reviews`} />
                              <button type="submit" className={btnSmall}>Mark one-time reminder sent</button>
                            </form>
                          ) : null}
                          {['scheduled', 'invitation_sent', 'reminder_due'].includes(r.status) ? (
                            <form action={markReviewDeclinedAction}>
                              <input type="hidden" name="id" value={r.id} />
                              <input type="hidden" name="returnTo" value={`${back}?review=1#reviews`} />
                              <button type="submit" className={btnSmall}>Client declined — stop all contact</button>
                            </form>
                          ) : null}
                          {r.status !== 'closed' && r.status !== 'review_received' ? (
                            <form action={closeReviewAction}>
                              <input type="hidden" name="id" value={r.id} />
                              <input type="hidden" name="returnTo" value={`${back}?review=1#reviews`} />
                              <button type="submit" className={btnSmall}>Close</button>
                            </form>
                          ) : null}
                        </div>

                        {['scheduled', 'invitation_sent', 'reminder_due'].includes(r.status) ? (
                          <details className="mt-2">
                            <summary className="cursor-pointer text-xs font-medium text-stone-600">+ Record review received</summary>
                            <form action={markReviewReceivedAction} className="mt-2 grid gap-2 rounded-lg bg-stone-50 p-3 sm:grid-cols-2">
                              <input type="hidden" name="id" value={r.id} />
                              <input type="hidden" name="returnTo" value={`${back}?review=1#reviews`} />
                              <label className="block"><span className={labelCls}>Platform</span>
                                <select name="platform" className={inputCls} defaultValue="google">
                                  {REVIEW_PLATFORMS.map((p) => (<option key={p.value} value={p.value}>{p.label}</option>))}
                                </select>
                              </label>
                              <label className="block"><span className={labelCls}>Rating (1–5)</span><input name="rating" type="number" min={1} max={5} className={inputCls} /></label>
                              <label className="block sm:col-span-2"><span className={labelCls}>Original review text</span><textarea name="review_text" rows={3} className={inputCls} /></label>
                              <label className="block sm:col-span-2"><span className={labelCls}>Original link (URL)</span><input name="review_url" type="url" className={inputCls} /></label>
                              <label className="block"><span className={labelCls}>Received date</span><input name="received_at" type="date" defaultValue={today} className={inputCls} /></label>
                              <div className="flex items-end"><button type="submit" className={btnPrimary}>Save review received</button></div>
                            </form>
                          </details>
                        ) : null}

                        <details className="mt-2">
                          <summary className="cursor-pointer text-xs text-stone-500 hover:text-stone-800">Edit record / reply / website display</summary>
                          <form action={updateReviewAction} className="mt-2 grid gap-2 rounded-lg bg-stone-50 p-3 sm:grid-cols-2">
                            <input type="hidden" name="id" value={r.id} />
                            <input type="hidden" name="returnTo" value={`${back}?review=1#reviews`} />
                            <label className="block"><span className={labelCls}>Channel</span>
                              <select name="channel" defaultValue={r.channel || ''} className={inputCls}>
                                <option value="">—</option>
                                {REVIEW_CHANNELS.map((c) => (<option key={c.value} value={c.value}>{c.label}</option>))}
                              </select>
                            </label>
                            <label className="block"><span className={labelCls}>Platform</span>
                              <select name="platform" defaultValue={r.platform || ''} className={inputCls}>
                                <option value="">—</option>
                                {REVIEW_PLATFORMS.map((p) => (<option key={p.value} value={p.value}>{p.label}</option>))}
                              </select>
                            </label>
                            <label className="block"><span className={labelCls}>Rating</span><input name="rating" type="number" min={1} max={5} defaultValue={r.rating ?? ''} className={inputCls} /></label>
                            <label className="block"><span className={labelCls}>Received date</span><input name="received_at" type="date" defaultValue={r.received_at || ''} className={inputCls} /></label>
                            <label className="block sm:col-span-2"><span className={labelCls}>Original review text</span><textarea name="review_text" rows={3} defaultValue={r.review_text || ''} className={inputCls} /></label>
                            <label className="block sm:col-span-2"><span className={labelCls}>Original link</span><input name="review_url" type="url" defaultValue={r.review_url || ''} className={inputCls} /></label>
                            <label className="block"><span className={labelCls}>Reply status</span>
                              <select name="reply_status" defaultValue={r.reply_status || 'none'} className={inputCls}>
                                {REPLY_STATUSES.map((x) => (<option key={x.value} value={x.value}>{x.label}</option>))}
                              </select>
                            </label>
                            <label className="block"><span className={labelCls}>Website display allowed?</span>
                              <select name="website_display_allowed" defaultValue={r.website_display_allowed ? '1' : '0'} className={inputCls}>
                                <option value="0">No</option>
                                <option value="1">Yes — real, verified, guest gave permission</option>
                              </select>
                            </label>
                            <label className="block"><span className={labelCls}>Website sync status</span>
                              <select name="website_sync_status" defaultValue={r.website_sync_status || 'not_applicable'} className={inputCls}>
                                {WEBSITE_SYNC_STATUSES.map((x) => (<option key={x.value} value={x.value}>{x.label}</option>))}
                              </select>
                            </label>
                            <label className="block"><span className={labelCls}>Notes</span><input name="notes" defaultValue={r.notes || ''} className={inputCls} /></label>
                            <label className="block sm:col-span-2"><span className={labelCls}>Reply text (prepare here; publish manually on the platform)</span><textarea name="reply_text" rows={3} defaultValue={r.reply_text || ''} className={inputCls} /></label>
                            <div className="sm:col-span-2">
                              <button type="submit" className={btnPrimary}>Save record</button>
                              <span className="ml-2 text-xs text-stone-500">Nothing is published automatically. Never add aggregateRating.</span>
                            </div>
                          </form>
                        </details>
                      </>
                    ) : (
                      <p className="mt-2 text-xs text-stone-400">Owner / Manager manages review records. {r.reply_text ? `Reply: ${r.reply_text}` : ''}</p>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {canReview ? (
            <details className="mt-4">
              <summary className="cursor-pointer text-sm font-medium text-[#8C3B2E]">+ Add review record manually</summary>
              <form action={createReviewAction} className="mt-3 grid gap-3 rounded-lg border border-stone-200 bg-stone-50 p-4 sm:grid-cols-3">
                <input type="hidden" name="client_id" value={client.id} />
                <input type="hidden" name="returnTo" value={`${back}?review=1#reviews`} />
                <label className="block"><span className={labelCls}>Order</span>
                  <select name="order_id" className={inputCls} defaultValue="">
                    <option value="">—</option>
                    {orders.map((o) => (<option key={o.id} value={o.id}>{o.trip_start_date || ''} → {o.trip_end_date || ''} ({o.status})</option>))}
                  </select>
                </label>
                <label className="block"><span className={labelCls}>Status</span>
                  <select name="status" className={inputCls} defaultValue="not_eligible">
                    <option value="not_eligible">Not Eligible</option>
                    <option value="scheduled">Scheduled (eligible — invite on day 7)</option>
                  </select>
                </label>
                <label className="block"><span className={labelCls}>Channel</span>
                  <select name="channel" className={inputCls} defaultValue="email">
                    {REVIEW_CHANNELS.map((c) => (<option key={c.value} value={c.value}>{c.label}</option>))}
                  </select>
                </label>
                <label className="block sm:col-span-3"><span className={labelCls}>Notes</span><input name="notes" className={inputCls} placeholder="e.g. OTA guest — use OTA review flow only" /></label>
                <div className="sm:col-span-3"><button type="submit" className={btnPrimary}>Add review record</button></div>
              </form>
            </details>
          ) : null}
        </Card>

        {/* ---------------- Tasks ---------------- */}
        <Card
          title={
            <span id="tasks">
              Tasks <span className="ml-1 font-normal text-stone-400">任务</span>
            </span>
          }
        >
          {tasks.length === 0 ? (
            <Empty>No tasks for this client.</Empty>
          ) : (
            <ul className="divide-y divide-stone-100">
              {tasks.map((t) => (
                <TaskItem key={t.id} task={t} returnTo={`${back}#tasks`} showClient={false} />
              ))}
            </ul>
          )}
          <form action={createTaskAction} className="mt-4 grid gap-3 rounded-lg border border-stone-200 bg-stone-50 p-4 sm:grid-cols-4">
            <input type="hidden" name="client_id" value={client.id} />
            <input type="hidden" name="returnTo" value={`${back}#tasks`} />
            <label className="sm:col-span-2"><span className={labelCls}>Task</span><input name="title" required className={inputCls} placeholder="e.g. Call client to confirm pickup time" /></label>
            <label><span className={labelCls}>Due date</span><input name="due_date" type="date" defaultValue={today} className={inputCls} /></label>
            <label><span className={labelCls}>Priority</span>
              <select name="priority" className={inputCls} defaultValue="normal">
                {TASK_PRIORITIES.map((p) => (<option key={p.value} value={p.value}>{p.label}</option>))}
              </select>
            </label>
            <label><span className={labelCls}>Type</span>
              <select name="type" className={inputCls} defaultValue="custom">
                {TASK_TYPES.map((t) => (<option key={t.value} value={t.value}>{t.label}</option>))}
              </select>
            </label>
            {canAssign ? (
              <label><span className={labelCls}>Assign to</span>
                <select name="assigned_to" className={inputCls} defaultValue={client.assigned_to || user.id}>
                  {assignOptions.map((u) => (<option key={u.id} value={u.id}>{u.name}</option>))}
                </select>
              </label>
            ) : null}
            <label className={canAssign ? 'sm:col-span-2' : 'sm:col-span-3'}><span className={labelCls}>Note</span><input name="note" className={inputCls} /></label>
            <div className="sm:col-span-4"><button type="submit" className={btnPrimary}>Add task</button></div>
          </form>
        </Card>
      </div>
    </>
  );
}
