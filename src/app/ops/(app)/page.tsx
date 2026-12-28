import Link from 'next/link';
import { requireUser } from '@/lib/ops/auth';
import { getOrders, getQuotations, getReviews, listClients, listTasks, syncAutoTasks } from '@/lib/ops/data';
import { clientStatusMeta } from '@/lib/ops/constants';
import { dateOf, daysBetween, fmtDate, todaySH } from '@/lib/ops/time';
import { Badge, Card, Empty, PageHeader, btnPrimary } from '../_components/ui';
import { TaskItem } from '../_components/task-item';

export const metadata = { title: 'Dashboard' };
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
    { label: 'Due today', zh: '今日待办', value: dueToday.length, tone: 'text-stone-900' },
    { label: 'Overdue tasks', zh: '逾期任务', value: overdue.length, tone: overdue.length ? 'text-red-600' : 'text-stone-900' },
    { label: 'New inquiries', zh: '新询盘', value: newInquiries.length, tone: 'text-blue-700' },
    { label: 'Awaiting quotation', zh: '待报价', value: awaitingQuote.length, tone: 'text-teal-700' },
    { label: 'Follow-ups', zh: '待跟进', value: followUp.length, tone: 'text-indigo-700' },
    { label: 'Upcoming trips (30d)', zh: '即将出行', value: upcomingTrips.length, tone: 'text-emerald-700' },
    { label: 'Reviews due', zh: '待邀请评价', value: reviewsDue.length, tone: 'text-amber-700' },
  ];

  return (
    <>
      <PageHeader
        title="Dashboard"
        subtitle={`Today is ${today} (Asia/Shanghai) · signed in as ${user.name} (${user.role})`}
        actions={
          <Link href="/ops/clients/new" className={btnPrimary}>
            + New client
          </Link>
        }
      />

      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4 xl:grid-cols-7">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border border-stone-200 bg-white px-4 py-3 shadow-sm">
            <p className={`text-2xl font-semibold tabular-nums ${s.tone}`}>{s.value}</p>
            <p className="mt-0.5 text-xs font-medium text-stone-700">{s.label}</p>
            <p className="text-[11px] text-stone-400">{s.zh}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        <Card
          title={
            <span>
              Overdue tasks <span className="ml-1 font-normal text-stone-400">逾期任务</span>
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
            <Empty>No overdue tasks.</Empty>
          )}
        </Card>

        <Card
          title={
            <span>
              Due today <span className="ml-1 font-normal text-stone-400">今日待办</span>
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
            <Empty>Nothing due today.</Empty>
          )}
        </Card>

        <Card
          title={
            <span>
              New inquiries <span className="ml-1 font-normal text-stone-400">新询盘</span>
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
                      {[c.country, c.destinations, c.party_size ? `${c.party_size} pax` : null].filter(Boolean).join(' · ') || '—'}
                    </p>
                  </div>
                  <Badge tone="blue">{clientStatusMeta(c.status).label}</Badge>
                </li>
              ))}
            </ul>
          ) : (
            <Empty>No new inquiries waiting.</Empty>
          )}
        </Card>

        <Card
          title={
            <span>
              Awaiting quotation <span className="ml-1 font-normal text-stone-400">待报价</span>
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
                    <p className="truncate text-xs text-stone-500">{[c.destinations, c.travel_dates, c.days ? `${c.days} days` : null].filter(Boolean).join(' · ') || '—'}</p>
                  </div>
                  <Badge tone="teal">{clientStatusMeta(c.status).label}</Badge>
                </li>
              ))}
              {draftQuotes.map((q) => (
                <li key={q.id} className="flex items-center justify-between gap-2 py-2">
                  <div className="min-w-0">
                    <Link href={`/ops/clients/${q.client_id}#quotations`} className="text-sm font-medium text-stone-900 hover:text-[#8C3B2E]">
                      {q.client_name || 'Client'}
                    </Link>
                    <p className="truncate text-xs text-stone-500">
                      Draft quotation · {q.destination || '—'} · {q.currency} {q.total ?? '—'}
                    </p>
                  </div>
                  <Badge tone="gray">Draft</Badge>
                </li>
              ))}
            </ul>
          ) : (
            <Empty>No quotations waiting to be prepared or sent.</Empty>
          )}
        </Card>

        <Card
          title={
            <span>
              Follow-ups <span className="ml-1 font-normal text-stone-400">待跟进</span>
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
                      Next follow-up: {c.next_follow_up_at ? fmtDate(c.next_follow_up_at) : 'not set'}
                    </p>
                  </div>
                  <Badge tone="indigo">{clientStatusMeta(c.status).label}</Badge>
                </li>
              ))}
            </ul>
          ) : (
            <Empty>No follow-ups due.</Empty>
          )}
        </Card>

        <Card
          title={
            <span>
              Upcoming trips <span className="ml-1 font-normal text-stone-400">即将出行订单</span>
            </span>
          }
        >
          {upcomingTrips.length ? (
            <ul className="divide-y divide-stone-100">
              {upcomingTrips.map((o) => (
                <li key={o.id} className="flex items-center justify-between gap-2 py-2">
                  <div className="min-w-0">
                    <Link href={`/ops/clients/${o.client_id}#orders`} className="text-sm font-medium text-stone-900 hover:text-[#8C3B2E]">
                      {o.client_name || 'Client'}
                    </Link>
                    <p className="truncate text-xs text-stone-500">
                      {o.trip_start_date} → {o.trip_end_date || '—'} · {o.vehicle || 'vehicle TBC'} · {o.party_size || '—'} pax
                    </p>
                  </div>
                  <Badge tone="green">{daysBetween(today, o.trip_start_date || today)}d</Badge>
                </li>
              ))}
            </ul>
          ) : (
            <Empty>No trips starting in the next 30 days.</Empty>
          )}
        </Card>

        <Card
          title={
            <span>
              Review invitations due <span className="ml-1 font-normal text-stone-400">待邀请评价</span>
            </span>
          }
        >
          {reviewsDue.length ? (
            <ul className="divide-y divide-stone-100">
              {reviewsDue.map((r) => (
                <li key={r.id} className="flex items-center justify-between gap-2 py-2">
                  <div className="min-w-0">
                    <Link href={`/ops/clients/${r.client_id}#reviews`} className="text-sm font-medium text-stone-900 hover:text-[#8C3B2E]">
                      {r.client_name || 'Client'}
                    </Link>
                    <p className="text-xs text-stone-500">
                      {r.status === 'reminder_due' ? 'One-time reminder due' : 'First invitation'} · trip ended {r.trip_end_date || '—'}
                    </p>
                  </div>
                  <Badge tone={r.status === 'reminder_due' ? 'amber' : 'blue'}>{r.status === 'reminder_due' ? 'Reminder Due' : 'Scheduled'}</Badge>
                </li>
              ))}
            </ul>
          ) : (
            <Empty>No review invitations waiting.</Empty>
          )}
        </Card>

        <Card
          title={
            <span>
              Upcoming tasks <span className="ml-1 font-normal text-stone-400">之后的任务</span>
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
            <Empty>No upcoming tasks.</Empty>
          )}
          <p className="mt-3 text-right text-xs">
            <Link href="/ops/tasks" className="font-medium text-[#8C3B2E] hover:underline">
              All tasks →
            </Link>
          </p>
        </Card>
      </div>
    </>
  );
}
