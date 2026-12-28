'use client';

import { useMemo, useState } from 'react';
import { saveTemplateAction } from '../_actions/admin';
import { TEMPLATE_CATEGORIES, TEMPLATE_LANGUAGES } from '@/lib/ops/constants';
import { Badge, btnPrimary, btnSecondary, btnSmall, inputCls, labelCls } from './ui';

export type BrowserTemplate = {
  id: string;
  category: string;
  name: string;
  language: string;
  subject: string | null;
  body: string;
};

export type BrowserClient = {
  id: string;
  name: string;
  destinations: string | null;
  travel_dates: string | null;
  party_size: number | null;
};

const VAR_LABELS: Record<string, string> = {
  client_name: 'Client name',
  destination: 'Destination',
  travel_dates: 'Travel dates',
  party_size: 'Party size',
  total_price: 'Total price',
  currency: 'Currency',
  valid_until: 'Quotation valid until',
  vehicle: 'Vehicle',
  guide_name: 'Guide name',
  driver_name: 'Driver name',
  driver_phone: 'Driver phone',
  meeting_point: 'Meeting / pickup point',
  missing_info: 'Missing information',
  review_link: 'Review link',
  staff_name: 'Your name',
  amount_paid: 'Amount paid',
  amount_due: 'Amount due',
  condition: 'Weather / road condition',
  original_plan: 'Original plan',
  new_plan: 'New plan',
  follow_up_date: 'Follow-up date',
  finding: 'Finding (complaint)',
  resolution: 'Resolution',
  resolution_timeline: 'Resolution timeline',
};

function extractVars(text: string): string[] {
  const out = new Set<string>();
  const re = /\{\{\s*([a-z_]+)\s*\}\}/g;
  let m;
  while ((m = re.exec(text))) out.add(m[1]);
  return Array.from(out);
}

function fill(text: string, vars: Record<string, string>): string {
  return text.replace(/\{\{\s*([a-z_]+)\s*\}\}/g, (whole, key: string) => {
    const v = vars[key];
    return v && v.trim() ? v : whole;
  });
}

export function TemplateBrowser({
  templates,
  clients,
  defaults,
  canManage,
}: {
  templates: BrowserTemplate[];
  clients: BrowserClient[];
  defaults: { staffName: string; currency: string };
  canManage: boolean;
}) {
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('all');
  const [lang, setLang] = useState('all');
  const [clientId, setClientId] = useState('');
  const [vars, setVars] = useState<Record<string, string>>({ staff_name: defaults.staffName, currency: defaults.currency });
  const [copied, setCopied] = useState<string | null>(null);

  const allVars = useMemo(() => {
    const set = new Set<string>();
    templates.forEach((t) => {
      extractVars(t.subject || '').forEach((v) => set.add(v));
      extractVars(t.body).forEach((v) => set.add(v));
    });
    return Array.from(set);
  }, [templates]);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return templates.filter((t) => {
      if (category !== 'all' && t.category !== category) return false;
      if (lang !== 'all' && t.language !== lang) return false;
      if (!needle) return true;
      return `${t.name} ${t.subject || ''} ${t.body}`.toLowerCase().includes(needle);
    });
  }, [templates, q, category, lang]);

  const selectClient = (id: string) => {
    setClientId(id);
    const c = clients.find((x) => x.id === id);
    if (!c) return;
    setVars((v) => ({
      ...v,
      client_name: c.name,
      destination: c.destinations || '',
      travel_dates: c.travel_dates || '',
      party_size: c.party_size ? String(c.party_size) : '',
    }));
  };

  const copy = async (t: BrowserTemplate) => {
    const text = `${fill(t.subject || '', vars)}\n\n${fill(t.body, vars)}`.trim();
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(t.id);
    setTimeout(() => setCopied((c) => (c === t.id ? null : c)), 1800);
  };

  const usedVars = (t: BrowserTemplate) => Array.from(new Set([...extractVars(t.subject || ''), ...extractVars(t.body)]));

  return (
    <div className="space-y-5">
      <section className="rounded-xl border border-stone-200 bg-white p-4 shadow-sm">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <label>
            <span className={labelCls}>Search templates</span>
            <input value={q} onChange={(e) => setQ(e.target.value)} className={inputCls} placeholder="e.g. quotation, review, airport" />
          </label>
          <label>
            <span className={labelCls}>Category</span>
            <select value={category} onChange={(e) => setCategory(e.target.value)} className={inputCls}>
              <option value="all">All categories</option>
              {TEMPLATE_CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label} · {c.labelZh}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span className={labelCls}>Language</span>
            <select value={lang} onChange={(e) => setLang(e.target.value)} className={inputCls}>
              <option value="all">All languages</option>
              {TEMPLATE_LANGUAGES.map((l) => (
                <option key={l.value} value={l.value}>
                  {l.label}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span className={labelCls}>Fill from client (optional)</span>
            <select value={clientId} onChange={(e) => selectClient(e.target.value)} className={inputCls}>
              <option value="">— Select a client —</option>
              {clients.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <details className="mt-3">
          <summary className="cursor-pointer text-xs font-medium text-stone-600">
            Variables ({allVars.length}) — filled automatically where possible, edit as needed
          </summary>
          <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {allVars.map((key) => (
              <label key={key} className="block">
                <span className={labelCls}>{VAR_LABELS[key] || key}</span>
                <input
                  value={vars[key] || ''}
                  onChange={(e) => setVars((v) => ({ ...v, [key]: e.target.value }))}
                  className={inputCls}
                  placeholder={`{{${key}}}`}
                />
              </label>
            ))}
          </div>
          <p className="mt-2 text-[11px] text-stone-400">
            Any variable left empty stays visible as <code>{'{{variable}}'}</code> so you fill it before sending. Nothing is sent automatically — copy, review, then send from your own email / WhatsApp.
          </p>
        </details>

        {canManage ? (
          <details className="mt-3">
            <summary className="cursor-pointer text-sm font-medium text-[#8C3B2E]">+ New template</summary>
            <form action={saveTemplateAction} className="mt-3 grid gap-3 rounded-lg bg-stone-50 p-3 sm:grid-cols-3">
              <label>
                <span className={labelCls}>Category</span>
                <select name="category" className={inputCls} defaultValue="A">
                  {TEMPLATE_CATEGORIES.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                <span className={labelCls}>Language</span>
                <select name="language" className={inputCls} defaultValue="en">
                  <option value="en">English</option>
                  <option value="zh">中文</option>
                  <option value="es">Español</option>
                  <option value="th">ไทย</option>
                </select>
              </label>
              <label>
                <span className={labelCls}>Name *</span>
                <input name="name" required className={inputCls} />
              </label>
              <label className="sm:col-span-3">
                <span className={labelCls}>Subject</span>
                <input name="subject" className={inputCls} />
              </label>
              <label className="sm:col-span-3">
                <span className={labelCls}>Body * (use {'{{client_name}}'} etc.)</span>
                <textarea name="body" rows={4} required className={inputCls} />
              </label>
              <div className="sm:col-span-3">
                <button type="submit" className={btnPrimary}>
                  Save template
                </button>
              </div>
            </form>
          </details>
        ) : null}
      </section>

      <div className="flex items-center justify-between text-xs text-stone-500">
        <span>
          Showing <strong>{filtered.length}</strong> of {templates.length} templates
        </span>
        <span>Copy → review → send manually. No automatic sending.</span>
      </div>

      {filtered.length === 0 ? (
        <p className="rounded-lg border border-dashed border-stone-300 bg-white px-4 py-6 text-center text-sm text-stone-500">No templates match your search.</p>
      ) : (
        <div className="grid gap-4 xl:grid-cols-2">
          {filtered.map((t) => {
            const subject = fill(t.subject || '', vars);
            const body = fill(t.body, vars);
            const cat = TEMPLATE_CATEGORIES.find((c) => c.value === t.category);
            return (
              <article key={t.id} className="flex flex-col rounded-xl border border-stone-200 bg-white p-4 shadow-sm">
                <header className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Badge tone="gray">{cat ? cat.label.split(' · ')[0] : t.category}</Badge>
                    <Badge tone={t.language === 'zh' ? 'amber' : 'blue'}>{t.language === 'zh' ? '中文' : t.language.toUpperCase()}</Badge>
                    <h3 className="text-sm font-semibold text-stone-900">{t.name}</h3>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button type="button" onClick={() => copy(t)} className={copied === t.id ? btnPrimary : btnSecondary}>
                      {copied === t.id ? 'Copied ✓' : 'Copy message'}
                    </button>
                  </div>
                </header>
                {subject ? <p className="mb-1.5 text-xs font-medium text-stone-600">Subject: {subject}</p> : null}
                <pre className="max-h-72 flex-1 overflow-auto whitespace-pre-wrap rounded-lg bg-stone-50 p-3 font-sans text-[13px] leading-relaxed text-stone-800">{body}</pre>
                <p className="mt-2 text-[11px] text-stone-400">
                  Variables: {usedVars(t).map((v) => VAR_LABELS[v] || v).join(', ')}
                </p>
                {canManage ? (
                  <details className="mt-2">
                    <summary className="cursor-pointer text-xs text-stone-500 hover:text-stone-800">Edit template</summary>
                    <form action={saveTemplateAction} className="mt-2 grid gap-2 rounded-lg bg-stone-50 p-3 sm:grid-cols-3">
                      <input type="hidden" name="id" value={t.id} />
                      <label>
                        <span className={labelCls}>Category</span>
                        <select name="category" className={inputCls} defaultValue={t.category}>
                          {TEMPLATE_CATEGORIES.map((c) => (
                            <option key={c.value} value={c.value}>
                              {c.label}
                            </option>
                          ))}
                        </select>
                      </label>
                      <label>
                        <span className={labelCls}>Language</span>
                        <select name="language" className={inputCls} defaultValue={t.language}>
                          <option value="en">English</option>
                          <option value="zh">中文</option>
                          <option value="es">Español</option>
                          <option value="th">ไทย</option>
                        </select>
                      </label>
                      <label>
                        <span className={labelCls}>Name</span>
                        <input name="name" defaultValue={t.name} className={inputCls} />
                      </label>
                      <label className="sm:col-span-3">
                        <span className={labelCls}>Subject</span>
                        <input name="subject" defaultValue={t.subject || ''} className={inputCls} />
                      </label>
                      <label className="sm:col-span-3">
                        <span className={labelCls}>Body</span>
                        <textarea name="body" rows={6} defaultValue={t.body} className={inputCls} />
                      </label>
                      <div className="sm:col-span-3">
                        <button type="submit" className={btnSmall}>
                          Save changes
                        </button>
                      </div>
                    </form>
                  </details>
                ) : null}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
