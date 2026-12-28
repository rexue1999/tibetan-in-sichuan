import { requireUser } from '@/lib/ops/auth';
import { listClients, getSettings } from '@/lib/ops/data';
import { all } from '@/lib/ops/db';
import { can } from '@/lib/ops/constants';
import { TemplateBrowser, type BrowserTemplate } from '../../_components/template-browser';
import { Notice, PageHeader } from '../../_components/ui';

export const metadata = { title: 'Message templates' };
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
        title="Message templates"
        subtitle="Searchable, copy-ready messages in English and Chinese (es/th ready for later) · 消息模板中心 — manual copy only"
      />
      {searchParams.saved ? <Notice tone="green">Template saved.</Notice> : null}
      {searchParams.error === 'fields' ? <Notice tone="red">Name and body are required.</Notice> : null}
      {searchParams.error === 'duplicate' ? <Notice tone="red">A template with this category, name and language already exists.</Notice> : null}
      <TemplateBrowser
        templates={rows}
        clients={clients.map((c) => ({ id: c.id, name: c.name, destinations: c.destinations, travel_dates: c.travel_dates, party_size: c.party_size }))}
        defaults={{ staffName: user.name, currency: settings.ref_currency || 'CNY' }}
        canManage={can(user.role, 'templates.manage')}
      />
    </>
  );
}
