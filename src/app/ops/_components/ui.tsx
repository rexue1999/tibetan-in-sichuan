'use client';

import type { ReactNode } from 'react';

export type Tone = 'blue' | 'amber' | 'teal' | 'indigo' | 'green' | 'red' | 'gray';

const TONES: Record<Tone, string> = {
  blue: 'bg-blue-50 text-blue-700 ring-blue-200',
  amber: 'bg-amber-50 text-amber-800 ring-amber-200',
  teal: 'bg-teal-50 text-teal-700 ring-teal-200',
  indigo: 'bg-indigo-50 text-indigo-700 ring-indigo-200',
  green: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  red: 'bg-red-50 text-red-700 ring-red-200',
  gray: 'bg-stone-100 text-stone-600 ring-stone-200',
};

export function Badge({ tone = 'gray', children }: { tone?: string; children: ReactNode }) {
  const cls = TONES[(tone as Tone) in TONES ? (tone as Tone) : 'gray'];
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset whitespace-nowrap ${cls}`}>
      {children}
    </span>
  );
}

export function Card({
  title,
  actions,
  children,
  className = '',
}: {
  title?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`rounded-xl border border-stone-200 bg-white shadow-sm ${className}`}>
      {(title || actions) && (
        <header className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 px-4 py-3">
          {title ? <h2 className="text-sm font-semibold tracking-wide text-stone-800">{title}</h2> : <span />}
          {actions}
        </header>
      )}
      <div className="p-4">{children}</div>
    </section>
  );
}

export function PageHeader({ title, subtitle, actions }: { title: string; subtitle?: ReactNode; actions?: ReactNode }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-stone-900 sm:text-2xl">{title}</h1>
        {subtitle ? <p className="mt-1 text-sm text-stone-500">{subtitle}</p> : null}
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
    </div>
  );
}

export function Empty({ children }: { children: ReactNode }) {
  return <p className="rounded-lg border border-dashed border-stone-200 bg-stone-50 px-3 py-4 text-sm text-stone-500">{children}</p>;
}

export function Notice({ tone = 'blue', children }: { tone?: 'blue' | 'green' | 'red' | 'amber'; children: ReactNode }) {
  const map = {
    blue: 'border-blue-200 bg-blue-50 text-blue-900',
    green: 'border-emerald-200 bg-emerald-50 text-emerald-900',
    red: 'border-red-200 bg-red-50 text-red-900',
    amber: 'border-amber-200 bg-amber-50 text-amber-900',
  };
  return <div className={`mb-4 rounded-lg border px-3 py-2 text-sm ${map[tone]}`}>{children}</div>;
}

export const inputCls =
  'w-full rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#8C3B2E] focus:outline-none focus:ring-1 focus:ring-[#8C3B2E]';
export const labelCls = 'mb-1 block text-xs font-medium text-stone-600';
export const btnPrimary =
  'inline-flex items-center justify-center gap-1 rounded-lg bg-[#8C3B2E] px-3 py-1.5 text-sm font-medium text-white hover:bg-[#73301f] disabled:opacity-50';
export const btnSecondary =
  'inline-flex items-center justify-center gap-1 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-sm font-medium text-stone-700 hover:bg-stone-50';
export const btnDanger =
  'inline-flex items-center justify-center gap-1 rounded-lg border border-red-200 bg-white px-3 py-1.5 text-sm font-medium text-red-700 hover:bg-red-50';
export const btnSmall =
  'inline-flex items-center justify-center gap-1 rounded-md border border-stone-300 bg-white px-2 py-1 text-xs font-medium text-stone-700 hover:bg-stone-50';

export function Field({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) {
  return (
    <label className="block">
      <span className={labelCls}>{label}</span>
      {children}
      {hint ? <span className="mt-1 block text-[11px] text-stone-400">{hint}</span> : null}
    </label>
  );
}
