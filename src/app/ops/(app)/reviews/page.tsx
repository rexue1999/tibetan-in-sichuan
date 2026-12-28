import Link from 'next/link';
import { redirect } from 'next/navigation';
import { requireUser } from '@/lib/ops/auth';
import { getReviews, syncAutoTasks } from '@/lib/ops/data';
import { REPLY_STATUSES, REVIEW_STATUSES, WEBSITE_SYNC_STATUSES, can } from '@/lib/ops/constants';
import { Badge, Card, Empty, PageHeader, btnSecondary } from '../../_components/ui';

export const metadata = { title: '评价管理 · 运营工作台' };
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
        title="评价管理"
        subtitle="按评价 SOP 邀请与跟进（操作在客户详情页完成）"
        actions={
          <div className="flex flex-wrap gap-1.5">
            <Link href="/ops/reviews" className={!searchParams.status ? 'rounded-lg bg-[#8C3B2E] px-3 py-1.5 text-sm font-medium text-white' : btnSecondary}>
              全部 ({all.length})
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
        评价 SOP：只邀请真实完成行程的客户 · 结束当天只感谢不要求评价 · 第 7 天发首次邀请 · 满 7 天且无评价未拒绝才允许一次提醒 · 拒绝立即停止 · 最多两次联系 · OTA 客户走 OTA 自身机制 · 不购买/编造/代写评价、不提供奖励 · 不自动发布回复 · 不添加 aggregateRating。
      </div>
      <Card>
        {rows.length === 0 ? (
          <Empty>该视图下没有评价记录。</Empty>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left text-sm">
              <thead>
                <tr className="border-b border-stone-200 text-[11px] uppercase tracking-wide text-stone-500">
                  <th className="py-2 pr-3 font-medium">客户</th>
                  <th className="py-2 pr-3 font-medium">状态</th>
                  <th className="py-2 pr-3 font-medium">行程结束</th>
                  <th className="py-2 pr-3 font-medium">邀请日期</th>
                  <th className="py-2 pr-3 font-medium">提醒</th>
                  <th className="py-2 pr-3 font-medium">评价</th>
                  <th className="py-2 pr-3 font-medium">回复状态</th>
                  <th className="py-2 pr-3 font-medium">官网展示</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {rows.map((r) => {
                  const meta = REVIEW_STATUSES.find((s) => s.value === r.status);
                  return (
                    <tr key={r.id} className="hover:bg-stone-50">
                      <td className="py-2.5 pr-3">
                        <Link href={`/ops/clients/${r.client_id}#reviews`} className="font-medium text-stone-900 hover:text-[#8C3B2E]">
                          {r.client_name || '客户'}
                        </Link>
                      </td>
                      <td className="py-2.5 pr-3">
                        <Badge tone={meta?.tone}>{meta?.label || r.status}</Badge>
                      </td>
                      <td className="py-2.5 pr-3 text-xs text-stone-600">{r.trip_end_date || '—'}</td>
                      <td className="py-2.5 pr-3 text-xs text-stone-600">{r.invited_at || '—'}</td>
                      <td className="py-2.5 pr-3 text-xs text-stone-600">
                        {r.reminded_at ? `已发 ${r.reminded_at}` : r.reminder_due_at ? `待发 ${r.reminder_due_at}` : '—'}
                      </td>
                      <td className="py-2.5 pr-3 text-xs text-stone-600">
                        {r.received_at ? `${r.platform || ''} ${r.rating ? r.rating + '/5' : ''}` : '—'}
                      </td>
                      <td className="py-2.5 pr-3 text-xs text-stone-600">{REPLY_STATUSES.find((x) => x.value === r.reply_status)?.label || '—'}</td>
                      <td className="py-2.5 pr-3 text-xs text-stone-600">
                        {r.website_display_allowed ? `允许 · ${WEBSITE_SYNC_STATUSES.find((x) => x.value === r.website_sync_status)?.label || r.website_sync_status}` : '不允许'}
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
