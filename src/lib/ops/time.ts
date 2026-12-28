/**
 * Time helpers for the ops desk. All business-day logic uses Asia/Shanghai.
 */
import { TZ } from './constants';

const dateFmt = new Intl.DateTimeFormat('en-CA', {
  timeZone: TZ,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

const dateTimeFmt = new Intl.DateTimeFormat('en-GB', {
  timeZone: TZ,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
});

/** YYYY-MM-DD in Asia/Shanghai for an instant (defaults to now). */
export function shanghaiDate(d: Date | string = new Date()): string {
  const date = typeof d === 'string' ? new Date(d) : d;
  if (Number.isNaN(date.getTime())) return '';
  return dateFmt.format(date);
}

/** YYYY-MM-DD for today in Asia/Shanghai. */
export function todaySH(): string {
  return shanghaiDate(new Date());
}

/** Add (or subtract) days to a YYYY-MM-DD date string. */
export function addDays(dateStr: string, n: number): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, (m || 1) - 1, d || 1));
  dt.setUTCDate(dt.getUTCDate() + n);
  return dt.toISOString().slice(0, 10);
}

/** Difference in whole days between two YYYY-MM-DD strings (b - a). */
export function daysBetween(a: string, b: string): number {
  const [ay, am, ad] = a.split('-').map(Number);
  const [by, bm, bd] = b.split('-').map(Number);
  const ta = Date.UTC(ay, (am || 1) - 1, ad || 1);
  const tb = Date.UTC(by, (bm || 1) - 1, bd || 1);
  return Math.round((tb - ta) / 86400000);
}

/** ISO instant for 18:00 Asia/Shanghai on a YYYY-MM-DD date (used as "due that day"). */
export function dueFromDate(dateStr: string): string {
  if (!dateStr) return new Date().toISOString();
  return new Date(`${dateStr}T10:00:00.000Z`).toISOString();
}

/** YYYY-MM-DD (Asia/Shanghai) of an ISO instant or date string. */
export function dateOf(value: string | null | undefined): string {
  if (!value) return '';
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  return shanghaiDate(value);
}

/** Display: 2026-12-28 18:30 (Asia/Shanghai). */
export function fmtDateTime(value: string | null | undefined): string {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return dateTimeFmt.format(d).replace(',', '');
}

/** Display: 2026-12-28. */
export function fmtDate(value: string | null | undefined): string {
  if (!value) return '—';
  return dateOf(value) || value;
}

/** Value for <input type="datetime-local"> in Asia/Shanghai, from ISO. */
export function toLocalInput(value: string | null | undefined): string {
  if (!value) return '';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '';
  const parts = dateTimeFmt.format(d).replace(',', '').split(/[ /]/);
  if (parts.length < 2) return '';
  return `${parts[0]}T${parts[1]}`;
}

/** Parse a datetime-local string (interpreted as Asia/Shanghai) into ISO. */
export function fromLocalInput(value: string | null | undefined): string | null {
  if (!value) return null;
  const m = value.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
  if (!m) return null;
  return new Date(`${m[1]}-${m[2]}-${m[3]}T${m[4]}:${m[5]}:00+08:00`).toISOString();
}

/** Parse a date input (YYYY-MM-DD) into ISO (18:00 Shanghai). */
export function fromDateInput(value: string | null | undefined): string | null {
  if (!value) return null;
  const m = value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return null;
  return dueFromDate(value);
}
