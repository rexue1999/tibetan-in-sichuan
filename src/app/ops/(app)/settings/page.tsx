import Link from 'next/link';
import { redirect } from 'next/navigation';
import { requireUser } from '@/lib/ops/auth';
import { all } from '@/lib/ops/db';
import { getSettings, getUserMap } from '@/lib/ops/data';
import { can } from '@/lib/ops/constants';
import { updateSettingsAction } from '../../_actions/admin';
import { Card, Notice, PageHeader, btnPrimary, btnSecondary, inputCls, labelCls } from '../../_components/ui';
import { fmtDateTime } from '@/lib/ops/time';

export const metadata = { title: '设置、导出与审计 · 运营工作台' };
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
    { key: 'ref_rate_suv', label: '参考价 — 5 座 SUV（每天）', hint: '仅作报价表单建议，员工必须核对并可人工修改。' },
    { key: 'ref_rate_van', label: '参考价 — 7 座商务车（每天）' },
    { key: 'ref_currency', label: '默认币种' },
    { key: 'ref_allowance', label: '每日里程/时长说明（英文报价文本）' },
    { key: 'ref_included', label: '包含项目说明（英文报价文本）' },
    { key: 'company_name', label: '公司名称' },
    { key: 'company_whatsapp', label: 'WhatsApp' },
    { key: 'company_email', label: '邮箱' },
    { key: 'company_website', label: '官网' },
  ];

  return (
    <>
      <PageHeader title="设置、导出与审计" subtitle="仅限负责人 · 参考价配置、数据备份与操作日志" />
      {searchParams.saved ? <Notice tone="green">设置已保存。</Notice> : null}

      <div className="grid gap-5 xl:grid-cols-2">
        <Card title="参考价与公司信息">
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
                保存设置
              </button>
            </div>
          </form>
          <p className="mt-3 text-xs text-stone-400">修改这里不会改动公开网站。公开价格与政策保持不变，除非另行批准代码变更。</p>
        </Card>

        <div className="space-y-5">
          <Card title="备份与导出">
            <p className="text-sm text-stone-600">
              下载完整 JSON 备份或单表 CSV。导出文件含客户个人资料，请妥善保管并在不再需要时删除。
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <a href="/ops/api/export?type=json" className={btnPrimary}>
                下载完整 JSON 备份
              </a>
              {CSV_ENTITIES.map((e) => (
                <a key={e} href={`/ops/api/export?type=csv&entity=${e}`} className={btnSecondary}>
                  {e}.csv
                </a>
              ))}
            </div>
            <p className="mt-3 text-xs text-stone-500">
              本地 SQLite 文件：<code className="rounded bg-stone-100 px-1">data/ops.db</code>。服务器本地快速备份：<code className="rounded bg-stone-100 px-1">npm run ops:backup</code>（复制到 <code className="rounded bg-stone-100 px-1">data/backups/</code>）。托管 libSQL 请使用上方 JSON 备份。
            </p>
          </Card>

          <Card title="安全说明">
            <ul className="list-disc space-y-1 pl-5 text-sm text-stone-600">
              <li>所有 /ops 页面均需服务端会话；员工仅能看到分配给自己的客户。</li>
              <li>密码以 scrypt 哈希保存；会话令牌仅存哈希且 7 天后过期。</li>
              <li>/ops 已从 robots 与 sitemap 排除，并发送 <code>X-Robots-Tag: noindex</code>。</li>
              <li>客户数据绝不写入公开页面、JSON-LD 或 localStorage。</li>
              <li>绝不自动给客户发消息——模板需人工复制检查后发送。</li>
              <li>订单付款状态只能人工修改。</li>
            </ul>
          </Card>
        </div>
      </div>

      <Card className="mt-5" title="操作日志（最新 100 条）">
        {audit.length === 0 ? (
          <p className="text-sm text-stone-500">暂无记录。</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-xs">
              <thead>
                <tr className="border-b border-stone-200 text-[11px] uppercase tracking-wide text-stone-500">
                  <th className="py-2 pr-3 font-medium">时间（Asia/Shanghai）</th>
                  <th className="py-2 pr-3 font-medium">操作人</th>
                  <th className="py-2 pr-3 font-medium">动作</th>
                  <th className="py-2 pr-3 font-medium">对象</th>
                  <th className="py-2 pr-3 font-medium">详情</th>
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
          操作日志记录登录、客户与状态变更、报价/订单/评价操作、员工变更、设置修改与数据导出。
        </p>
      </Card>
      <p className="mt-4 text-xs text-stone-400">
        <Link href="/ops/help" className="underline">打开操作手册 / SOP →</Link>
      </p>
    </>
  );
}
