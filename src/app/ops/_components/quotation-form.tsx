'use client';

import { useState } from 'react';
import { createQuotationAction } from '../_actions/quotations';
import { VEHICLE_OPTIONS } from '@/lib/ops/constants';
import { Field, btnPrimary, inputCls } from './ui';

export function QuotationForm({
  clientId,
  settings,
  defaults,
}: {
  clientId: string;
  settings: Record<string, string>;
  defaults: { destination?: string | null; party_size?: number | null; travel_dates?: string | null };
}) {
  const [vehicle, setVehicle] = useState('5-seat SUV');
  const [days, setDays] = useState<string>('1');
  const [rate, setRate] = useState<string>(settings.ref_rate_suv || '1200');
  const [currency, setCurrency] = useState(settings.ref_currency || 'CNY');
  const [total, setTotal] = useState<string>(settings.ref_rate_suv || '1200');

  const recalc = (d: string, r: string) => {
    const n = Number(d) * Number(r);
    if (Number.isFinite(n)) setTotal(String(Math.round(n * 100) / 100));
  };

  const defaultInclusions = `Private vehicle for your group only; English-speaking driver confirmed for your booking; ${settings.ref_included || 'fuel, tolls and bridge fees'}; ${settings.ref_allowance || 'up to 300 km or 9 hours per day, whichever comes first'}; hotel pickup and drop-off in downtown Chengdu as confirmed in your quote.`;
  const defaultExclusions = `Hotels, meals, entrance tickets, a professional guide, driver meals and accommodation, and airport or railway station transfers — unless the written quotation says otherwise. Insurance, cancellation and amendment terms are confirmed in the written quotation.`;

  return (
    <form action={createQuotationAction} className="space-y-4 rounded-lg border border-stone-200 bg-stone-50 p-4">
      <input type="hidden" name="client_id" value={clientId} />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Field label="Product">
          <input name="product" className={inputCls} placeholder="e.g. Private Charter / 5-Day Private Tour" />
        </Field>
        <Field label="Destination">
          <input name="destination" defaultValue={defaults.destination || ''} className={inputCls} />
        </Field>
        <Field label="Travel date">
          <input name="travel_date" type="date" className={inputCls} />
        </Field>
        <Field label="Party size">
          <input name="party_size" type="number" min={1} defaultValue={defaults.party_size ?? ''} className={inputCls} />
        </Field>
        <Field label="Vehicle type" hint="Reference rates are suggestions only — edit any number.">
          <select
            name="vehicle_type"
            value={vehicle}
            onChange={(e) => {
              const v = e.target.value;
              setVehicle(v);
              const opt = VEHICLE_OPTIONS.find((o) => o.value === v);
              const ref = opt?.refKey ? settings[opt.refKey] : '';
              if (ref) {
                setRate(ref);
                recalc(days, ref);
              }
            }}
            className={inputCls}
          >
            {VEHICLE_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Days">
          <input
            name="days"
            type="number"
            min={0.5}
            step={0.5}
            value={days}
            onChange={(e) => {
              setDays(e.target.value);
              recalc(e.target.value, rate);
            }}
            className={inputCls}
          />
        </Field>
        <Field label="Daily rate">
          <input
            name="daily_rate"
            type="number"
            min={0}
            step="0.01"
            value={rate}
            onChange={(e) => {
              setRate(e.target.value);
              recalc(days, e.target.value);
            }}
            className={inputCls}
          />
        </Field>
        <Field label="Currency">
          <select name="currency" value={currency} onChange={(e) => setCurrency(e.target.value)} className={inputCls}>
            <option value="CNY">CNY ¥</option>
            <option value="USD">USD $</option>
            <option value="EUR">EUR €</option>
          </select>
        </Field>
        <div className="sm:col-span-2">
          <Field label="Extra items (description)">
            <input name="extras" className={inputCls} placeholder="e.g. Guide day, extra transfer, child seat…" />
          </Field>
        </div>
        <Field label="Total (editable)" hint={`Reference: SUV ¥${settings.ref_rate_suv}/day, van ¥${settings.ref_rate_van}/day.`}>
          <input name="total" type="number" step="0.01" value={total} onChange={(e) => setTotal(e.target.value)} className={inputCls} />
        </Field>
        <Field label="Quotation valid until">
          <input name="valid_until" type="date" className={inputCls} />
        </Field>
        <div className="sm:col-span-2 lg:col-span-4">
          <Field label="Included items (shown in the written quote)">
            <textarea name="inclusions" rows={2} defaultValue={defaultInclusions} className={inputCls} />
          </Field>
        </div>
        <div className="sm:col-span-2 lg:col-span-4">
          <Field label="Not included">
            <textarea name="exclusions" rows={2} defaultValue={defaultExclusions} className={inputCls} />
          </Field>
        </div>
        <div className="sm:col-span-2 lg:col-span-4">
          <Field label="Internal notes">
            <input name="notes" className={inputCls} />
          </Field>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button type="submit" className={btnPrimary}>
          Save draft quotation
        </button>
        <span className="text-xs text-stone-500">Saved as Draft. Review it, then mark as Sent from the quotation list.</span>
      </div>
    </form>
  );
}
