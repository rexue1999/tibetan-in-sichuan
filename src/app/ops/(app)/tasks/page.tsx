import Link from 'next/link';
import { requireUser } from '@/lib/ops/auth';
import { listClients, listTasks, getUserMap, syncAutoTasks } from '@/lib/ops/data';
import { can, TASK_PRIORITIES } from '@/lib/ops/constants';
import { dateOf, todaySH } from '@/lib/ops/time';
import { createTaskAction } from '../../_actions/tasks';
import { TaskItem } from '../../_components/task-item';
import { Card, Empty, PageHeader, btnPrimary, btnSecondary, inputCls, labelCls } from '../../_components/ui';

export const metadata = { title: '任务与提醒 · 运营工作台' };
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
        title="任务与提醒"
        subtitle="自动生成的内部任务（Asia/Shanghai 时区）及手动跟进"
        actions={
          <div className="flex flex-wrap gap-1.5">
            {tab('open', `未完成 (${status === 'open' ? open.length : '…'})`)}
            {tab('done', '已完成')}
            {tab('cancelled', '已取消')}
            {tab('all', '全部')}
          </div>
        }
      />

      <Card className="mb-5" title="新增任务">
        <form action={createTaskAction} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          <input type="hidden" name="returnTo" value={`/ops/tasks?status=${status}`} />
          <label className="lg:col-span-2">
            <span className={labelCls}>任务内容 *</span>
            <input name="title" required className={inputCls} placeholder="例如：致电客户确认定金" />
          </label>
          <label>
            <span className={labelCls}>关联客户（可选）</span>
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
            <span className={labelCls}>截止日期</span>
            <input name="due_date" type="date" defaultValue={today} className={inputCls} />
          </label>
          <label>
            <span className={labelCls}>优先级</span>
            <select name="priority" className={inputCls} defaultValue="normal">
              {TASK_PRIORITIES.map((p) => (
                <option key={p.value} value={p.value}>
                  {p.label}
                </option>
              ))}
            </select>
          </label>
          {canAssign ? (
            <label>
              <span className={labelCls}>指派给</span>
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
            <span className={labelCls}>备注</span>
            <input name="note" className={inputCls} />
          </label>
          <div className="flex items-end">
            <button type="submit" className={btnPrimary}>
              添加任务
            </button>
          </div>
        </form>
      </Card>

      {status === 'open' ? (
        <div className="grid gap-5 xl:grid-cols-3">
          <Card title={`逾期 (${overdue.length})`}>
            {overdue.length ? (
              <ul className="divide-y divide-stone-100">
                {overdue.map((t) => (
                  <TaskItem key={t.id} task={t} returnTo={`/ops/tasks?status=${status}`} />
                ))}
              </ul>
            ) : (
              <Empty>暂无逾期任务。</Empty>
            )}
          </Card>
          <Card title={`今日到期 (${dueToday.length})`}>
            {dueToday.length ? (
              <ul className="divide-y divide-stone-100">
                {dueToday.map((t) => (
                  <TaskItem key={t.id} task={t} returnTo={`/ops/tasks?status=${status}`} />
                ))}
              </ul>
            ) : (
              <Empty>今天没有到期任务。</Empty>
            )}
          </Card>
          <Card title={`之后 (${later.length})`}>
            {later.length ? (
              <ul className="divide-y divide-stone-100">
                {later.map((t) => (
                  <TaskItem key={t.id} task={t} returnTo={`/ops/tasks?status=${status}`} />
                ))}
              </ul>
            ) : (
              <Empty>暂无后续任务。</Empty>
            )}
          </Card>
        </div>
      ) : (
        <Card title={`共 ${tasks.length} 项任务`}>
          {tasks.length ? (
            <ul className="divide-y divide-stone-100">
              {tasks.map((t) => (
                <TaskItem key={t.id} task={t} returnTo={`/ops/tasks?status=${status}`} />
              ))}
            </ul>
          ) : (
            <Empty>该视图下没有任务。</Empty>
          )}
        </Card>
      )}
    </>
  );
}
