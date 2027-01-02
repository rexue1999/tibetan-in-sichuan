import { getSessionUser, logAudit } from '@/lib/ops/auth';
import { all, isDbConfigured } from '@/lib/ops/db';
import { todaySH } from '@/lib/ops/time';

export const dynamic = 'force-dynamic';

const TABLES = new Map<string, string>([
  ['clients', 'ops_clients'],
  ['interactions', 'ops_interactions'],
  ['status_history', 'ops_status_history'],
  ['quotations', 'ops_quotations'],
  ['orders', 'ops_orders'],
  ['tasks', 'ops_tasks'],
  ['reviews', 'ops_reviews'],
  ['templates', 'ops_templates'],
  ['audit_log', 'ops_audit_log'],
  ['settings', 'ops_settings'],
  ['users', 'ops_users'],
]);

const ALLOWED_CSV_TABLES = new Map<string, string>(
  Array.from(TABLES.entries()).filter(([name]) => name !== 'users'),
);

// Matches spreadsheet formula triggers at the start of a cell (including after leading spaces).
const FORMULA_PREFIX_RE = /^[ \t]*[=+\-@\t\r]/;

function csvCell(v: unknown): string {
  if (v === null || v === undefined) return '';
  let s = String(v);
  // Neutralize CSV formula injection (CWE-1236) for string values while preserving numeric primitives.
  if (typeof v !== 'number' && typeof v !== 'bigint' && FORMULA_PREFIX_RE.test(s)) {
    s = `'${s}`;
  }
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

function toCsv(rows: Record<string, unknown>[]): string {
  if (!rows.length) return '';
  const cols = Object.keys(rows[0]);
  const lines = [cols.join(',')];
  for (const r of rows) lines.push(cols.map((c) => csvCell(r[c])).join(','));
  return '\uFEFF' + lines.join('\r\n');
}

export async function GET(request: Request) {
  if (!isDbConfigured()) return new Response('Database not configured', { status: 503 });
  const user = await getSessionUser();
  if (!user) return new Response('Unauthorized', { status: 401 });
  if (user.role !== 'owner') return new Response('Forbidden: export is Owner-only', { status: 403 });

  const url = new URL(request.url);
  const type = url.searchParams.get('type') || 'json';
  const entity = url.searchParams.get('entity') || 'clients';
  const stamp = `${todaySH()}-${new Date().toISOString().slice(11, 19).replace(/:/g, '')}`;

  if (type !== 'csv' && type !== 'json') {
    return new Response('Unsupported export type', { status: 400 });
  }

  if (type === 'csv') {
    const table = ALLOWED_CSV_TABLES.get(entity);
    if (!table) return new Response('Unknown or disallowed entity', { status: 400 });
    const rows = await all<Record<string, unknown>>(`SELECT * FROM ${table} ORDER BY rowid ASC`);
    await logAudit(user.id, 'export.csv', entity, null, `${rows.length} 行`);
    return new Response(toCsv(rows), {
      status: 200,
      headers: {
        'content-type': 'text/csv; charset=utf-8',
        'content-disposition': `attachment; filename="cj-ops-${entity}-${stamp}.csv"`,
        'cache-control': 'private, no-store',
        'x-content-type-options': 'nosniff',
        'x-robots-tag': 'noindex, nofollow',
      },
    });
  }

  const dump: Record<string, unknown[]> = {};
  for (const [name, table] of Array.from(TABLES.entries())) {
    if (name === 'users') {
      dump.users = await all(`SELECT id, email, name, role, is_active, created_at, last_login_at FROM ops_users ORDER BY created_at ASC`);
    } else {
      dump[name] = await all(`SELECT * FROM ${table}`);
    }
  }
  await logAudit(user.id, 'export.json', 'backup', null, `数据表：${Object.keys(dump).length} 张`);
  return new Response(JSON.stringify({ exportedAt: new Date().toISOString(), exportedBy: user.email, version: 1, tables: dump }, null, 2), {
    status: 200,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'content-disposition': `attachment; filename="cj-ops-backup-${stamp}.json"`,
      'cache-control': 'private, no-store',
      'x-content-type-options': 'nosniff',
      'x-robots-tag': 'noindex, nofollow',
    },
  });
}
