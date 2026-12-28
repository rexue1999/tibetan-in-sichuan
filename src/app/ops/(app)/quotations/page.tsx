import Link from 'next/link';
import { redirect } from 'next/navigation';
import { requireUser } from '@/lib/ops/auth';
import { getQuotations, syncAutoTasks } from '@/lib/ops/data';
import { QUOTATION_STATUSES, can } from '@/lib/ops/constants';
import { fmtDate } from '@/lib/ops/time';
import { Badge, Card, Empty, PageHeader, btnSecondary } from '../../_components/ui';

export const metadata = { title: 'Quotations' };
export const dynamic = 'force-dynamic';

const TONE: Record<string, string> = { draft: 'gray', sent: 'indigo', accepted: 'green', declined: 'red', expired: 'gray' };

export default async function QuotationsPage({ searchParams }: { searchParams: { status?: string } }) {
  const user = await requireUser();
  if (!can(user.role, 'quotations.manage')) redirect('/ops');
  await syncAutoTasks();
  const all = await getQuotations();
  const rows = searchParams.status ? all.filter((q) => q.status === searchParams.status) : all;

  return (
    <>
      <PageHeader
        title="Quotations"
        subtitle="All quotations across clients · 报价记录（在客户详情页创建与修改）"
        actions={
          <div className="flex flex-wrap gap-1.5">
            <Link href="/ops/quotations" className={!searchParams.status ? 'rounded-lg bg-[#8C3B2E] px-3 py-1.5 text-sm font-medium text-white' : btnSecondary}>
              All ({all.length})
            </Link>
            {QUOTATION_STATUSES.map((s) => (
              <Link
                key={s.value}
                href={`/ops/quotations?status=${s.value}`}
                className={searchParams.status === s.value ? 'rounded-lg bg-[#8C3B2E] px-3 py-1.5 text-sm font-medium text-white' : btnSecondary}
              >
                {s.label} ({all.filter((q) => q.status === s.value).length})
              </Link>
            ))}
          </div>
        }
      />
      <Card>
        {rows.length === 0 ? (
          <Empty>No quotations in this view.</Empty>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left text-sm">
              <thead>
                <tr className="border-b border-stone-200 text-[11px] uppercase tracking-wide text-stone-500">
                  <th className="py-2 pr-3 font-medium">Client</th>
                  <th className="py-2 pr-3 font-medium">Product / destination</th>
                  <th className="py-2 pr-3 font-medium">Vehicle · days</th>
                  <th className="py-2 pr-3 font-medium">Total</th>
                  <th className="py-2 pr-3 font-medium">Status</th>
                  <th className="py-2 pr-3 font-medium">Sent</th>
                  <th className="py-2 pr-3 font-medium">Valid until</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {rows.map((q) => (
                  <tr key={q.id} className="hover:bg-stone-50">
                    <td className="py-2.5 pr-3">
                      <Link href={`/ops/clients/${q.client_id}#quotations`} className="font-medium text-stone-900 hover:text-[#8C3B2E]">
                        {q.client_name || 'Client'}
                      </Link>
                    </td>
                    <td className="py-2.5 pr-3 text-xs text-stone-600">
                      {q.product || '—'}
                      <br />
                      <span className="text-stone-400">{q.destination || ''}</span>
                    </td>
                    <td className="py-2.5 pr-3 text-xs text-stone-600">
                      {q.vehicle_type || '—'}
                      <br />
                      <span className="text-stone-400">{q.days ?? '—'} × {q.daily_rate ?? '—'}</span>
                    </td>
                    <td className="py-2.5 pr-3 text-sm font-semibold tabular-nums">{q.currency} {q.total ?? '—'}</td>
                    <td className="py-2.5 pr-3">
                      <Badge tone={TONE[q.status]}>{QUOTATION_STATUSES.find((s) => s.value === q.status)?.label || q.status}</Badge>
                    </td>
                    <td className="py-2.5 pr-3 text-xs text-stone-600">{q.sent_at ? fmtDate(q.sent_at) : '—'}</td>
                    <td className="py-2.5 pr-3 text-xs text-stone-600">{q.valid_until || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </>
  );
}
