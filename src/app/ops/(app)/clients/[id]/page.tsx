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
          ← 客户列表
        </Link>
      </div>

      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-xl font-semibold tracking-tight text-stone-900 sm:text-2xl">{client.name}</h1>
            <Badge tone={meta.tone}>
              {meta.label}
            </Badge>
          </div>
          <p className="mt-1 text-sm text-stone-500">
            {[client.country, client.email, client.phone, client.preferred_language?.toUpperCase()].filter(Boolean).join(' · ') || '暂无联系方式'}
          </p>
          <p className="mt-0.5 text-xs text-stone-400">
            负责人：{client.assignee_name || '未分配'} · 创建于 {fmtDate(client.created_at)} · 最近联系 {fmtDateTime(client.last_contact_at)} · 下次跟进{' '}
            {client.next_follow_up_at ? fmtDate(client.next_follow_up_at) : '未设置'}
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5 text-xs">
          <a href="#timeline" className={btnSmall}>沟通时间线</a>
          <a href="#quotations" className={btnSmall}>报价 ({quotations.length})</a>
          <a href="#orders" className={btnSmall}>订单 ({orders.length})</a>
          <a href="#reviews" className={btnSmall}>评价 ({reviews.length})</a>
          <a href="#tasks" className={btnSmall}>任务 ({tasks.filter((t) => t.status === 'open').length})</a>
        </div>
      </div>

      {searchParams.created ? <Notice tone="green">客户已创建，首响任务已加入工作台首页。</Notice> : null}
      {searchParams.saved ? <Notice tone="green">已保存。</Notice> : null}
      {searchParams.status ? <Notice tone="green">状态已更新并记录。</Notice> : null}
      {searchParams.logged ? <Notice tone="green">沟通记录已写入时间线。</Notice> : null}
      {searchParams.quotation ? <Notice tone="green">报价已更新。</Notice> : null}
      {searchParams.order ? <Notice tone="green">订单已更新。</Notice> : null}
      {searchParams.review ? <Notice tone="green">评价记录已更新。</Notice> : null}
      {searchParams.error === 'empty' ? <Notice tone="red">请填写摘要或备注。</Notice> : null}

      {duplicates.length > 0 ? (
        <Notice tone="amber">
          <strong>疑似重复客户：</strong>{' '}
          {duplicates.map((d, i) => (
            <span key={d.id}>
              {i > 0 ? ', ' : ''}
              <Link href={`/ops/clients/${d.id}`} className="underline">
                {d.name}
              </Link>{' '}
              ({d.email || d.phone || d.country || '无联系方式'}，创建于 {fmtDate(d.created_at)})
            </span>
          ))}
          。新增订单或报价前请先核对。
        </Notice>
      ) : null}

      <div className="mb-5 grid gap-4 lg:grid-cols-2">
        <Card title={<span>客户状态 <span className="ml-1 font-normal text-stone-400">Status</span></span>}>
          <form action={changeStatusAction} className="flex flex-wrap items-end gap-2">
            <input type="hidden" name="id" value={client.id} />
            <label className="min-w-[180px] flex-1">
              <span className={labelCls}>变更状态为</span>
              <select name="status" defaultValue={client.status} className={inputCls}>
                {CLIENT_STATUSES.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="min-w-[200px] flex-[2]">
              <span className={labelCls}>备注（可选）</span>
              <input name="note" className={inputCls} placeholder="原因 / 下一步" />
            </label>
            <button type="submit" className={btnPrimary}>
              更新状态
            </button>
          </form>
          <div className="mt-3 flex flex-wrap items-end gap-2 border-t border-stone-100 pt-3">
            <form action={setFollowUpAction} className="flex items-end gap-2">
              <input type="hidden" name="id" value={client.id} />
              <label>
                <span className={labelCls}>下次跟进日期</span>
                <input name="next_follow_up_at" type="date" defaultValue={client.next_follow_up_at ? dateOf(client.next_follow_up_at) : ''} className={inputCls} />
              </label>
              <button type="submit" className={btnSecondary}>
                保存日期
              </button>
            </form>
          </div>
        </Card>

        <Card title={<span>行程概况 <span className="ml-1 font-normal text-stone-400">Trip snapshot</span></span>}>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm sm:grid-cols-3">
            {[
              ['目的地', client.destinations],
              ['出行日期', client.travel_dates],
              ['人数', client.party_size ? `${client.party_size} 人` : null],
              ['天数', client.days ? `${client.days} 天` : null],
              ['预算', client.budget_range],
              ['联系渠道', client.contact_channel],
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
                  <span className="text-xs text-stone-400">旅行偏好：</span>
                  {client.preferences}
                </p>
              ) : null}
              {client.special_needs ? (
                <p>
                  <span className="text-xs text-stone-400">特殊需求：</span>
                  {client.special_needs}
                </p>
              ) : null}
            </div>
          ) : null}
        </Card>
      </div>

      <div className="space-y-5">
        <Card title={<span>客户资料 <span className="ml-1 font-normal text-stone-400">Client profile</span></span>}>
          {canEdit ? (
            <form action={updateClientAction} className="space-y-4">
              <input type="hidden" name="id" value={client.id} />
              <ClientFields client={client} assignOptions={canAssign ? assignOptions : undefined} />
              {!canAssign ? <input type="hidden" name="assigned_to" value={client.assigned_to || user.id} /> : null}
              <div className="border-t border-stone-100 pt-4">
                <button type="submit" className={btnPrimary}>
                  保存资料
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-2 text-sm">
              <p className="text-xs text-stone-400">员工可更新状态、记录沟通和创建任务；编辑完整资料仅限负责人 / 经理。</p>
              <dl className="grid gap-x-4 gap-y-2 sm:grid-cols-3">
                {[
                  ['姓名', client.name],
                  ['国家或地区', client.country],
                  ['邮箱', client.email],
                  ['电话', client.phone],
                  ['联系渠道', client.contact_channel],
                  ['首选语言', client.preferred_language],
                  ['人数', client.party_size],
                  ['出行日期', client.travel_dates],
                  ['天数', client.days],
                  ['目的地', client.destinations],
                  ['预算', client.budget_range],
                  ['来源', client.source],
                ].map(([k, v]) => (
                  <div key={k as string}>
                    <dt className="text-[11px] uppercase tracking-wide text-stone-400">{k}</dt>
                    <dd className="break-words text-stone-800">{v === null || v === undefined || v === '' ? '—' : String(v)}</dd>
                  </div>
                ))}
              </dl>
              {client.preferences ? <p><span className="text-xs text-stone-400">旅行偏好：</span>{client.preferences}</p> : null}
              {client.special_needs ? <p><span className="text-xs text-stone-400">特殊需求：</span>{client.special_needs}</p> : null}
              {client.notes ? <p><span className="text-xs text-stone-400">备注：</span>{client.notes}</p> : null}
            </div>
          )}
        </Card>

        {/* ---------------- Timeline ---------------- */}
        <Card
          title={
            <span id="timeline">
              沟通时间线 <span className="ml-1 font-normal text-stone-400">Timeline</span>
            </span>
          }
        >
          <form action={addInteractionAction} className="mb-5 grid gap-3 rounded-lg border border-stone-200 bg-stone-50 p-4 sm:grid-cols-4">
            <input type="hidden" name="client_id" value={client.id} />
            <label>
              <span className={labelCls}>类型</span>
              <select name="type" className={inputCls} defaultValue="note">
                {INTERACTION_TYPES.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="sm:col-span-3">
              <span className={labelCls}>摘要</span>
              <input name="summary" className={inputCls} placeholder="例如：通过 WhatsApp 回复了 2 个路线方案" />
            </label>
            <label className="sm:col-span-4">
              <span className={labelCls}>详情（可选）</span>
              <textarea name="body" rows={2} className={inputCls} placeholder="沟通内容 / 约定事项 / 下一步" />
            </label>
            <div className="sm:col-span-4">
              <button type="submit" className={btnPrimary}>
                记录沟通
              </button>
              <span className="ml-2 text-xs text-stone-400">仅人工录入——此处不会向客户发送任何消息。</span>
            </div>
          </form>

          {interactions.length === 0 ? (
            <Empty>暂无沟通记录。</Empty>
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
                        {fmtDateTime(i.occurred_at)} · {i.actor_name || '系统'}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          )}

          {history.length ? (
            <details className="mt-4">
              <summary className="cursor-pointer text-xs font-medium text-stone-500 hover:text-stone-800">状态变更记录（{history.length}）</summary>
              <ul className="mt-2 space-y-1.5 text-xs text-stone-600">
                {history.map((h) => (
                  <li key={h.id} className="flex flex-wrap gap-x-2">
                    <span className="text-stone-400">{fmtDateTime(h.created_at)}</span>
                    <span>
                      {h.from_status ? `${clientStatusMeta(h.from_status).label} → ` : ''}
                      <strong>{clientStatusMeta(h.to_status).label}</strong>
                    </span>
                    <span className="text-stone-400">操作人：{h.actor_name || '系统'}</span>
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
              报价记录 <span className="ml-1 font-normal text-stone-400">Quotations</span>
            </span>
          }
        >
          {quotations.length === 0 ? (
            <Empty>暂无报价。</Empty>
          ) : (
            <div className="space-y-4">
              {quotations.map((q) => (
                <div key={q.id} className="rounded-lg border border-stone-200 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold text-stone-900">
                        {q.product || '报价'} · {q.destination || '—'}
                      </span>
                      <Badge tone={STATUS_TONE[q.status]}>{QUOTATION_STATUSES.find((x) => x.value === q.status)?.label || q.status}</Badge>
                    </div>
                    <span className="text-sm font-semibold tabular-nums text-stone-900">
                      {q.currency} {q.total ?? '—'}
                    </span>
                  </div>
                  <dl className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-stone-600 sm:grid-cols-4">
                    <div><dt className="text-stone-400">出行日期</dt><dd>{q.travel_date || '—'}</dd></div>
                    <div><dt className="text-stone-400">人数</dt><dd>{q.party_size ? `${q.party_size} 人` : '—'}</dd></div>
                    <div><dt className="text-stone-400">车辆</dt><dd>{q.vehicle_type || '—'}</dd></div>
                    <div><dt className="text-stone-400">天数 × 单价</dt><dd>{q.days ?? '—'} × {q.daily_rate ?? '—'}</dd></div>
                    <div><dt className="text-stone-400">发送日期</dt><dd>{q.sent_at ? fmtDate(q.sent_at) : '未发送'}</dd></div>
                    <div><dt className="text-stone-400">有效期至</dt><dd>{q.valid_until || '—'}</dd></div>
                    <div className="col-span-2"><dt className="text-stone-400">额外项目</dt><dd>{q.extras || '—'}</dd></div>
                  </dl>
                  {(q.inclusions || q.exclusions) && (
                    <details className="mt-2 text-xs text-stone-600">
                      <summary className="cursor-pointer text-stone-500">包含 / 不包含项目</summary>
                      {q.inclusions ? <p className="mt-1 whitespace-pre-wrap"><strong>包含：</strong> {q.inclusions}</p> : null}
                      {q.exclusions ? <p className="mt-1 whitespace-pre-wrap"><strong>不包含：</strong> {q.exclusions}</p> : null}
                    </details>
                  )}
                  {q.notes ? <p className="mt-1 text-xs text-stone-400">内部备注：{q.notes}</p> : null}

                  {canQuote ? (
                    <div className="mt-3 flex flex-wrap items-center gap-1.5">
                      {q.status === 'draft' ? (
                        <form action={setQuotationStatusAction}>
                          <input type="hidden" name="id" value={q.id} />
                          <input type="hidden" name="status" value="sent" />
                          <button type="submit" className={btnSmall}>标记已发送</button>
                        </form>
                      ) : null}
                      {q.status === 'sent' ? (
                        <>
                          <form action={setQuotationStatusAction}>
                            <input type="hidden" name="id" value={q.id} />
                            <input type="hidden" name="status" value="accepted" />
                            <button type="submit" className={btnSmall}>标记已接受</button>
                          </form>
                          <form action={setQuotationStatusAction}>
                            <input type="hidden" name="id" value={q.id} />
                            <input type="hidden" name="status" value="declined" />
                            <button type="submit" className={btnSmall}>标记已拒绝</button>
                          </form>
                          <form action={setQuotationStatusAction}>
                            <input type="hidden" name="id" value={q.id} />
                            <input type="hidden" name="status" value="expired" />
                            <button type="submit" className={btnSmall}>标记已过期</button>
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
                          <button type="submit" className={btnSmall}>确认预订 → 生成订单</button>
                        </form>
                      ) : null}
                      <details className="w-full">
                        <summary className="cursor-pointer text-xs text-stone-500 hover:text-stone-800">编辑报价</summary>
                        <form action={updateQuotationAction} className="mt-3 grid gap-2 rounded-lg bg-stone-50 p-3 sm:grid-cols-3">
                          <input type="hidden" name="id" value={q.id} />
                          <input type="hidden" name="returnTo" value={`${back}?quotation=1#quotations`} />
                          {[
                            ['product', '产品', q.product],
                            ['destination', '目的地', q.destination],
                            ['travel_date', '出行日期', q.travel_date],
                            ['party_size', '人数', q.party_size],
                            ['vehicle_type', '车辆', q.vehicle_type],
                            ['days', '天数', q.days],
                            ['daily_rate', '每日费用', q.daily_rate],
                            ['total', '总价', q.total],
                            ['currency', '币种', q.currency],
                            ['extras', '额外项目', q.extras],
                            ['valid_until', '有效期至', q.valid_until],
                            ['notes', '内部备注', q.notes],
                          ].map(([name, label, val]) => (
                            <label key={name as string} className="block">
                              <span className={labelCls}>{label}</span>
                              <input name={name as string} defaultValue={(val as string | number | null) ?? ''} className={inputCls} />
                            </label>
                          ))}
                          <label className="block sm:col-span-3">
                            <span className={labelCls}>包含项目</span>
                            <textarea name="inclusions" rows={2} defaultValue={q.inclusions || ''} className={inputCls} />
                          </label>
                          <label className="block sm:col-span-3">
                            <span className={labelCls}>不包含项目</span>
                            <textarea name="exclusions" rows={2} defaultValue={q.exclusions || ''} className={inputCls} />
                          </label>
                          <div className="sm:col-span-3">
                            <button type="submit" className={btnPrimary}>保存修改</button>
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
              <summary className="cursor-pointer text-sm font-medium text-[#8C3B2E]">+ 新建报价</summary>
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
              订单 <span className="ml-1 font-normal text-stone-400">Orders</span>
            </span>
          }
        >
          {orders.length === 0 ? (
            <Empty>暂无已确认订单。</Empty>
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
                      <span className="text-xs text-stone-500">确认于 {o.confirmation_date || fmtDate(o.created_at)}</span>
                    </div>
                    <dl className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-stone-600 sm:grid-cols-4">
                      <div><dt className="text-stone-400">车辆</dt><dd>{o.vehicle || '—'}</dd></div>
                      <div><dt className="text-stone-400">司机</dt><dd>{o.driver || '待确认'}</dd></div>
                      <div><dt className="text-stone-400">导游（单独安排）</dt><dd>{o.guide || '无'}</dd></div>
                      <div><dt className="text-stone-400">人数</dt><dd>{o.party_size ? `${o.party_size} 人` : '—'}</dd></div>
                      <div><dt className="text-stone-400">总价</dt><dd>{o.amount_total ?? '—'}</dd></div>
                      <div><dt className="text-stone-400">已收</dt><dd>{o.amount_paid ?? 0}</dd></div>
                      <div><dt className="text-stone-400">待收</dt><dd className="font-semibold">{due}</dd></div>
                    </dl>
                    {o.important_terms ? <p className="mt-2 whitespace-pre-wrap text-xs text-stone-600"><strong>重要约定：</strong> {o.important_terms}</p> : null}
                    {o.pre_trip_todos ? <p className="mt-1 whitespace-pre-wrap text-xs text-stone-600"><strong>出行前待办：</strong> {o.pre_trip_todos}</p> : null}

                    {canOrder ? (
                      <div className="mt-3 flex flex-wrap items-center gap-1.5">
                        {o.status === 'confirmed' ? (
                          <form action={setOrderStatusAction}>
                            <input type="hidden" name="id" value={o.id} />
                            <input type="hidden" name="status" value="in_progress" />
                            <input type="hidden" name="returnTo" value={`${back}?order=1#orders`} />
                            <button type="submit" className={btnSmall}>开始行程（执行中）</button>
                          </form>
                        ) : null}
                        {o.status !== 'completed' && o.status !== 'cancelled' ? (
                          <form action={setOrderStatusAction}>
                            <input type="hidden" name="id" value={o.id} />
                            <input type="hidden" name="status" value="completed" />
                            <input type="hidden" name="returnTo" value={`${back}?order=1#orders`} />
                            <button type="submit" className={btnSmall}>标记已完成</button>
                          </form>
                        ) : null}
                        {o.status !== 'cancelled' && o.status !== 'completed' ? (
                          <form action={setOrderStatusAction}>
                            <input type="hidden" name="id" value={o.id} />
                            <input type="hidden" name="status" value="cancelled" />
                            <input type="hidden" name="returnTo" value={`${back}?order=1#orders`} />
                            <button type="submit" className={btnDanger}>取消订单</button>
                          </form>
                        ) : null}
                        <details className="w-full">
                          <summary className="cursor-pointer text-xs text-stone-500 hover:text-stone-800">编辑订单</summary>
                          <form action={updateOrderAction} className="mt-3 grid gap-2 rounded-lg bg-stone-50 p-3 sm:grid-cols-3">
                            <input type="hidden" name="id" value={o.id} />
                            <input type="hidden" name="returnTo" value={`${back}?saved=1#orders`} />
                            <label className="block"><span className={labelCls}>确认日期</span><input name="confirmation_date" type="date" defaultValue={o.confirmation_date || ''} className={inputCls} /></label>
                            <label className="block"><span className={labelCls}>车辆</span><input name="vehicle" defaultValue={o.vehicle || ''} className={inputCls} /></label>
                            <label className="block"><span className={labelCls}>司机</span><input name="driver" defaultValue={o.driver || ''} className={inputCls} /></label>
                            <label className="block"><span className={labelCls}>导游（如单独安排）</span><input name="guide" defaultValue={o.guide || ''} className={inputCls} /></label>
                            <label className="block"><span className={labelCls}>人数</span><input name="party_size" type="number" min={1} defaultValue={o.party_size ?? ''} className={inputCls} /></label>
                            <label className="block">
                              <span className={labelCls}>付款状态（仅人工修改）</span>
                              <select name="payment_status" defaultValue={o.payment_status} className={inputCls}>
                                {PAYMENT_STATUSES.map((p) => (
                                  <option key={p.value} value={p.value}>{p.label}</option>
                                ))}
                              </select>
                            </label>
                            <label className="block"><span className={labelCls}>总金额</span><input name="amount_total" type="number" step="0.01" defaultValue={o.amount_total ?? ''} className={inputCls} /></label>
                            <label className="block"><span className={labelCls}>已收金额</span><input name="amount_paid" type="number" step="0.01" defaultValue={o.amount_paid ?? 0} className={inputCls} /></label>
                            <label className="block"><span className={labelCls}>行程开始日期</span><input name="trip_start_date" type="date" defaultValue={o.trip_start_date || ''} className={inputCls} /></label>
                            <label className="block"><span className={labelCls}>行程结束日期</span><input name="trip_end_date" type="date" defaultValue={o.trip_end_date || ''} className={inputCls} /></label>
                            <label className="block sm:col-span-3"><span className={labelCls}>重要约定</span><textarea name="important_terms" rows={2} defaultValue={o.important_terms || ''} className={inputCls} /></label>
                            <label className="block sm:col-span-3"><span className={labelCls}>出行前待办事项</span><textarea name="pre_trip_todos" rows={2} defaultValue={o.pre_trip_todos || ''} className={inputCls} /></label>
                            <div className="sm:col-span-3"><button type="submit" className={btnPrimary}>保存订单</button></div>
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
              <summary className="cursor-pointer text-sm font-medium text-[#8C3B2E]">+ 新建订单（已确认预订）</summary>
              <form action={createOrderAction} className="mt-3 grid gap-3 rounded-lg border border-stone-200 bg-stone-50 p-4 sm:grid-cols-3">
                <input type="hidden" name="client_id" value={client.id} />
                <label className="block sm:col-span-3">
                  <span className={labelCls}>关联报价（可选）</span>
                  <select name="quotation_id" className={inputCls} defaultValue="">
                    <option value="">— 不关联报价 —</option>
                    {quotations.map((q) => (
                      <option key={q.id} value={q.id}>
                        {q.product || '报价'} · {q.destination || ''} · {q.currency} {q.total ?? '—'} ({q.status})
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block"><span className={labelCls}>确认日期</span><input name="confirmation_date" type="date" defaultValue={today} className={inputCls} /></label>
                <label className="block"><span className={labelCls}>车辆</span><input name="vehicle" className={inputCls} placeholder="5 座 SUV / 7 座商务车" /></label>
                <label className="block"><span className={labelCls}>司机</span><input name="driver" className={inputCls} placeholder="姓名（可填待确认）" /></label>
                <label className="block"><span className={labelCls}>导游（如单独安排）</span><input name="guide" className={inputCls} /></label>
                <label className="block"><span className={labelCls}>人数</span><input name="party_size" type="number" min={1} defaultValue={client.party_size ?? ''} className={inputCls} /></label>
                <label className="block">
                  <span className={labelCls}>付款状态</span>
                  <select name="payment_status" className={inputCls} defaultValue="unpaid">
                    {PAYMENT_STATUSES.map((p) => (
                      <option key={p.value} value={p.value}>{p.label}</option>
                    ))}
                  </select>
                </label>
                <label className="block"><span className={labelCls}>总金额</span><input name="amount_total" type="number" step="0.01" className={inputCls} /></label>
                <label className="block"><span className={labelCls}>已收金额</span><input name="amount_paid" type="number" step="0.01" defaultValue={0} className={inputCls} /></label>
                <label className="block"><span className={labelCls}>行程开始日期</span><input name="trip_start_date" type="date" className={inputCls} /></label>
                <label className="block"><span className={labelCls}>行程结束日期</span><input name="trip_end_date" type="date" className={inputCls} /></label>
                <label className="block sm:col-span-3"><span className={labelCls}>重要约定</span><textarea name="important_terms" rows={2} className={inputCls} placeholder="与客户确认的约定" /></label>
                <label className="block sm:col-span-3"><span className={labelCls}>出行前待办事项</span><textarea name="pre_trip_todos" rows={2} className={inputCls} placeholder="司机安排、酒店确认、门票…" /></label>
                <div className="sm:col-span-3">
                  <button type="submit" className={btnPrimary}>创建订单（已确认）</button>
                  <span className="ml-2 text-xs text-stone-500">付款状态仅人工修改——绝不自动设置。</span>
                </div>
              </form>
            </details>
          ) : null}
        </Card>

        {/* ---------------- Reviews ---------------- */}
        <Card
          title={
            <span id="reviews">
              评价管理 <span className="ml-1 font-normal text-stone-400">Reviews</span>
            </span>
          }
        >
          <div className="mb-4 rounded-lg border border-stone-200 bg-stone-50 px-3 py-2 text-xs text-stone-600">
            评价 SOP：只邀请真实完成行程的客户 · 结束当天只感谢不要求评价 · 第 7 天发首次邀请 · 满 7 天且无评价未拒绝才允许一次提醒 · 拒绝立即停止 · 最多两次联系 · OTA 客户走 OTA 自身机制 · 不购买/编造/代写评价、不以奖励换评价 · 回复由员工手动发布 · 不添加 aggregateRating。
          </div>
          {reviews.length === 0 ? (
            <Empty>暂无评价记录。行程结束时系统会自动创建记录（第 7 天首次邀请）。</Empty>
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
                        {r.trip_end_date ? <span className="text-xs text-stone-500">行程结束 {r.trip_end_date}</span> : null}
                      </div>
                      <span className="text-xs text-stone-500">
                        {r.invited_at ? `已邀请 ${r.invited_at}` : ''}
                        {r.reminder_due_at && !r.reminded_at ? ` · 待发提醒 ${r.reminder_due_at}` : ''}
                        {r.reminded_at ? ` · 已提醒 ${r.reminded_at}` : ''}
                      </span>
                    </div>
                    {r.status === 'reminder_due' ? (
                      <p className="mt-1 text-xs font-medium text-amber-700">现在可以发送一次性提醒——仅在无评价且客户未拒绝时发送一次。</p>
                    ) : null}
                    {r.review_text ? (
                      <div className="mt-2 rounded-lg bg-stone-50 p-3 text-sm">
                        <p className="text-xs text-stone-500">
                          {r.platform || '平台'} · {r.rating ? `${r.rating}/5` : '无评分'} · 收到于 {r.received_at || '—'}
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
                                <span className={labelCls}>邀请渠道</span>
                                <select name="channel" defaultValue={r.channel || 'email'} className={inputCls}>
                                  {REVIEW_CHANNELS.map((c) => (
                                    <option key={c.value} value={c.value}>{c.label}</option>
                                  ))}
                                </select>
                              </label>
                              <button type="submit" className={btnSmall}>标记已发邀请（第 7 天）</button>
                            </form>
                          ) : null}
                          {canRemind ? (
                            <form action={markReminderSentAction}>
                              <input type="hidden" name="id" value={r.id} />
                              <input type="hidden" name="returnTo" value={`${back}?review=1#reviews`} />
                              <button type="submit" className={btnSmall}>标记已发一次性提醒</button>
                            </form>
                          ) : null}
                          {['scheduled', 'invitation_sent', 'reminder_due'].includes(r.status) ? (
                            <form action={markReviewDeclinedAction}>
                              <input type="hidden" name="id" value={r.id} />
                              <input type="hidden" name="returnTo" value={`${back}?review=1#reviews`} />
                              <button type="submit" className={btnSmall}>客户拒绝 — 停止联系</button>
                            </form>
                          ) : null}
                          {r.status !== 'closed' && r.status !== 'review_received' ? (
                            <form action={closeReviewAction}>
                              <input type="hidden" name="id" value={r.id} />
                              <input type="hidden" name="returnTo" value={`${back}?review=1#reviews`} />
                              <button type="submit" className={btnSmall}>结束</button>
                            </form>
                          ) : null}
                        </div>

                        {['scheduled', 'invitation_sent', 'reminder_due'].includes(r.status) ? (
                          <details className="mt-2">
                            <summary className="cursor-pointer text-xs font-medium text-stone-600">+ 录入收到的评价</summary>
                            <form action={markReviewReceivedAction} className="mt-2 grid gap-2 rounded-lg bg-stone-50 p-3 sm:grid-cols-2">
                              <input type="hidden" name="id" value={r.id} />
                              <input type="hidden" name="returnTo" value={`${back}?review=1#reviews`} />
                              <label className="block"><span className={labelCls}>评价平台</span>
                                <select name="platform" className={inputCls} defaultValue="google">
                                  {REVIEW_PLATFORMS.map((p) => (<option key={p.value} value={p.value}>{p.label}</option>))}
                                </select>
                              </label>
                              <label className="block"><span className={labelCls}>评分（1–5）</span><input name="rating" type="number" min={1} max={5} className={inputCls} /></label>
                              <label className="block sm:col-span-2"><span className={labelCls}>原始评价内容</span><textarea name="review_text" rows={3} className={inputCls} /></label>
                              <label className="block sm:col-span-2"><span className={labelCls}>原始链接（URL）</span><input name="review_url" type="url" className={inputCls} /></label>
                              <label className="block"><span className={labelCls}>收到日期</span><input name="received_at" type="date" defaultValue={today} className={inputCls} /></label>
                              <div className="flex items-end"><button type="submit" className={btnPrimary}>保存收到的评价</button></div>
                            </form>
                          </details>
                        ) : null}

                        <details className="mt-2">
                          <summary className="cursor-pointer text-xs text-stone-500 hover:text-stone-800">编辑记录 / 回复 / 官网展示</summary>
                          <form action={updateReviewAction} className="mt-2 grid gap-2 rounded-lg bg-stone-50 p-3 sm:grid-cols-2">
                            <input type="hidden" name="id" value={r.id} />
                            <input type="hidden" name="returnTo" value={`${back}?review=1#reviews`} />
                            <label className="block"><span className={labelCls}>邀请渠道</span>
                              <select name="channel" defaultValue={r.channel || ''} className={inputCls}>
                                <option value="">—</option>
                                {REVIEW_CHANNELS.map((c) => (<option key={c.value} value={c.value}>{c.label}</option>))}
                              </select>
                            </label>
                            <label className="block"><span className={labelCls}>评价平台</span>
                              <select name="platform" defaultValue={r.platform || ''} className={inputCls}>
                                <option value="">—</option>
                                {REVIEW_PLATFORMS.map((p) => (<option key={p.value} value={p.value}>{p.label}</option>))}
                              </select>
                            </label>
                            <label className="block"><span className={labelCls}>评分</span><input name="rating" type="number" min={1} max={5} defaultValue={r.rating ?? ''} className={inputCls} /></label>
                            <label className="block"><span className={labelCls}>收到日期</span><input name="received_at" type="date" defaultValue={r.received_at || ''} className={inputCls} /></label>
                            <label className="block sm:col-span-2"><span className={labelCls}>原始评价内容</span><textarea name="review_text" rows={3} defaultValue={r.review_text || ''} className={inputCls} /></label>
                            <label className="block sm:col-span-2"><span className={labelCls}>原始链接</span><input name="review_url" type="url" defaultValue={r.review_url || ''} className={inputCls} /></label>
                            <label className="block"><span className={labelCls}>回复状态</span>
                              <select name="reply_status" defaultValue={r.reply_status || 'none'} className={inputCls}>
                                {REPLY_STATUSES.map((x) => (<option key={x.value} value={x.value}>{x.label}</option>))}
                              </select>
                            </label>
                            <label className="block"><span className={labelCls}>允许官网展示？</span>
                              <select name="website_display_allowed" defaultValue={r.website_display_allowed ? '1' : '0'} className={inputCls}>
                                <option value="0">否</option>
                                <option value="1">是 — 真实、已核实且获客人许可</option>
                              </select>
                            </label>
                            <label className="block"><span className={labelCls}>官网同步状态</span>
                              <select name="website_sync_status" defaultValue={r.website_sync_status || 'not_applicable'} className={inputCls}>
                                {WEBSITE_SYNC_STATUSES.map((x) => (<option key={x.value} value={x.value}>{x.label}</option>))}
                              </select>
                            </label>
                            <label className="block"><span className={labelCls}>备注</span><input name="notes" defaultValue={r.notes || ''} className={inputCls} /></label>
                            <label className="block sm:col-span-2"><span className={labelCls}>回复内容（在此草拟，需到平台手动发布）</span><textarea name="reply_text" rows={3} defaultValue={r.reply_text || ''} className={inputCls} /></label>
                            <div className="sm:col-span-2">
                              <button type="submit" className={btnPrimary}>保存记录</button>
                              <span className="ml-2 text-xs text-stone-500">绝不自动发布，也不添加 aggregateRating。</span>
                            </div>
                          </form>
                        </details>
                      </>
                    ) : (
                      <p className="mt-2 text-xs text-stone-400">评价记录由负责人 / 经理管理。{r.reply_text ? `回复：${r.reply_text}` : ''}</p>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {canReview ? (
            <details className="mt-4">
              <summary className="cursor-pointer text-sm font-medium text-[#8C3B2E]">+ 手动新增评价记录</summary>
              <form action={createReviewAction} className="mt-3 grid gap-3 rounded-lg border border-stone-200 bg-stone-50 p-4 sm:grid-cols-3">
                <input type="hidden" name="client_id" value={client.id} />
                <input type="hidden" name="returnTo" value={`${back}?review=1#reviews`} />
                <label className="block"><span className={labelCls}>关联订单</span>
                  <select name="order_id" className={inputCls} defaultValue="">
                    <option value="">—</option>
                    {orders.map((o) => (<option key={o.id} value={o.id}>{o.trip_start_date || ''} → {o.trip_end_date || ''} ({o.status})</option>))}
                  </select>
                </label>
                <label className="block"><span className={labelCls}>状态</span>
                  <select name="status" className={inputCls} defaultValue="not_eligible">
                    <option value="not_eligible">不符合邀请条件</option>
                    <option value="scheduled">待邀请（符合条件 — 第 7 天邀请）</option>
                  </select>
                </label>
                <label className="block"><span className={labelCls}>邀请渠道</span>
                  <select name="channel" className={inputCls} defaultValue="email">
                    {REVIEW_CHANNELS.map((c) => (<option key={c.value} value={c.value}>{c.label}</option>))}
                  </select>
                </label>
                <label className="block sm:col-span-3"><span className={labelCls}>备注</span><input name="notes" className={inputCls} placeholder="例如：OTA 客户 — 仅使用 OTA 评价机制" /></label>
                <div className="sm:col-span-3"><button type="submit" className={btnPrimary}>添加评价记录</button></div>
              </form>
            </details>
          ) : null}
        </Card>

        {/* ---------------- Tasks ---------------- */}
        <Card
          title={
            <span id="tasks">
              任务 <span className="ml-1 font-normal text-stone-400">Tasks</span>
            </span>
          }
        >
          {tasks.length === 0 ? (
            <Empty>该客户暂无任务。</Empty>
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
            <label className="sm:col-span-2"><span className={labelCls}>任务内容</span><input name="title" required className={inputCls} placeholder="例如：致电客户确认接人时间" /></label>
            <label><span className={labelCls}>截止日期</span><input name="due_date" type="date" defaultValue={today} className={inputCls} /></label>
            <label><span className={labelCls}>优先级</span>
              <select name="priority" className={inputCls} defaultValue="normal">
                {TASK_PRIORITIES.map((p) => (<option key={p.value} value={p.value}>{p.label}</option>))}
              </select>
            </label>
            <label><span className={labelCls}>类型</span>
              <select name="type" className={inputCls} defaultValue="custom">
                {TASK_TYPES.map((t) => (<option key={t.value} value={t.value}>{t.label}</option>))}
              </select>
            </label>
            {canAssign ? (
              <label><span className={labelCls}>指派给</span>
                <select name="assigned_to" className={inputCls} defaultValue={client.assigned_to || user.id}>
                  {assignOptions.map((u) => (<option key={u.id} value={u.id}>{u.name}</option>))}
                </select>
              </label>
            ) : null}
            <label className={canAssign ? 'sm:col-span-2' : 'sm:col-span-3'}><span className={labelCls}>备注</span><input name="note" className={inputCls} /></label>
            <div className="sm:col-span-4"><button type="submit" className={btnPrimary}>添加任务</button></div>
          </form>
        </Card>
      </div>
    </>
  );
}
