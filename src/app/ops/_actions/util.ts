export function s(fd: FormData, key: string): string {
  const v = fd.get(key);
  return typeof v === 'string' ? v.trim() : '';
}

export function sn(fd: FormData, key: string): string | null {
  const v = s(fd, key);
  return v === '' ? null : v;
}

export function nnum(fd: FormData, key: string): number | null {
  const v = s(fd, key);
  if (v === '') return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

export function safeReturn(fd: FormData, fallback: string): string {
  const r = s(fd, 'returnTo');
  if (r.startsWith('/ops') && !r.startsWith('//') && !r.includes('://')) return r;
  return fallback;
}
