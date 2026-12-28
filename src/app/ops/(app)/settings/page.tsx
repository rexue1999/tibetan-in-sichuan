import Link from 'next/link';
import { redirect } from 'next/navigation';
import { requireUser } from '@/lib/ops/auth';
import { all } from '@/lib/ops/db';
import { getSettings, getUserMap } from '@/lib/ops/data';
import { can } from '@/lib/ops/constants';
import { updateSettingsAction } from '../../_actions/admin';
import { Card, Notice, PageHeader, btnPrimary, btnSecondary, inputCls, labelCls } from '../../_components/ui';
import { fmtDateTime } from '@/lib/ops/time';

export const metadata = { title: 'Settings & export' };
export const dynamic = 'force-dynamic';

const CSV_ENTITIES = ['clients', 'interactions', 'status_history', 'quotations', 'orders', 'tasks', 'reviews', 'templates', 'audit_log'];

export default async function SettingsPage({ searchParams }: { searchParams: { saved?: string } }) {
  const user = await requireUser();
  if (!can(user.role, 'settings.manage')) redirect('/ops');
  const [settings, users, audit] = await Promise.all([
    getSettings(),
    getUserMap(),
    all<{ id: string; user_id: string | null; action: string; entity_type: string | null; entity_id: string | null; detail: string | null; created_at: string }>(
      `SELECT * FROM ops_audit_log ORDER BY created_at DESC LIMIT 100`,
    ),
  ]);

  const fields: { key: string; label: string; hint?: string }[] = [
    { key: 'ref_rate_suv', label: 'Reference rate — 5-seat SUV (per day)', hint: 'Suggestion only in the quotation form; staff must confirm and can edit.' },
    { key: 'ref_rate_van', label: 'Reference rate — 7-seat van (per day)' },
    { key: 'ref_currency', label: 'Default currency' },
    { key: 'ref_allowance', label: 'Daily allowance text' },
    { key: 'ref_included', label: 'Included items text' },
    { key: 'company_name', label: 'Company name' },
    { key: 'company_whatsapp', label: 'WhatsApp' },
    { key: 'company_email', label: 'Email' },
    { key: 'company_website', label: 'Website' },
  ];

  return (
    <>
      <PageHeader title="Settings, export & audit" subtitle="Owner only · 价格参考配置、数据备份与操作日志" />
      {searchParams.saved ? <Notice tone="green">Settings saved.</Notice> : null}

      <div className="grid gap-5 xl:grid-cols-2">
        <Card title="Reference prices & company details">
          <form action={updateSettingsAction} className="grid gap-3 sm:grid-cols-2">
            {fields.map((f) => (
              <label key={f.key} className={f.key === 'ref_allowance' || f.key === 'ref_included' ? 'sm:col-span-2' : ''}>
                <span className={labelCls}>{f.label}</span>
                <input name={f.key} defaultValue={settings[f.key] || ''} className={inputCls} />
                {f.hint ? <span className="mt-1 block text-[11px] text-stone-400">{f.hint}</span> : null}
              </label>
            ))}
            <div className="sm:col-span-2">
              <button type="submit" className={btnPrimary}>
                Save settings
              </button>
            </div>
          </form>
          <p className="mt-3 text-xs text-stone-400">Changing these values never edits the public website. Public prices and policies stay exactly as they are until a code change is approved separately.</p>
        </Card>

        <div className="space-y-5">
          <Card title="Backup & export">
            <p className="text-sm text-stone-600">
              Download a full backup or a single table as CSV. Exports contain client personal data — store them securely and delete when no longer needed.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <a href="/ops/api/export?type=json" className={btnPrimary}>
                Download full JSON backup
              </a>
              {CSV_ENTITIES.map((e) => (
                <a key={e} href={`/ops/api/export?type=csv&entity=${e}`} className={btnSecondary}>
                  {e}.csv
                </a>
              ))}
            </div>
            <p className="mt-3 text-xs text-stone-500">
              Local SQLite file: <code className="rounded bg-stone-100 px-1">data/ops.db</code>. Quick file backup on the server:{' '}
              <code className="rounded bg-stone-100 px-1">npm run ops:backup</code> (copies to <code className="rounded bg-stone-100 px-1">data/backups/</code>). Hosted libSQL: use the JSON backup above.
            </p>
          </Card>

          <Card title="Security notes">
            <ul className="list-disc space-y-1 pl-5 text-sm text-stone-600">
              <li>All /ops pages require a server-side session; staff only see clients assigned to them.</li>
              <li>Passwords are stored as scrypt hashes; session tokens are stored hashed and expire after 7 days.</li>
              <li>/ops is excluded from robots and sitemap and sends <code>X-Robots-Tag: noindex</code>.</li>
              <li>Client data is never written to public pages, JSON-LD or localStorage.</li>
              <li>Nothing is sent to clients automatically — templates are copied manually.</li>
              <li>Order payment status is changed manually only.</li>
            </ul>
          </Card>
        </div>
      </div>

      <Card className="mt-5" title="Audit log (latest 100)">
        {audit.length === 0 ? (
          <p className="text-sm text-stone-500">No entries yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-xs">
              <thead>
                <tr className="border-b border-stone-200 text-[11px] uppercase tracking-wide text-stone-500">
                  <th className="py-2 pr-3 font-medium">Time (Asia/Shanghai)</th>
                  <th className="py-2 pr-3 font-medium">User</th>
                  <th className="py-2 pr-3 font-medium">Action</th>
                  <th className="py-2 pr-3 font-medium">Entity</th>
                  <th className="py-2 pr-3 font-medium">Detail</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {audit.map((a) => (
                  <tr key={a.id}>
                    <td className="py-1.5 pr-3 whitespace-nowrap text-stone-500">{fmtDateTime(a.created_at)}</td>
                    <td className="py-1.5 pr-3">{a.user_id ? users.get(a.user_id)?.name || a.user_id : 'system'}</td>
                    <td className="py-1.5 pr-3 font-mono text-[11px]">{a.action}</td>
                    <td className="py-1.5 pr-3 text-stone-500">{a.entity_type || '—'}{a.entity_id ? ` ${a.entity_id.slice(0, 8)}` : ''}</td>
                    <td className="py-1.5 pr-3 text-stone-600">{a.detail || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <p className="mt-2 text-xs text-stone-400">
          Audit log records logins, client/status changes, quotation/order/review actions, team changes, settings and exports.
        </p>
      </Card>
      <p className="mt-4 text-xs text-stone-400">
        <Link href="/ops/help" className="underline">Open Help / SOP →</Link>
      </p>
    </>
  );
}
