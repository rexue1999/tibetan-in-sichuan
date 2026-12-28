import Link from 'next/link';
import { requireUser } from '@/lib/ops/auth';
import { getOrders, getQuotations, getReviews, listClients, listTasks, syncAutoTasks } from '@/lib/ops/data';
import { clientStatusMeta, ROLES } from '@/lib/ops/constants';
import { dateOf, daysBetween, fmtDate, todaySH } from '@/lib/ops/time';
import { Badge, Card, Empty, PageHeader, btnPrimary } from '../_components/ui';
import { TaskItem } from '../_components/task-item';

export const metadata = { title: '首页 · 运营工作台' };
export const dynamic = 'force-dynamic';

export default async function OpsDashboardPage() {
  const user = await requireUser();
  await syncAutoTasks();
  const today = todaySH();
  const nowIso = new Date().toISOString();

  const [tasks, clients, orders, quotations, reviews] = await Promise.all([
    listTasks({ user, status: 'open' }),
    listClients({ user }),
    getOrders(),
    getQuotations(),
    getReviews(),
  ]);

  const visibleClientIds = new Set(clients.map((c) => c.id));
  const scoped = <T extends { client_id: string }>(rows: T[]) => (user.role === 'staff' ? rows.filter((r) => visibleClientIds.has(r.client_id)) : rows);

  const openTasks = tasks;
  const overdue = openTasks.filter((t) => t.due_at && t.due_at < nowIso);
  const dueToday = openTasks.filter((t) => t.due_at && t.due_at >= nowIso && dateOf(t.due_at) === today);
  const upcomingTasks = openTasks.filter((t) => t.due_at && dateOf(t.due_at) > today).slice(0, 8);
  const newInquiries = clients.filter((c) => c.status === 'new_inquiry');
  const awaitingQuote = clients.filter((c) => ['qualified', 'planning'].includes(c.status));
  const followUp = clients.filter(
    (c) => ['follow_up', 'quotation_sent'].includes(c.status) || (c.next_follow_up_at && dateOf(c.next_follow_up_at) <= today && !['lost', 'completed'].includes(c.status)),
  );
  const draftQuotes = scoped(quotations).filter((q) => q.status === 'draft');
  const upcomingTrips = scoped(orders)
    .filter((o) => ['confirmed', 'in_progress'].includes(o.status) && o.trip_start_date && o.trip_start_date >= today && daysBetween(today, o.trip_start_date) <= 30)
    .sort((a, b) => (a.trip_start_date || '').localeCompare(b.trip_start_date || ''));
  const reviewsDue = scoped(reviews).filter((r) => ['scheduled', 'reminder_due'].includes(r.status));

  const stats = [
    { zh: '今日待办', label: 'Due today', value: dueToday.length, tone: 'text-stone-900' },
    { zh: '逾期任务', label: 'Overdue tasks', value: overdue.length, tone: overdue.length ? 'text-red-600' : 'text-stone-900' },
    { zh: '新询盘', label: 'New inquiries', value: newInquiries.length, tone: 'text-blue-700' },
    { zh: '待报价', label: 'Awaiting quotation', value: awaitingQuote.length, tone: 'text-teal-700' },
    { zh: '待跟进', label: 'Follow-ups', value: followUp.length, tone: 'text-indigo-700' },
    { zh: '即将出行（30 天）', label: 'Upcoming trips', value: upcomingTrips.length, tone: 'text-emerald-700' },
    { zh: '待邀请评价', label: 'Reviews due', value: reviewsDue.length, tone: 'text-amber-700' },
  ];

  return (
    <>
      <PageHeader
        title="工作台首页"
        subtitle={`今天 ${today}（Asia/Shanghai）· 当前登录：${user.name}（${ROLES.find((r) => r.value === user.role)?.label || user.role}）`}
        actions={
          <Link href="/ops/clients/new" className={btnPrimary}>
            + 新建客户
          </Link>
        }
      />

      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4 xl:grid-cols-7">
        {stats.map((s) => (
          <div key={s.zh} className="rounded-xl border border-stone-200 bg-white px-4 py-3 shadow-sm">
            <p className={`text-2xl font-semibold tabular-nums ${s.tone}`}>{s.value}</p>
            <p className="mt-0.5 text-xs font-medium text-stone-700">{s.zh}</p>
            <p className="text-[11px] text-stone-400">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        <Card
          title={
            <span>
              逾期任务 <span className="ml-1 font-normal text-stone-400">Overdue tasks</span>
            </span>
          }
        >
          {overdue.length ? (
            <ul className="divide-y divide-stone-100">
              {overdue.map((t) => (
                <TaskItem key={t.id} task={t} returnTo="/ops" />
              ))}
            </ul>
          ) : (
            <Empty>暂无逾期任务。</Empty>
          )}
        </Card>

        <Card
          title={
            <span>
              今日待办 <span className="ml-1 font-normal text-stone-400">Due today</span>
            </span>
          }
        >
          {dueToday.length ? (
            <ul className="divide-y divide-stone-100">
              {dueToday.map((t) => (
                <TaskItem key={t.id} task={t} returnTo="/ops" />
              ))}
            </ul>
          ) : (
            <Empty>今天没有到期任务。</Empty>
          )}
        </Card>

        <Card
          title={
            <span>
              新询盘 <span className="ml-1 font-normal text-stone-400">New inquiries</span>
            </span>
          }
        >
          {newInquiries.length ? (
            <ul className="divide-y divide-stone-100">
              {newInquiries.map((c) => (
                <li key={c.id} className="flex items-center justify-between gap-2 py-2">
                  <div className="min-w-0">
                    <Link href={`/ops/clients/${c.id}`} className="text-sm font-medium text-stone-900 hover:text-[#8C3B2E]">
                      {c.name}
                    </Link>
                    <p className="truncate text-xs text-stone-500">
                      {[c.country, c.destinations, c.party_size ? `${c.party_size} 人` : null].filter(Boolean).join(' · ') || '—'}
                    </p>
                  </div>
                  <Badge tone="blue">{clientStatusMeta(c.status).label}</Badge>
                </li>
              ))}
            </ul>
          ) : (
            <Empty>没有待处理的新询盘。</Empty>
          )}
        </Card>

        <Card
          title={
            <span>
              待报价 <span className="ml-1 font-normal text-stone-400">Awaiting quotation</span>
            </span>
          }
        >
          {awaitingQuote.length || draftQuotes.length ? (
            <ul className="divide-y divide-stone-100">
              {awaitingQuote.map((c) => (
                <li key={c.id} className="flex items-center justify-between gap-2 py-2">
                  <div className="min-w-0">
                    <Link href={`/ops/clients/${c.id}#quotations`} className="text-sm font-medium text-stone-900 hover:text-[#8C3B2E]">
                      {c.name}
                    </Link>
                    <p className="truncate text-xs text-stone-500">{[c.destinations, c.travel_dates, c.days ? `${c.days} 天` : null].filter(Boolean).join(' · ') || '—'}</p>
                  </div>
                  <Badge tone="teal">{clientStatusMeta(c.status).label}</Badge>
                </li>
              ))}
              {draftQuotes.map((q) => (
                <li key={q.id} className="flex items-center justify-between gap-2 py-2">
                  <div className="min-w-0">
                    <Link href={`/ops/clients/${q.client_id}#quotations`} className="text-sm font-medium text-stone-900 hover:text-[#8C3B2E]">
                      {q.client_name || '客户'}
                    </Link>
                    <p className="truncate text-xs text-stone-500">
                      报价草稿 · {q.destination || '—'} · {q.currency} {q.total ?? '—'}
                    </p>
                  </div>
                  <Badge tone="gray">草稿</Badge>
                </li>
              ))}
            </ul>
          ) : (
            <Empty>没有待制作或待发送的报价。</Empty>
          )}
        </Card>

        <Card
          title={
            <span>
              待跟进 <span className="ml-1 font-normal text-stone-400">Follow-ups</span>
            </span>
          }
        >
          {followUp.length ? (
            <ul className="divide-y divide-stone-100">
              {followUp.map((c) => (
                <li key={c.id} className="flex items-center justify-between gap-2 py-2">
                  <div className="min-w-0">
                    <Link href={`/ops/clients/${c.id}`} className="text-sm font-medium text-stone-900 hover:text-[#8C3B2E]">
                      {c.name}
                    </Link>
                    <p className="text-xs text-stone-500">
                      下次跟进：{c.next_follow_up_at ? fmtDate(c.next_follow_up_at) : '未设置'}
                    </p>
                  </div>
                  <Badge tone="indigo">{clientStatusMeta(c.status).label}</Badge>
                </li>
              ))}
            </ul>
          ) : (
            <Empty>暂无待跟进客户。</Empty>
          )}
        </Card>

        <Card
          title={
            <span>
              即将出行订单 <span className="ml-1 font-normal text-stone-400">Upcoming trips</span>
            </span>
          }
        >
          {upcomingTrips.length ? (
            <ul className="divide-y divide-stone-100">
              {upcomingTrips.map((o) => (
                <li key={o.id} className="flex items-center justify-between gap-2 py-2">
                  <div className="min-w-0">
                    <Link href={`/ops/clients/${o.client_id}#orders`} className="text-sm font-medium text-stone-900 hover:text-[#8C3B2E]">
                      {o.client_name || '客户'}
                    </Link>
                    <p className="truncate text-xs text-stone-500">
                      {o.trip_start_date} → {o.trip_end_date || '—'} · {o.vehicle || '车辆待确认'} · {o.party_size || '—'} 人
                    </p>
                  </div>
                  <Badge tone="green">{daysBetween(today, o.trip_start_date || today)} 天后</Badge>
                </li>
              ))}
            </ul>
          ) : (
            <Empty>未来 30 天没有即将出行的订单。</Empty>
          )}
        </Card>

        <Card
          title={
            <span>
              待邀请评价 <span className="ml-1 font-normal text-stone-400">Review invitations due</span>
            </span>
          }
        >
          {reviewsDue.length ? (
            <ul className="divide-y divide-stone-100">
              {reviewsDue.map((r) => (
                <li key={r.id} className="flex items-center justify-between gap-2 py-2">
                  <div className="min-w-0">
                    <Link href={`/ops/clients/${r.client_id}#reviews`} className="text-sm font-medium text-stone-900 hover:text-[#8C3B2E]">
                      {r.client_name || '客户'}
                    </Link>
                    <p className="text-xs text-stone-500">
                      {r.status === 'reminder_due' ? '待发一次性提醒' : '待发首次邀请'} · 行程结束 {r.trip_end_date || '—'}
                    </p>
                  </div>
                  <Badge tone={r.status === 'reminder_due' ? 'amber' : 'blue'}>{r.status === 'reminder_due' ? '待发提醒' : '待邀请'}</Badge>
                </li>
              ))}
            </ul>
          ) : (
            <Empty>没有待邀请的评价。</Empty>
          )}
        </Card>

        <Card
          title={
            <span>
              之后的任务 <span className="ml-1 font-normal text-stone-400">Upcoming tasks</span>
            </span>
          }
        >
          {upcomingTasks.length ? (
            <ul className="divide-y divide-stone-100">
              {upcomingTasks.map((t) => (
                <TaskItem key={t.id} task={t} returnTo="/ops" />
              ))}
            </ul>
          ) : (
            <Empty>暂无后续任务。</Empty>
          )}
          <p className="mt-3 text-right text-xs">
            <Link href="/ops/tasks" className="font-medium text-[#8C3B2E] hover:underline">
              查看全部任务 →
            </Link>
          </p>
        </Card>
      </div>
    </>
  );
}
