import { requireUser } from '@/lib/ops/auth';
import { listClients, getSettings } from '@/lib/ops/data';
import { all } from '@/lib/ops/db';
import { can } from '@/lib/ops/constants';
import { TemplateBrowser, type BrowserTemplate } from '../../_components/template-browser';
import { Notice, PageHeader } from '../../_components/ui';

export const metadata = { title: '消息模板 · 运营工作台' };
export const dynamic = 'force-dynamic';

export default async function TemplatesPage({ searchParams }: { searchParams: { error?: string; saved?: string } }) {
  const user = await requireUser();
  const [rows, clients, settings] = await Promise.all([
    all<BrowserTemplate>(`SELECT id, category, name, language, subject, body FROM ops_templates WHERE is_active = 1 ORDER BY category ASC, sort_order ASC, language DESC, name ASC`),
    listClients({ user }),
    getSettings(),
  ]);

  return (
    <>
      <PageHeader
        title="消息模板中心"
        subtitle="中英双语可搜索、可复制话术（西/泰语后续扩展）· 仅人工复制检查后发送"
      />
      {searchParams.saved ? <Notice tone="green">模板已保存。</Notice> : null}
      {searchParams.error === 'fields' ? <Notice tone="red">名称与正文为必填项。</Notice> : null}
      {searchParams.error === 'duplicate' ? <Notice tone="red">同分类、同名称、同语言的模板已存在。</Notice> : null}
      <TemplateBrowser
        templates={rows}
        clients={clients.map((c) => ({ id: c.id, name: c.name, destinations: c.destinations, travel_dates: c.travel_dates, party_size: c.party_size }))}
        defaults={{ staffName: user.name, currency: settings.ref_currency || 'CNY' }}
        canManage={can(user.role, 'templates.manage')}
      />
    </>
  );
}
