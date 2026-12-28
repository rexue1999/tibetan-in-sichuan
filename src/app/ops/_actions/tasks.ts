'use server';

import { redirect } from 'next/navigation';
import { actionUserWith, logAudit } from '@/lib/ops/auth';
import { one, run } from '@/lib/ops/db';
import { can, uid } from '@/lib/ops/constants';
import { getClientScoped, type TaskRow } from '@/lib/ops/data';
import { dueFromDate, fromLocalInput, todaySH } from '@/lib/ops/time';
import { safeReturn, sn, s } from './util';

export async function createTaskAction(fd: FormData) {
  const user = await actionUserWith('tasks.manage');
  const title = s(fd, 'title');
  const fallback = s(fd, 'client_id') ? `/ops/clients/${s(fd, 'client_id')}#tasks` : '/ops/tasks';
  const back = safeReturn(fd, fallback);
  if (!title) redirect(back);
  const clientId = sn(fd, 'client_id');
  if (user.role === 'staff') {
    if (clientId) {
      const c = await getClientScoped(clientId, user);
      if (!c) redirect('/ops/tasks');
    }
  }
  const dueAt = fromLocalInput(s(fd, 'due_local')) || (s(fd, 'due_date') ? dueFromDate(s(fd, 'due_date')) : dueFromDate(todaySH()));
  let assigned = sn(fd, 'assigned_to');
  if (!can(user.role, 'tasks.assign')) assigned = user.id;
  if (user.role === 'staff') assigned = user.id;
  const id = uid();
  await run(
    `INSERT INTO ops_tasks (id, client_id, order_id, type, title, due_at, priority, status, assigned_to, note, created_by, created_at) VALUES (?, ?, NULL, ?, ?, ?, ?, 'open', ?, ?, ?, ?)`,
    [id, clientId, s(fd, 'type') || 'custom', title, dueAt, s(fd, 'priority') || 'normal', assigned || user.id, sn(fd, 'note'), user.id, new Date().toISOString()],
  );
  await logAudit(user.id, 'task.create', 'task', id, title);
  redirect(back);
}

export async function toggleTaskAction(fd: FormData) {
  const user = await actionUserWith('tasks.manage');
  const id = s(fd, 'id');
  const back = safeReturn(fd, '/ops/tasks');
  const task = await one<TaskRow>(`SELECT * FROM ops_tasks WHERE id = ?`, [id]);
  if (!task) redirect(back);
  if (user.role === 'staff') {
    let ok = task.assigned_to === user.id;
    if (!ok && task.client_id) {
      const c = await getClientScoped(task.client_id, user);
      ok = Boolean(c);
    }
    if (!ok) redirect(back);
  }
  const next = task.status === 'open' ? 'done' : 'open';
  await run(`UPDATE ops_tasks SET status=?, completed_at=?, completed_by=? WHERE id=?`, [
    next,
    next === 'done' ? new Date().toISOString() : null,
    next === 'done' ? user.id : null,
    id,
  ]);
  await logAudit(user.id, `task.${next}`, 'task', id, task.title);
  redirect(back);
}
