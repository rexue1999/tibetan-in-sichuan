import Link from 'next/link';
import { redirect } from 'next/navigation';
import { requireUser } from '@/lib/ops/auth';
import { getReviews, syncAutoTasks } from '@/lib/ops/data';
import { REPLY_STATUSES, REVIEW_STATUSES, can } from '@/lib/ops/constants';
import { Badge, Card, Empty, PageHeader, btnSecondary } from '../../_components/ui';

export const metadata = { title: 'Reviews' };
export const dynamic = 'force-dynamic';

export default async function ReviewsPage({ searchParams }: { searchParams: { status?: string } }) {
  const user = await requireUser();
  if (!can(user.role, 'reviews.manage')) redirect('/ops');
  await syncAutoTasks();
  const all = await getReviews();
  const rows = searchParams.status ? all.filter((r) => r.status === searchParams.status) : all;

  return (
    <>
      <PageHeader
        title="Reviews"
        subtitle="Review invitations and follow-up per the review SOP · 评价管理（操作在客户详情页完成）"
        actions={
          <div className="flex flex-wrap gap-1.5">
            <Link href="/ops/reviews" className={!searchParams.status ? 'rounded-lg bg-[#8C3B2E] px-3 py-1.5 text-sm font-medium text-white' : btnSecondary}>
              All ({all.length})
            </Link>
            {REVIEW_STATUSES.map((s) => (
              <Link
                key={s.value}
                href={`/ops/reviews?status=${s.value}`}
                className={searchParams.status === s.value ? 'rounded-lg bg-[#8C3B2E] px-3 py-1.5 text-sm font-medium text-white' : btnSecondary}
              >
                {s.label} ({all.filter((r) => r.status === s.value).length})
              </Link>
            ))}
          </div>
        }
      />
      <div className="mb-4 rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs text-stone-600 shadow-sm">
        SOP: only real guests · thank-you on trip end day (no review ask) · first invitation on day 7 · one reminder 7 days later if no review and no decline · stop on decline · max 2 contacts · OTA guests use the OTA review flow · no buying/inventing/rewarding reviews · no automatic replies · no aggregateRating.
      </div>
      <Card>
        {rows.length === 0 ? (
          <Empty>No review records in this view.</Empty>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left text-sm">
              <thead>
                <tr className="border-b border-stone-200 text-[11px] uppercase tracking-wide text-stone-500">
                  <th className="py-2 pr-3 font-medium">Client</th>
                  <th className="py-2 pr-3 font-medium">Status</th>
                  <th className="py-2 pr-3 font-medium">Trip end</th>
                  <th className="py-2 pr-3 font-medium">Invited</th>
                  <th className="py-2 pr-3 font-medium">Reminder</th>
                  <th className="py-2 pr-3 font-medium">Review</th>
                  <th className="py-2 pr-3 font-medium">Reply</th>
                  <th className="py-2 pr-3 font-medium">Website</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {rows.map((r) => {
                  const meta = REVIEW_STATUSES.find((s) => s.value === r.status);
                  return (
                    <tr key={r.id} className="hover:bg-stone-50">
                      <td className="py-2.5 pr-3">
                        <Link href={`/ops/clients/${r.client_id}#reviews`} className="font-medium text-stone-900 hover:text-[#8C3B2E]">
                          {r.client_name || 'Client'}
                        </Link>
                      </td>
                      <td className="py-2.5 pr-3">
                        <Badge tone={meta?.tone}>{meta?.label || r.status}</Badge>
                      </td>
                      <td className="py-2.5 pr-3 text-xs text-stone-600">{r.trip_end_date || '—'}</td>
                      <td className="py-2.5 pr-3 text-xs text-stone-600">{r.invited_at || '—'}</td>
                      <td className="py-2.5 pr-3 text-xs text-stone-600">
                        {r.reminded_at ? `sent ${r.reminded_at}` : r.reminder_due_at ? `due ${r.reminder_due_at}` : '—'}
                      </td>
                      <td className="py-2.5 pr-3 text-xs text-stone-600">
                        {r.received_at ? `${r.platform || ''} ${r.rating ? r.rating + '/5' : ''}` : '—'}
                      </td>
                      <td className="py-2.5 pr-3 text-xs text-stone-600">{REPLY_STATUSES.find((x) => x.value === r.reply_status)?.label || '—'}</td>
                      <td className="py-2.5 pr-3 text-xs text-stone-600">
                        {r.website_display_allowed ? `allowed · ${r.website_sync_status}` : 'not allowed'}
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
