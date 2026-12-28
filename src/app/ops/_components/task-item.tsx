import Link from 'next/link';
import { toggleTaskAction } from '../_actions/tasks';
import { Badge, btnSmall } from './ui';
import { TASK_PRIORITIES, taskTypeMeta } from '@/lib/ops/constants';
import { fmtDateTime } from '@/lib/ops/time';
import type { TaskRow } from '@/lib/ops/data';

export function TaskItem({
  task,
  returnTo,
  showClient = true,
}: {
  task: TaskRow;
  returnTo: string;
  showClient?: boolean;
}) {
  const prio = TASK_PRIORITIES.find((p) => p.value === task.priority);
  const type = taskTypeMeta(task.type || 'custom');
  const open = task.status === 'open';
  return (
    <li className="flex items-start gap-3 py-2.5">
      {open ? (
        <form action={toggleTaskAction} className="pt-0.5">
          <input type="hidden" name="id" value={task.id} />
          <input type="hidden" name="returnTo" value={returnTo} />
          <button type="submit" title="Mark as done" className="mt-0.5 flex h-4 w-4 items-center justify-center rounded border border-stone-400 text-[10px] text-transparent hover:border-[#8C3B2E] hover:text-[#8C3B2E]">
            ✓
          </button>
        </form>
      ) : (
        <span className="mt-0.5 flex h-4 w-4 items-center justify-center rounded border border-emerald-300 bg-emerald-50 text-[10px] text-emerald-700">✓</span>
      )}
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className={`text-sm font-medium ${open ? 'text-stone-900' : 'text-stone-400 line-through'}`}>{task.title}</span>
          <Badge tone={prio?.tone}>{prio?.label || task.priority}</Badge>
          {task.status === 'cancelled' ? <Badge tone="gray">Cancelled</Badge> : null}
        </div>
        <p className="mt-0.5 text-xs text-stone-500">
          {type.label}
          {task.due_at ? ` · due ${fmtDateTime(task.due_at)}` : ''}
          {showClient && task.client_id && task.client_name ? (
            <>
              {' · '}
              <Link href={`/ops/clients/${task.client_id}`} className="text-[#8C3B2E] hover:underline">
                {task.client_name}
              </Link>
            </>
          ) : null}
          {task.assignee_name ? ` · ${task.assignee_name}` : ''}
        </p>
        {task.note ? <p className="mt-0.5 text-xs text-stone-400">{task.note}</p> : null}
      </div>
      {!open && task.status === 'done' ? (
        <form action={toggleTaskAction}>
          <input type="hidden" name="id" value={task.id} />
          <input type="hidden" name="returnTo" value={returnTo} />
          <button type="submit" className={btnSmall + ' text-stone-400'}>
            Reopen
          </button>
        </form>
      ) : null}
    </li>
  );
}
