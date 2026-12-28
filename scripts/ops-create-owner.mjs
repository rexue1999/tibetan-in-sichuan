/**
 * Create an Ops Desk user from the command line.
 *
 * Usage:
 *   npm run ops:create-owner -- email@example.com "strong-password" "Full Name" [role]
 *   role: owner (default) | manager | staff
 *
 * Uses the same database as the app: data/ops.db locally, or OPS_DATABASE_URL
 * (+ OPS_DATABASE_AUTH_TOKEN) for a hosted libSQL database.
 */
import { createClient } from '@libsql/client';
import { randomBytes, randomUUID, scryptSync } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const [email, password, name, roleArg] = process.argv.slice(2);
const role = ['owner', 'manager', 'staff'].includes(roleArg) ? roleArg : 'owner';

if (!email || !password || !name) {
  console.error('Usage: npm run ops:create-owner -- email@example.com "password" "Full Name" [owner|manager|staff]');
  process.exit(1);
}
if (password.length < 10) {
  console.error('Password must be at least 10 characters.');
  process.exit(1);
}

let url = process.env.OPS_DATABASE_URL;
let authToken = process.env.OPS_DATABASE_AUTH_TOKEN;
if (!url) {
  const dir = path.join(process.cwd(), 'data');
  fs.mkdirSync(dir, { recursive: true });
  url = `file:${path.join(dir, 'ops.db')}`;
}

const client = createClient({ url, authToken });
await client.execute(`CREATE TABLE IF NOT EXISTS ops_users (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'staff',
  password_hash TEXT NOT NULL,
  is_active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  last_login_at TEXT
)`);

const normalized = email.trim().toLowerCase();
const existing = await client.execute({ sql: `SELECT id FROM ops_users WHERE lower(email) = ?`, args: [normalized] });
if (existing.rows.length) {
  console.error(`A user with email ${normalized} already exists.`);
  process.exit(1);
}

const salt = randomBytes(16).toString('hex');
const hash = scryptSync(password, salt, 64).toString('hex');
const passwordHash = `scrypt$${salt}$${hash}`;
const id = randomUUID();
const now = new Date().toISOString();
await client.execute({
  sql: `INSERT INTO ops_users (id, email, name, role, password_hash, is_active, created_at) VALUES (?, ?, ?, ?, ?, 1, ?)`,
  args: [id, normalized, name.trim(), role, passwordHash, now],
});
console.log(`Created ${role} account: ${normalized} (${name.trim()})`);
console.log('Sign in at /ops/login');
client.close();
