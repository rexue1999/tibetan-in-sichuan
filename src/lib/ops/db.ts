/**
 * Ops Desk database layer.
 *
 * Uses libSQL: locally a SQLite file (data/ops.db), in production a hosted
 * libSQL database when OPS_DATABASE_URL (+ OPS_DATABASE_AUTH_TOKEN) is set.
 * No client data ever touches localStorage, public JSON or the public site.
 */
import { createClient, type Client, type InArgs } from '@libsql/client';
import fs from 'node:fs';
import path from 'node:path';
import { DEFAULT_SETTINGS, uid } from './constants';
import { TEMPLATE_SEED } from './templates-seed';

const SCHEMA: string[] = [
  `CREATE TABLE IF NOT EXISTS ops_users (
    id TEXT PRIMARY KEY,
    email TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'staff',
    password_hash TEXT NOT NULL,
    is_active INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL,
    last_login_at TEXT
  )`,
  `CREATE TABLE IF NOT EXISTS ops_sessions (
    token_hash TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    created_at TEXT NOT NULL,
    expires_at TEXT NOT NULL,
    user_agent TEXT
  )`,
  `CREATE TABLE IF NOT EXISTS ops_login_attempts (
    bucket_key TEXT PRIMARY KEY,
    scope TEXT NOT NULL,
    fail_count INTEGER NOT NULL DEFAULT 0,
    first_fail_at TEXT NOT NULL,
    last_fail_at TEXT NOT NULL,
    locked_until TEXT
  )`,
  `CREATE TABLE IF NOT EXISTS ops_clients (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    country TEXT,
    email TEXT,
    phone TEXT,
    contact_channel TEXT,
    preferred_language TEXT,
    party_size INTEGER,
    travel_dates TEXT,
    destinations TEXT,
    days INTEGER,
    budget_range TEXT,
    preferences TEXT,
    special_needs TEXT,
    assigned_to TEXT,
    status TEXT NOT NULL DEFAULT 'new_inquiry',
    source TEXT,
    notes TEXT,
    created_by TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    last_contact_at TEXT,
    next_follow_up_at TEXT
  )`,
  `CREATE TABLE IF NOT EXISTS ops_status_history (
    id TEXT PRIMARY KEY,
    client_id TEXT NOT NULL,
    from_status TEXT,
    to_status TEXT NOT NULL,
    note TEXT,
    changed_by TEXT,
    created_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS ops_interactions (
    id TEXT PRIMARY KEY,
    client_id TEXT NOT NULL,
    type TEXT NOT NULL,
    summary TEXT,
    body TEXT,
    occurred_at TEXT NOT NULL,
    created_by TEXT,
    created_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS ops_quotations (
    id TEXT PRIMARY KEY,
    client_id TEXT NOT NULL,
    product TEXT,
    destination TEXT,
    travel_date TEXT,
    party_size INTEGER,
    vehicle_type TEXT,
    days REAL,
    daily_rate REAL,
    extras TEXT,
    total REAL,
    currency TEXT DEFAULT 'CNY',
    inclusions TEXT,
    exclusions TEXT,
    valid_until TEXT,
    sent_at TEXT,
    status TEXT NOT NULL DEFAULT 'draft',
    notes TEXT,
    created_by TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS ops_orders (
    id TEXT PRIMARY KEY,
    client_id TEXT NOT NULL,
    quotation_id TEXT,
    confirmation_date TEXT,
    vehicle TEXT,
    driver TEXT,
    guide TEXT,
    party_size INTEGER,
    payment_status TEXT NOT NULL DEFAULT 'unpaid',
    amount_total REAL,
    amount_paid REAL DEFAULT 0,
    important_terms TEXT,
    pre_trip_todos TEXT,
    trip_start_date TEXT,
    trip_end_date TEXT,
    status TEXT NOT NULL DEFAULT 'confirmed',
    created_by TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS ops_tasks (
    id TEXT PRIMARY KEY,
    client_id TEXT,
    order_id TEXT,
    type TEXT,
    title TEXT NOT NULL,
    due_at TEXT,
    priority TEXT NOT NULL DEFAULT 'normal',
    status TEXT NOT NULL DEFAULT 'open',
    assigned_to TEXT,
    note TEXT,
    auto_key TEXT UNIQUE,
    created_by TEXT,
    created_at TEXT NOT NULL,
    completed_at TEXT,
    completed_by TEXT
  )`,
  `CREATE TABLE IF NOT EXISTS ops_templates (
    id TEXT PRIMARY KEY,
    category TEXT NOT NULL,
    name TEXT NOT NULL,
    language TEXT NOT NULL,
    subject TEXT,
    body TEXT NOT NULL,
    sort_order INTEGER DEFAULT 0,
    is_active INTEGER DEFAULT 1,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    UNIQUE(category, name, language)
  )`,
  `CREATE TABLE IF NOT EXISTS ops_reviews (
    id TEXT PRIMARY KEY,
    client_id TEXT NOT NULL,
    order_id TEXT,
    status TEXT NOT NULL DEFAULT 'not_eligible',
    channel TEXT,
    invited_at TEXT,
    reminder_due_at TEXT,
    reminded_at TEXT,
    platform TEXT,
    rating INTEGER,
    review_text TEXT,
    review_url TEXT,
    received_at TEXT,
    reply_status TEXT DEFAULT 'none',
    reply_text TEXT,
    reply_published_at TEXT,
    website_display_allowed INTEGER DEFAULT 0,
    website_sync_status TEXT DEFAULT 'not_applicable',
    notes TEXT,
    created_by TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS ops_audit_log (
    id TEXT PRIMARY KEY,
    user_id TEXT,
    action TEXT NOT NULL,
    entity_type TEXT,
    entity_id TEXT,
    detail TEXT,
    created_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS ops_settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL,
    updated_by TEXT,
    updated_at TEXT NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS idx_ops_clients_assigned ON ops_clients(assigned_to)`,
  `CREATE INDEX IF NOT EXISTS idx_ops_clients_status ON ops_clients(status)`,
  `CREATE INDEX IF NOT EXISTS idx_ops_status_client ON ops_status_history(client_id)`,
  `CREATE INDEX IF NOT EXISTS idx_ops_interactions_client ON ops_interactions(client_id)`,
  `CREATE INDEX IF NOT EXISTS idx_ops_quotations_client ON ops_quotations(client_id)`,
  `CREATE INDEX IF NOT EXISTS idx_ops_orders_client ON ops_orders(client_id)`,
  `CREATE INDEX IF NOT EXISTS idx_ops_tasks_due ON ops_tasks(status, due_at)`,
  `CREATE INDEX IF NOT EXISTS idx_ops_tasks_client ON ops_tasks(client_id)`,
  `CREATE INDEX IF NOT EXISTS idx_ops_reviews_client ON ops_reviews(client_id)`,
  `CREATE INDEX IF NOT EXISTS idx_ops_sessions_user ON ops_sessions(user_id)`,
  `CREATE INDEX IF NOT EXISTS idx_ops_login_attempts_last_fail ON ops_login_attempts(last_fail_at)`,
];

declare global {
  // eslint-disable-next-line no-var
  var __opsDb: { client: Client; ready: Promise<void> } | undefined;
}

export function dbConfig(): { url: string; authToken?: string } | null {
  const envUrl = process.env.OPS_DATABASE_URL;
  if (envUrl) {
    return { url: envUrl, authToken: process.env.OPS_DATABASE_AUTH_TOKEN || undefined };
  }
  // Never fall back to a local file on Vercel (serverless filesystem is ephemeral/read-only).
  if (process.env.VERCEL) return null;
  const dir = path.join(process.cwd(), 'data');
  fs.mkdirSync(dir, { recursive: true });
  return { url: `file:${path.join(dir, 'ops.db')}` };
}

export function isDbConfigured(): boolean {
  return dbConfig() !== null;
}

async function migrate(client: Client): Promise<void> {
  for (const stmt of SCHEMA) {
    await client.execute(stmt);
  }
  const now = new Date().toISOString();
  for (const [key, value] of Object.entries(DEFAULT_SETTINGS)) {
    await client.execute({
      sql: `INSERT OR IGNORE INTO ops_settings (key, value, updated_at) VALUES (?, ?, ?)`,
      args: [key, value, now],
    });
  }
  for (const tpl of TEMPLATE_SEED) {
    await client.execute({
      sql: `INSERT OR IGNORE INTO ops_templates (id, category, name, language, subject, body, sort_order, is_active, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, 1, ?, ?)`,
      args: [uid(), tpl.category, tpl.name, tpl.language, tpl.subject, tpl.body, tpl.sortOrder, now, now],
    });
  }
}

export function getDb(): Client {
  const cfg = dbConfig();
  if (!cfg) {
    throw new Error('OPS_DB_NOT_CONFIGURED');
  }
  if (!globalThis.__opsDb) {
    const client = createClient(cfg);
    globalThis.__opsDb = { client, ready: migrate(client) };
  }
  return globalThis.__opsDb.client;
}

export async function dbReady(): Promise<Client> {
  const client = getDb();
  await globalThis.__opsDb!.ready;
  return client;
}

export async function all<T = Record<string, unknown>>(sql: string, args: InArgs = []): Promise<T[]> {
  const client = await dbReady();
  const res = await client.execute({ sql, args });
  return res.rows as unknown as T[];
}

export async function one<T = Record<string, unknown>>(sql: string, args: InArgs = []): Promise<T | null> {
  const rows = await all<T>(sql, args);
  return rows.length ? rows[0] : null;
}

export async function run(sql: string, args: InArgs = []): Promise<number> {
  const client = await dbReady();
  const res = await client.execute({ sql, args });
  return Number(res.rowsAffected ?? 0);
}

export async function tx(statements: { sql: string; args?: InArgs }[]): Promise<void> {
  const client = await dbReady();
  await client.batch(
    statements.map((s) => ({ sql: s.sql, args: s.args ?? [] })),
    'write',
  );
}
