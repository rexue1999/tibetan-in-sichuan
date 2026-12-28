import Link from 'next/link';
import { requireUser } from '@/lib/ops/auth';
import { listClients, getUserMap } from '@/lib/ops/data';
import { CLIENT_STATUSES, clientStatusMeta, can } from '@/lib/ops/constants';
import { fmtDate, todaySH, dateOf } from '@/lib/ops/time';
import { Badge, Card, Empty, PageHeader, btnPrimary, btnSecondary, inputCls, labelCls } from '../../_components/ui';

export const metadata = { title: 'Clients' };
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
        title="Clients"
        subtitle={
          user.role === 'staff'
            ? 'Showing only clients assigned to you · 仅显示分配给你的客户'
            : `${clients.length} client${clients.length === 1 ? '' : 's'} shown · 客户列表`
        }
        actions={
          can(user.role, 'clients.create') ? (
            <Link href="/ops/clients/new" className={btnPrimary}>
              + New client
            </Link>
          ) : null
        }
      />

      <Card className="mb-5">
        <form method="get" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <label className="block lg:col-span-2">
            <span className={labelCls}>Search name, email, phone, destination, country</span>
            <input name="q" defaultValue={searchParams.q || ''} className={inputCls} placeholder="e.g. Sarah, Tagong, Germany" />
          </label>
          <label className="block">
            <span className={labelCls}>Status</span>
            <select name="status" defaultValue={searchParams.status || ''} className={inputCls}>
              <option value="">All statuses</option>
              {CLIENT_STATUSES.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
          {user.role !== 'staff' ? (
            <label className="block">
              <span className={labelCls}>Owner</span>
              <select name="assigned" defaultValue={searchParams.assigned || ''} className={inputCls}>
                <option value="">Anyone</option>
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
            <span className={labelCls}>Sort</span>
            <select name="sort" defaultValue={searchParams.sort || 'created'} className={inputCls}>
              <option value="created">Newest first</option>
              <option value="updated">Recently updated</option>
              <option value="followup">Next follow-up</option>
              <option value="status">Status</option>
              <option value="name">Name A–Z</option>
            </select>
          </label>
          <div className="flex items-end gap-2 lg:col-span-5">
            <button type="submit" className={btnPrimary}>
              Apply filters
            </button>
            <Link href="/ops/clients" className={btnSecondary}>
              Reset
            </Link>
            <span className="ml-auto hidden text-xs text-stone-400 sm:block">
              {staff ? `Signed in: ${staff.name}` : ''}
            </span>
          </div>
        </form>
      </Card>

      <Card>
        {clients.length === 0 ? (
          <Empty>No clients match these filters.</Empty>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[860px] text-left text-sm">
              <thead>
                <tr className="border-b border-stone-200 text-[11px] uppercase tracking-wide text-stone-500">
                  <th className="py-2 pr-3 font-medium">Client</th>
                  <th className="py-2 pr-3 font-medium">Status</th>
                  <th className="py-2 pr-3 font-medium">Trip</th>
                  <th className="py-2 pr-3 font-medium">Owner</th>
                  <th className="py-2 pr-3 font-medium">Last contact</th>
                  <th className="py-2 pr-3 font-medium">Next follow-up</th>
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
                          {[c.travel_dates, c.party_size ? `${c.party_size} pax` : null, c.days ? `${c.days}d` : null].filter(Boolean).join(' · ') || ''}
                        </p>
                      </td>
                      <td className="py-2.5 pr-3 text-xs text-stone-600">{c.assignee_name || 'Unassigned'}</td>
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
