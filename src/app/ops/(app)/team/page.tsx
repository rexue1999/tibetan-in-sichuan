import { redirect } from 'next/navigation';
import { requireUser, listUsers } from '@/lib/ops/auth';
import { can, ROLES } from '@/lib/ops/constants';
import { createStaffAction, resetPasswordAction, updateUserAction } from '../../_actions/admin';
import { Badge, Card, Notice, PageHeader, btnPrimary, btnSecondary, inputCls, labelCls } from '../../_components/ui';
import { fmtDateTime } from '@/lib/ops/time';

export const metadata = { title: '员工与权限 · 运营工作台' };
export const dynamic = 'force-dynamic';

const ERRORS: Record<string, string> = {
  fields: '请填写姓名和有效邮箱。',
  role: '角色无效。',
  password: '密码长度需为 10–256 位。',
  exists: '该邮箱已被注册。',
  self: '不能降级或停用你自己的负责人账号。',
  lastowner: '必须至少保留一位有效负责人。',
};

export default async function TeamPage({ searchParams }: { searchParams: { error?: string; created?: string; saved?: string } }) {
  const user = await requireUser();
  if (!can(user.role, 'team.manage')) redirect('/ops');
  const users = await listUsers();
  const err = searchParams.error ? ERRORS[searchParams.error] || '操作失败。' : null;
  const roleLabel = (r: string) => ROLES.find((x) => x.value === r)?.label || r;

  return (
    <>
      <PageHeader title="员工与权限" subtitle="仅限负责人 · 员工账号与角色管理" />
      {searchParams.created ? <Notice tone="green">员工账号已创建。</Notice> : null}
      {searchParams.saved ? <Notice tone="green">已保存。</Notice> : null}
      {err ? <Notice tone="red">{err}</Notice> : null}

      <div className="mb-5 rounded-lg border border-stone-200 bg-white px-4 py-3 text-xs text-stone-600 shadow-sm">
        <strong>角色说明：</strong>负责人（Owner）— 全部权限，含员工管理、参考价配置、导出与审计；经理（Manager）— 客户、报价、订单、任务、分配员工、审核投诉与评价回复；员工（Staff）— 仅查看分配给自己的客户，可更新进度、记录沟通、建任务、使用模板。员工看不到其他员工的客户、价格设置、团队与导出。
      </div>

      <Card className="mb-5" title="新增员工">
        <form action={createStaffAction} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <label>
            <span className={labelCls}>姓名 *</span>
            <input name="name" required className={inputCls} />
          </label>
          <label>
            <span className={labelCls}>邮箱 *</span>
            <input name="email" type="email" required className={inputCls} />
          </label>
          <label>
            <span className={labelCls}>角色</span>
            <select name="role" className={inputCls} defaultValue="staff">
              {ROLES.map((r) => (
                <option key={r.value} value={r.value}>
                  {r.label}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span className={labelCls}>临时密码（至少 10 位）*</span>
            <input name="password" type="password" required minLength={10} className={inputCls} autoComplete="new-password" />
          </label>
          <div className="flex items-end">
            <button type="submit" className={btnPrimary}>
              创建员工
            </button>
          </div>
        </form>
        <p className="mt-2 text-xs text-stone-400">请私下告知临时密码；之后可由负责人重置。会话全部由服务端管理，可随时撤销。</p>
      </Card>

      <Card title={`员工列表（${users.length}）`}>
        <div className="space-y-3">
          {users.map((u) => (
            <div key={u.id} className="rounded-lg border border-stone-200 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold text-stone-900">
                    {u.name} {u.id === user.id ? <span className="text-xs font-normal text-stone-400">（当前账号）</span> : null}
                  </p>
                  <p className="text-xs text-stone-500">
                    {u.email} · 创建于 {fmtDateTime(u.created_at)} · 最近登录 {u.last_login_at ? fmtDateTime(u.last_login_at) : '从未登录'}
                  </p>
                </div>
                <Badge tone={u.role === 'owner' ? 'red' : u.role === 'manager' ? 'indigo' : 'gray'}>{roleLabel(u.role)}</Badge>
              </div>
              <form action={updateUserAction} className="mt-3 flex flex-wrap items-end gap-2">
                <input type="hidden" name="id" value={u.id} />
                <label>
                  <span className={labelCls}>角色</span>
                  <select name="role" defaultValue={u.role} className={inputCls}>
                    {ROLES.map((r) => (
                      <option key={r.value} value={r.value}>
                        {r.label}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  <span className={labelCls}>状态</span>
                  <select name="is_active" defaultValue={u.is_active ? '1' : '0'} className={inputCls}>
                    <option value="1">启用</option>
                    <option value="0">停用（撤销全部会话）</option>
                  </select>
                </label>
                <button type="submit" className={btnSecondary}>
                  保存
                </button>
              </form>
              <details className="mt-2">
                <summary className="cursor-pointer text-xs text-stone-500 hover:text-stone-800">重置密码</summary>
                <form action={resetPasswordAction} className="mt-2 flex flex-wrap items-end gap-2">
                  <input type="hidden" name="id" value={u.id} />
                  <label>
                    <span className={labelCls}>新密码（至少 10 位）</span>
                    <input name="password" type="password" required minLength={10} className={inputCls} autoComplete="new-password" />
                  </label>
                  <button type="submit" className={btnSecondary}>
                    重置密码并撤销会话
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
