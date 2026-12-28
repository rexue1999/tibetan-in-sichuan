import Link from 'next/link';
import { requireUser } from '@/lib/ops/auth';
import { listClients, getUserMap } from '@/lib/ops/data';
import { CLIENT_STATUSES, clientStatusMeta, can } from '@/lib/ops/constants';
import { fmtDate, todaySH, dateOf } from '@/lib/ops/time';
import { Badge, Card, Empty, PageHeader, btnPrimary, btnSecondary, inputCls, labelCls } from '../../_components/ui';

export const metadata = { title: '客户 · 运营工作台' };
export const dynamic = 'force-dynamic';

export default async function ClientsPage({
  searchParams,
}: {
  searchParams: { q?: string; status?: string; assigned?: string; sort?: string };
}) {
  const user = await requireUser();
  const [clients, users] = await Promise.all([
    listClients({ user, q: searchParams.q, status: searchParams.status, assigned: searchParams.assigned, sort: searchParams.sort }),
    getUserMap(),
  ]);
  const today = todaySH();
  const staff = users.get(user.id);

  return (
    <>
      <PageHeader
        title="客户列表"
        subtitle={
          user.role === 'staff'
            ? '仅显示分配给你的客户'
            : `共显示 ${clients.length} 位客户`
        }
        actions={
          can(user.role, 'clients.create') ? (
            <Link href="/ops/clients/new" className={btnPrimary}>
              + 新建客户
            </Link>
          ) : null
        }
      />

      <Card className="mb-5">
        <form method="get" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <label className="block lg:col-span-2">
            <span className={labelCls}>搜索姓名、邮箱、电话、目的地、国家</span>
            <input name="q" defaultValue={searchParams.q || ''} className={inputCls} placeholder="例如：Sarah、塔公、德国" />
          </label>
          <label className="block">
            <span className={labelCls}>状态</span>
            <select name="status" defaultValue={searchParams.status || ''} className={inputCls}>
              <option value="">全部状态</option>
              {CLIENT_STATUSES.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
          {user.role !== 'staff' ? (
            <label className="block">
              <span className={labelCls}>负责人</span>
              <select name="assigned" defaultValue={searchParams.assigned || ''} className={inputCls}>
                <option value="">全部员工</option>
                {Array.from(users.entries()).map(([id, u]) => (
                  <option key={id} value={id}>
                    {u.name}
                  </option>
                ))}
              </select>
            </label>
          ) : (
            <div className="hidden lg:block" />
          )}
          <label className="block">
            <span className={labelCls}>排序</span>
            <select name="sort" defaultValue={searchParams.sort || 'created'} className={inputCls}>
              <option value="created">最新创建</option>
              <option value="updated">最近更新</option>
              <option value="followup">下次跟进</option>
              <option value="status">按状态</option>
              <option value="name">姓名 A–Z</option>
            </select>
          </label>
          <div className="flex items-end gap-2 lg:col-span-5">
            <button type="submit" className={btnPrimary}>
              筛选
            </button>
            <Link href="/ops/clients" className={btnSecondary}>
              重置
            </Link>
            <span className="ml-auto hidden text-xs text-stone-400 sm:block">
              {staff ? `当前登录：${staff.name}` : ''}
            </span>
          </div>
        </form>
      </Card>

      <Card>
        {clients.length === 0 ? (
          <Empty>没有符合筛选条件的客户。</Empty>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[860px] text-left text-sm">
              <thead>
                <tr className="border-b border-stone-200 text-[11px] uppercase tracking-wide text-stone-500">
                  <th className="py-2 pr-3 font-medium">客户</th>
                  <th className="py-2 pr-3 font-medium">状态</th>
                  <th className="py-2 pr-3 font-medium">行程</th>
                  <th className="py-2 pr-3 font-medium">负责人</th>
                  <th className="py-2 pr-3 font-medium">最近联系</th>
                  <th className="py-2 pr-3 font-medium">下次跟进</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {clients.map((c) => {
                  const meta = clientStatusMeta(c.status);
                  const overdue = c.next_follow_up_at && dateOf(c.next_follow_up_at) <= today && !['lost', 'completed'].includes(c.status);
                  return (
                    <tr key={c.id} className="align-top hover:bg-stone-50">
                      <td className="py-2.5 pr-3">
                        <Link href={`/ops/clients/${c.id}`} className="font-medium text-stone-900 hover:text-[#8C3B2E]">
                          {c.name}
                        </Link>
                        <p className="text-xs text-stone-500">
                          {[c.country, c.preferred_language ? c.preferred_language.toUpperCase() : null, c.contact_channel].filter(Boolean).join(' · ') || '—'}
                        </p>
                      </td>
                      <td className="py-2.5 pr-3">
                        <Badge tone={meta.tone}>{meta.label}</Badge>
                      </td>
                      <td className="py-2.5 pr-3 text-xs text-stone-600">
                        <p>{c.destinations || '—'}</p>
                        <p className="text-stone-400">
                          {[c.travel_dates, c.party_size ? `${c.party_size} 人` : null, c.days ? `${c.days} 天` : null].filter(Boolean).join(' · ') || ''}
                        </p>
                      </td>
                      <td className="py-2.5 pr-3 text-xs text-stone-600">{c.assignee_name || '未分配'}</td>
                      <td className="py-2.5 pr-3 text-xs text-stone-600">{fmtDate(c.last_contact_at)}</td>
                      <td className={`py-2.5 pr-3 text-xs ${overdue ? 'font-semibold text-red-600' : 'text-stone-600'}`}>
                        {fmtDate(c.next_follow_up_at)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </>
  );
}
