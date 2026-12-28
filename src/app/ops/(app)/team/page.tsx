import { redirect } from 'next/navigation';
import { requireUser, listUsers } from '@/lib/ops/auth';
import { can } from '@/lib/ops/constants';
import { createStaffAction, resetPasswordAction, updateUserAction } from '../../_actions/admin';
import { Badge, Card, Notice, PageHeader, btnPrimary, btnSecondary, inputCls, labelCls } from '../../_components/ui';
import { fmtDateTime } from '@/lib/ops/time';

export const metadata = { title: 'Team' };
export const dynamic = 'force-dynamic';

const ERRORS: Record<string, string> = {
  fields: 'Please fill in name and a valid email.',
  role: 'Invalid role.',
  password: 'Password must be at least 10 characters.',
  exists: 'A user with this email already exists.',
  self: 'You cannot demote or deactivate your own Owner account.',
  lastowner: 'At least one active Owner must remain.',
};

export default async function TeamPage({ searchParams }: { searchParams: { error?: string; created?: string; saved?: string } }) {
  const user = await requireUser();
  if (!can(user.role, 'team.manage')) redirect('/ops');
  const users = await listUsers();
  const err = searchParams.error ? ERRORS[searchParams.error] || 'Request failed.' : null;

  return (
    <>
      <PageHeader title="Team & permissions" subtitle="Owner only · 员工与权限管理（Owner / Manager / Staff）" />
      {searchParams.created ? <Notice tone="green">Employee account created.</Notice> : null}
      {searchParams.saved ? <Notice tone="green">Saved.</Notice> : null}
      {err ? <Notice tone="red">{err}</Notice> : null}

      <div className="mb-5 rounded-lg border border-stone-200 bg-white px-4 py-3 text-xs text-stone-600 shadow-sm">
        <strong>Roles:</strong> Owner — everything, team, price config, export. Manager — clients, quotations, orders, tasks, assign staff, approve review replies. Staff — only clients assigned to them: update status, log communication, create tasks, use templates. Staff cannot see other staff&apos;s clients, prices settings, team or export.
      </div>

      <Card className="mb-5" title="Add employee">
        <form action={createStaffAction} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <label>
            <span className={labelCls}>Name *</span>
            <input name="name" required className={inputCls} />
          </label>
          <label>
            <span className={labelCls}>Email *</span>
            <input name="email" type="email" required className={inputCls} />
          </label>
          <label>
            <span className={labelCls}>Role</span>
            <select name="role" className={inputCls} defaultValue="staff">
              <option value="staff">Staff</option>
              <option value="manager">Manager</option>
              <option value="owner">Owner</option>
            </select>
          </label>
          <label>
            <span className={labelCls}>Temporary password (min 10 chars) *</span>
            <input name="password" type="password" required minLength={10} className={inputCls} autoComplete="new-password" />
          </label>
          <div className="flex items-end">
            <button type="submit" className={btnPrimary}>
              Create employee
            </button>
          </div>
        </form>
        <p className="mt-2 text-xs text-stone-400">Share the temporary password privately; the employee can ask you to reset it later. All sessions are server-side and can be revoked instantly.</p>
      </Card>

      <Card title={`Users (${users.length})`}>
        <div className="space-y-3">
          {users.map((u) => (
            <div key={u.id} className="rounded-lg border border-stone-200 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold text-stone-900">
                    {u.name} {u.id === user.id ? <span className="text-xs font-normal text-stone-400">(you)</span> : null}
                  </p>
                  <p className="text-xs text-stone-500">
                    {u.email} · created {fmtDateTime(u.created_at)} · last login {u.last_login_at ? fmtDateTime(u.last_login_at) : 'never'}
                  </p>
                </div>
                <Badge tone={u.role === 'owner' ? 'red' : u.role === 'manager' ? 'indigo' : 'gray'}>{u.role}</Badge>
              </div>
              <form action={updateUserAction} className="mt-3 flex flex-wrap items-end gap-2">
                <input type="hidden" name="id" value={u.id} />
                <label>
                  <span className={labelCls}>Role</span>
                  <select name="role" defaultValue={u.role} className={inputCls}>
                    <option value="owner">Owner</option>
                    <option value="manager">Manager</option>
                    <option value="staff">Staff</option>
                  </select>
                </label>
                <label>
                  <span className={labelCls}>Status</span>
                  <select name="is_active" defaultValue={u.is_active ? '1' : '0'} className={inputCls}>
                    <option value="1">Active</option>
                    <option value="0">Disabled (sessions revoked)</option>
                  </select>
                </label>
                <button type="submit" className={btnSecondary}>
                  Save
                </button>
              </form>
              <details className="mt-2">
                <summary className="cursor-pointer text-xs text-stone-500 hover:text-stone-800">Reset password</summary>
                <form action={resetPasswordAction} className="mt-2 flex flex-wrap items-end gap-2">
                  <input type="hidden" name="id" value={u.id} />
                  <label>
                    <span className={labelCls}>New password (min 10 chars)</span>
                    <input name="password" type="password" required minLength={10} className={inputCls} autoComplete="new-password" />
                  </label>
                  <button type="submit" className={btnSecondary}>
                    Reset password & revoke sessions
                  </button>
                </form>
              </details>
            </div>
          ))}
        </div>
      </Card>
    </>
  );
}
