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
  client_name: '客户姓名',
  destination: '目的地',
  travel_dates: '出行日期',
  party_size: '人数',
  total_price: '总价',
  currency: '币种',
  valid_until: '报价有效期',
  vehicle: '车辆',
  guide_name: '导游姓名',
  driver_name: '司机姓名',
  driver_phone: '司机电话',
  meeting_point: '集合 / 接人地点',
  missing_info: '待补充信息',
  review_link: '评价链接',
  staff_name: '你的姓名',
  amount_paid: '已收金额',
  amount_due: '待收金额',
  condition: '天气 / 路况',
  original_plan: '原计划',
  new_plan: '新计划',
  follow_up_date: '跟进日期',
  finding: '投诉核实结果',
  resolution: '解决方案',
  resolution_timeline: '解决时限',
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
            <span className={labelCls}>搜索模板</span>
            <input value={q} onChange={(e) => setQ(e.target.value)} className={inputCls} placeholder="例如：报价、评价、接送机" />
          </label>
          <label>
            <span className={labelCls}>分类</span>
            <select value={category} onChange={(e) => setCategory(e.target.value)} className={inputCls}>
              <option value="all">全部分类</option>
              {TEMPLATE_CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span className={labelCls}>语言</span>
            <select value={lang} onChange={(e) => setLang(e.target.value)} className={inputCls}>
              <option value="all">全部语言</option>
              {TEMPLATE_LANGUAGES.map((l) => (
                <option key={l.value} value={l.value}>
                  {l.label}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span className={labelCls}>从客户档案自动带入（可选）</span>
            <select value={clientId} onChange={(e) => selectClient(e.target.value)} className={inputCls}>
              <option value="">— 选择客户 —</option>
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
            变量（{allVars.length} 个）— 能自动带入的已填好，其余请手动补充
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
            留空的变量会保留 <code>{'{{variable}}'}</code> 原样提示，发送前请补齐。系统绝不自动发送——请复制后自行检查，再从邮件 / WhatsApp 发送。
          </p>
        </details>

        {canManage ? (
          <details className="mt-3">
            <summary className="cursor-pointer text-sm font-medium text-[#8C3B2E]">+ 新建模板</summary>
            <form action={saveTemplateAction} className="mt-3 grid gap-3 rounded-lg bg-stone-50 p-3 sm:grid-cols-3">
              <label>
                <span className={labelCls}>分类</span>
                <select name="category" className={inputCls} defaultValue="A">
                  {TEMPLATE_CATEGORIES.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                <span className={labelCls}>语言</span>
                <select name="language" className={inputCls} defaultValue="en">
                  <option value="en">英文</option>
                  <option value="zh">中文</option>
                  <option value="es">西班牙语</option>
                  <option value="th">泰语</option>
                </select>
              </label>
              <label>
                <span className={labelCls}>名称 *</span>
                <input name="name" required className={inputCls} />
              </label>
              <label className="sm:col-span-3">
                <span className={labelCls}>主题</span>
                <input name="subject" className={inputCls} />
              </label>
              <label className="sm:col-span-3">
                <span className={labelCls}>正文 *（可使用 {'{{client_name}}'} 等变量）</span>
                <textarea name="body" rows={4} required className={inputCls} />
              </label>
              <div className="sm:col-span-3">
                <button type="submit" className={btnPrimary}>
                  保存模板
                </button>
              </div>
            </form>
          </details>
        ) : null}
      </section>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500">
        <span>
          显示 <strong>{filtered.length}</strong> / {templates.length} 条模板
        </span>
        <span>复制 → 检查 → 手动发送，绝不自动发送。</span>
      </div>

      {filtered.length === 0 ? (
        <p className="rounded-lg border border-dashed border-stone-300 bg-white px-4 py-6 text-center text-sm text-stone-500">没有匹配的模板。</p>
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
                      {copied === t.id ? '已复制 ✓' : '复制消息'}
                    </button>
                  </div>
                </header>
                {subject ? <p className="mb-1.5 text-xs font-medium text-stone-600">主题：{subject}</p> : null}
                <pre className="max-h-72 flex-1 overflow-auto whitespace-pre-wrap rounded-lg bg-stone-50 p-3 font-sans text-[13px] leading-relaxed text-stone-800">{body}</pre>
                <p className="mt-2 text-[11px] text-stone-400">
                  变量：{usedVars(t).map((v) => VAR_LABELS[v] || v).join('、')}
                </p>
                {canManage ? (
                  <details className="mt-2">
                    <summary className="cursor-pointer text-xs text-stone-500 hover:text-stone-800">编辑模板</summary>
                    <form action={saveTemplateAction} className="mt-2 grid gap-2 rounded-lg bg-stone-50 p-3 sm:grid-cols-3">
                      <input type="hidden" name="id" value={t.id} />
                      <label>
                        <span className={labelCls}>分类</span>
                        <select name="category" className={inputCls} defaultValue={t.category}>
                          {TEMPLATE_CATEGORIES.map((c) => (
                            <option key={c.value} value={c.value}>
                              {c.label}
                            </option>
                          ))}
                        </select>
                      </label>
                      <label>
                        <span className={labelCls}>语言</span>
                        <select name="language" className={inputCls} defaultValue={t.language}>
                          <option value="en">英文</option>
                          <option value="zh">中文</option>
                          <option value="es">西班牙语</option>
                          <option value="th">泰语</option>
                        </select>
                      </label>
                      <label>
                        <span className={labelCls}>名称</span>
                        <input name="name" defaultValue={t.name} className={inputCls} />
                      </label>
                      <label className="sm:col-span-3">
                        <span className={labelCls}>主题</span>
                        <input name="subject" defaultValue={t.subject || ''} className={inputCls} />
                      </label>
                      <label className="sm:col-span-3">
                        <span className={labelCls}>正文</span>
                        <textarea name="body" rows={6} defaultValue={t.body} className={inputCls} />
                      </label>
                      <div className="sm:col-span-3">
                        <button type="submit" className={btnSmall}>
                          保存修改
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
