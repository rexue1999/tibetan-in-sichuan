import Link from 'next/link';
import { requireUser } from '@/lib/ops/auth';
import { listClients, listTasks, getUserMap, syncAutoTasks } from '@/lib/ops/data';
import { can } from '@/lib/ops/constants';
import { dateOf, todaySH } from '@/lib/ops/time';
import { createTaskAction } from '../../_actions/tasks';
import { TaskItem } from '../../_components/task-item';
import { Card, Empty, PageHeader, btnPrimary, btnSecondary, inputCls, labelCls } from '../../_components/ui';

export const metadata = { title: 'Tasks' };
export const dynamic = 'force-dynamic';

export default async function TasksPage({
  searchParams,
}: {
  searchParams: { status?: string; assigned?: string };
}) {
  const user = await requireUser();
  await syncAutoTasks();
  const status = searchParams.status || 'open';
  const [tasks, clients, users] = await Promise.all([
    listTasks({ user, status, assigned: user.role === 'staff' ? undefined : searchParams.assigned }),
    listClients({ user }),
    getUserMap(),
  ]);
  const today = todaySH();
  const canAssign = can(user.role, 'tasks.assign');
  const assignOptions = Array.from(users.entries()).map(([id, u]) => ({ id, name: u.name, role: u.role }));
  const open = tasks.filter((t) => t.status === 'open');
  const overdue = open.filter((t) => t.due_at && t.due_at < new Date().toISOString());
  const dueToday = open.filter((t) => t.due_at && t.due_at >= new Date().toISOString() && dateOf(t.due_at) === today);
  const later = open.filter((t) => !overdue.includes(t) && !dueToday.includes(t));

  const tab = (value: string, label: string) => (
    <Link
      key={value}
      href={`/ops/tasks?status=${value}${searchParams.assigned ? `&assigned=${searchParams.assigned}` : ''}`}
      className={value === status ? btnPrimary : btnSecondary}
    >
      {label}
    </Link>
  );

  return (
    <>
      <PageHeader
        title="Tasks & reminders"
        subtitle="Automatic internal tasks (Asia/Shanghai) plus manual follow-ups · 任务与提醒"
        actions={
          <div className="flex flex-wrap gap-1.5">
            {tab('open', `Open (${status === 'open' ? open.length : '…'})`)}
            {tab('done', 'Done')}
            {tab('cancelled', 'Cancelled')}
            {tab('all', 'All')}
          </div>
        }
      />

      <Card className="mb-5" title="Add a task">
        <form action={createTaskAction} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          <input type="hidden" name="returnTo" value={`/ops/tasks?status=${status}`} />
          <label className="lg:col-span-2">
            <span className={labelCls}>Task *</span>
            <input name="title" required className={inputCls} placeholder="e.g. Call client about deposit" />
          </label>
          <label>
            <span className={labelCls}>Client (optional)</span>
            <select name="client_id" className={inputCls} defaultValue="">
              <option value="">—</option>
              {clients.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span className={labelCls}>Due date</span>
            <input name="due_date" type="date" defaultValue={today} className={inputCls} />
          </label>
          <label>
            <span className={labelCls}>Priority</span>
            <select name="priority" className={inputCls} defaultValue="normal">
              <option value="high">High</option>
              <option value="normal">Normal</option>
              <option value="low">Low</option>
            </select>
          </label>
          {canAssign ? (
            <label>
              <span className={labelCls}>Assign to</span>
              <select name="assigned_to" className={inputCls} defaultValue={user.id}>
                {assignOptions.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name}
                  </option>
                ))}
              </select>
            </label>
          ) : null}
          <label className="lg:col-span-5">
            <span className={labelCls}>Note</span>
            <input name="note" className={inputCls} />
          </label>
          <div className="flex items-end">
            <button type="submit" className={btnPrimary}>
              Add task
            </button>
          </div>
        </form>
      </Card>

      {status === 'open' ? (
        <div className="grid gap-5 xl:grid-cols-3">
          <Card title={`Overdue (${overdue.length}) · 逾期`}>
            {overdue.length ? (
              <ul className="divide-y divide-stone-100">
                {overdue.map((t) => (
                  <TaskItem key={t.id} task={t} returnTo={`/ops/tasks?status=${status}`} />
                ))}
              </ul>
            ) : (
              <Empty>No overdue tasks.</Empty>
            )}
          </Card>
          <Card title={`Due today (${dueToday.length}) · 今日`}>
            {dueToday.length ? (
              <ul className="divide-y divide-stone-100">
                {dueToday.map((t) => (
                  <TaskItem key={t.id} task={t} returnTo={`/ops/tasks?status=${status}`} />
                ))}
              </ul>
            ) : (
              <Empty>Nothing due today.</Empty>
            )}
          </Card>
          <Card title={`Upcoming (${later.length}) · 之后`}>
            {later.length ? (
              <ul className="divide-y divide-stone-100">
                {later.map((t) => (
                  <TaskItem key={t.id} task={t} returnTo={`/ops/tasks?status=${status}`} />
                ))}
              </ul>
            ) : (
              <Empty>No upcoming tasks.</Empty>
            )}
          </Card>
        </div>
      ) : (
        <Card title={`${tasks.length} task${tasks.length === 1 ? '' : 's'}`}>
          {tasks.length ? (
            <ul className="divide-y divide-stone-100">
              {tasks.map((t) => (
                <TaskItem key={t.id} task={t} returnTo={`/ops/tasks?status=${status}`} />
              ))}
            </ul>
          ) : (
            <Empty>No tasks in this view.</Empty>
          )}
        </Card>
      )}
    </>
  );
}
