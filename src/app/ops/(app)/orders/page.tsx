import Link from 'next/link';
import { redirect } from 'next/navigation';
import { requireUser } from '@/lib/ops/auth';
import { getOrders, syncAutoTasks } from '@/lib/ops/data';
import { ORDER_STATUSES, PAYMENT_STATUSES, can } from '@/lib/ops/constants';
import { todaySH } from '@/lib/ops/time';
import { Badge, Card, Empty, PageHeader, btnSecondary } from '../../_components/ui';

export const metadata = { title: 'Orders' };
export const dynamic = 'force-dynamic';

const TONE: Record<string, string> = { confirmed: 'green', in_progress: 'indigo', completed: 'green', cancelled: 'gray' };

export default async function OrdersPage({ searchParams }: { searchParams: { status?: string; view?: string } }) {
  const user = await requireUser();
  if (!can(user.role, 'orders.manage')) redirect('/ops');
  await syncAutoTasks();
  const today = todaySH();
  const all = await getOrders();
  let rows = searchParams.status ? all.filter((o) => o.status === searchParams.status) : all;
  if (searchParams.view === 'upcoming') rows = rows.filter((o) => ['confirmed', 'in_progress'].includes(o.status) && o.trip_start_date && o.trip_start_date >= today);

  return (
    <>
      <PageHeader
        title="Orders"
        subtitle="Confirmed bookings, payment status and trip details · 订单（在客户详情页创建与修改）"
        actions={
          <div className="flex flex-wrap gap-1.5">
            <Link href="/ops/orders" className={!searchParams.status && !searchParams.view ? 'rounded-lg bg-[#8C3B2E] px-3 py-1.5 text-sm font-medium text-white' : btnSecondary}>
              All ({all.length})
            </Link>
            <Link href="/ops/orders?view=upcoming" className={searchParams.view === 'upcoming' ? 'rounded-lg bg-[#8C3B2E] px-3 py-1.5 text-sm font-medium text-white' : btnSecondary}>
              Upcoming
            </Link>
            {ORDER_STATUSES.map((s) => (
              <Link
                key={s.value}
                href={`/ops/orders?status=${s.value}`}
                className={searchParams.status === s.value ? 'rounded-lg bg-[#8C3B2E] px-3 py-1.5 text-sm font-medium text-white' : btnSecondary}
              >
                {s.label} ({all.filter((o) => o.status === s.value).length})
              </Link>
            ))}
          </div>
        }
      />
      <Card>
        {rows.length === 0 ? (
          <Empty>No orders in this view.</Empty>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left text-sm">
              <thead>
                <tr className="border-b border-stone-200 text-[11px] uppercase tracking-wide text-stone-500">
                  <th className="py-2 pr-3 font-medium">Client</th>
                  <th className="py-2 pr-3 font-medium">Trip dates</th>
                  <th className="py-2 pr-3 font-medium">Vehicle / driver</th>
                  <th className="py-2 pr-3 font-medium">Status</th>
                  <th className="py-2 pr-3 font-medium">Payment</th>
                  <th className="py-2 pr-3 font-medium">Total / received / due</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {rows.map((o) => {
                  const due = (Number(o.amount_total) || 0) - (Number(o.amount_paid) || 0);
                  return (
                    <tr key={o.id} className="hover:bg-stone-50">
                      <td className="py-2.5 pr-3">
                        <Link href={`/ops/clients/${o.client_id}#orders`} className="font-medium text-stone-900 hover:text-[#8C3B2E]">
                          {o.client_name || 'Client'}
                        </Link>
                      </td>
                      <td className="py-2.5 pr-3 text-xs text-stone-600">
                        {o.trip_start_date || '—'} → {o.trip_end_date || '—'}
                        <br />
                        <span className="text-stone-400">{o.party_size ? `${o.party_size} pax` : ''}</span>
                      </td>
                      <td className="py-2.5 pr-3 text-xs text-stone-600">
                        {o.vehicle || '—'}
                        <br />
                        <span className="text-stone-400">{o.driver || 'Driver TBC'}{o.guide ? ` · Guide: ${o.guide}` : ''}</span>
                      </td>
                      <td className="py-2.5 pr-3">
                        <Badge tone={TONE[o.status]}>{ORDER_STATUSES.find((s) => s.value === o.status)?.label || o.status}</Badge>
                      </td>
                      <td className="py-2.5 pr-3">
                        <Badge tone={o.payment_status === 'paid_in_full' ? 'green' : o.payment_status === 'deposit_paid' ? 'amber' : 'red'}>
                          {PAYMENT_STATUSES.find((s) => s.value === o.payment_status)?.label || o.payment_status}
                        </Badge>
                      </td>
                      <td className="py-2.5 pr-3 text-xs tabular-nums text-stone-700">
                        {o.amount_total ?? '—'} / {o.amount_paid ?? 0} / <strong>{due}</strong>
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
