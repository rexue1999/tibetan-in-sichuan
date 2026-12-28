'use server';

import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { createHash, timingSafeEqual } from 'node:crypto';
import {
  clearSessionCookie,
  countUsers,
  createSession,
  createUser,
  destroySession,
  logAudit,
  setSessionCookie,
  SESSION_COOKIE,
  verifyPassword,
  type OpsUser,
} from '@/lib/ops/auth';
import { isDbConfigured, one, run } from '@/lib/ops/db';

// Simple in-memory brute-force guard (per server instance).
const attempts = new Map<string, { count: number; until: number }>();
const MAX_ATTEMPTS = 6;
const LOCK_MS = 5 * 60 * 1000;

function checkLock(key: string): boolean {
  const a = attempts.get(key);
  if (!a) return false;
  if (a.until > Date.now()) return true;
  if (a.until && a.until <= Date.now()) attempts.delete(key);
  return false;
}

function recordFailure(key: string) {
  const a = attempts.get(key) || { count: 0, until: 0 };
  a.count += 1;
  if (a.count >= MAX_ATTEMPTS) {
    a.until = Date.now() + LOCK_MS;
    a.count = 0;
  }
  attempts.set(key, a);
}

export async function loginAction(formData: FormData) {
  const email = String(formData.get('email') || '').trim().toLowerCase();
  const password = String(formData.get('password') || '');
  if (!isDbConfigured()) redirect('/ops/login?error=db');
  if (!email || !password) redirect('/ops/login?error=missing');

  const lockKey = email;
  if (checkLock(lockKey)) redirect('/ops/login?error=locked');

  const user = await one<OpsUser & { password_hash: string }>(`SELECT * FROM ops_users WHERE lower(email) = ?`, [email]);
  const ok = Boolean(user && user.is_active === 1 && verifyPassword(password, user.password_hash));
  if (!ok || !user) {
    recordFailure(lockKey);
    await logAudit(user?.id ?? null, 'auth.login_failed', 'user', user?.id ?? null, email);
    redirect('/ops/login?error=invalid');
  }
  attempts.delete(lockKey);
  const ua = headers().get('user-agent');
  const token = await createSession(user.id, ua);
  setSessionCookie(token);
  await run(`UPDATE ops_users SET last_login_at = ? WHERE id = ?`, [new Date().toISOString(), user.id]);
  await logAudit(user.id, 'auth.login', 'user', user.id, null);
  redirect('/ops');
}

export async function logoutAction() {
  const token = cookies().get(SESSION_COOKIE)?.value;
  await destroySession(token);
  clearSessionCookie();
  redirect('/ops/login');
}

export async function setupOwnerAction(formData: FormData) {
  if (!isDbConfigured()) redirect('/ops/setup?error=db');
  const existing = await countUsers();
  if (existing > 0) redirect('/ops/login');

  const expected = process.env.OPS_SETUP_TOKEN || '';
  const provided = String(formData.get('token') || '');
  const name = String(formData.get('name') || '').trim();
  const email = String(formData.get('email') || '').trim().toLowerCase();
  const password = String(formData.get('password') || '');

  if (!expected) redirect('/ops/setup?error=no_token');
  const a = createHash('sha256').update(provided).digest();
  const b = createHash('sha256').update(expected).digest();
  if (!timingSafeEqual(a, b)) redirect('/ops/setup?error=token');
  if (!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) redirect('/ops/setup?error=fields');
  if (password.length < 10) redirect('/ops/setup?error=password');

  await createUser({ email, name, role: 'owner', password });
  await logAudit(null, 'setup.owner_created', 'user', null, email);
  redirect('/ops/login?setup=1');
}
