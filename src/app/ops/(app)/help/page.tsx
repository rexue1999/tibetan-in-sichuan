import Link from 'next/link';
import { requireUser } from '@/lib/ops/auth';
import { SOP_SECTIONS } from '@/lib/ops/sop';
import { Card, PageHeader, btnPrimary, btnSecondary } from '../../_components/ui';

export const metadata = { title: 'Help / SOP' };
export const dynamic = 'force-dynamic';

function List({ title, items, tone }: { title: string; items: string[]; tone: string }) {
  return (
    <div>
      <h3 className={`mb-1 text-xs font-semibold uppercase tracking-wide ${tone}`}>{title}</h3>
      <ul className="list-disc space-y-1 pl-5 text-sm text-stone-700">
        {items.map((x, i) => (
          <li key={i}>{x}</li>
        ))}
      </ul>
    </div>
  );
}

export default async function HelpPage({ searchParams }: { searchParams: { lang?: string } }) {
  await requireUser();
  const zh = searchParams.lang === 'zh';

  return (
    <>
      <PageHeader
        title="Help / SOP"
        subtitle="Standard operating manual for daily work · 运营操作手册（12 项）"
        actions={
          <div className="flex gap-1.5">
            <Link href="/ops/help" className={!zh ? btnPrimary : btnSecondary}>
              English first
            </Link>
            <Link href="/ops/help?lang=zh" className={zh ? btnPrimary : btnSecondary}>
              中文优先
            </Link>
          </div>
        }
      />

      <div className="mb-5 rounded-xl border border-stone-200 bg-white p-4 text-sm text-stone-600 shadow-sm">
        <strong className="text-stone-900">Golden rules:</strong> reply fast · one owner per client · never guess prices or availability — quote in writing and let the client confirm · payment status is manual only · nothing is sent automatically · review invitations follow the SOP strictly (day 7, one reminder, stop on decline) · no invented reviews, no rewards, no aggregateRating · staff escalate complaints, discounts and safety issues to the Owner/Manager.
      </div>

      <nav className="mb-5 flex flex-wrap gap-1.5">
        {SOP_SECTIONS.map((s) => (
          <a key={s.id} href={`#${s.id}`} className={btnSecondary + ' !px-2.5 !py-1 !text-xs'}>
            {zh ? s.titleZh : s.title}
          </a>
        ))}
      </nav>

      <div className="space-y-4">
        {SOP_SECTIONS.map((s) => (
          <Card key={s.id} className="scroll-mt-4">
            <div id={s.id} className="scroll-mt-4">
              <h2 className="text-base font-semibold text-stone-900">
                {zh ? s.titleZh : s.title}
                <span className="ml-2 text-xs font-normal text-stone-400">{zh ? s.title : s.titleZh}</span>
              </h2>
              <p className="mt-1 text-sm text-stone-600">
                <span className="font-medium text-stone-800">{zh ? '目的：' : 'Purpose: '}</span>
                {s.purpose}
              </p>
              <div className="mt-3 grid gap-4 lg:grid-cols-2">
                <List title={zh ? '必须检查的事项' : 'Must-check items'} items={s.checklist} tone="text-stone-500" />
                <List title={zh ? '推荐话术' : 'Suggested wording'} items={s.scripts} tone="text-blue-700" />
                <List title={zh ? '完成标准' : 'Done when'} items={s.done} tone="text-emerald-700" />
                <List title={zh ? '需要上报负责人的情况' : 'Escalate to Owner / Manager'} items={s.escalate} tone="text-red-700" />
              </div>
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}
