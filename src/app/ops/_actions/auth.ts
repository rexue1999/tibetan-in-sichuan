'use server';

import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { createHash, timingSafeEqual } from 'node:crypto';
import {
  burnPasswordCheck,
  clearSessionCookie,
  countUsers,
  createSession,
  createUser,
  destroySession,
  logAudit,
  PASSWORD_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
  setSessionCookie,
  SESSION_COOKIE,
  verifyPassword,
  type OpsUser,
} from '@/lib/ops/auth';
import { isDbConfigured, one, run } from '@/lib/ops/db';
import {
  clearLoginThrottle,
  extractClientIp,
  isLoginThrottled,
  recordLoginFailure,
} from '@/lib/ops/rate-limit';

export async function loginAction(formData: FormData) {
  const email = String(formData.get('email') || '').trim().toLowerCase();
  const password = String(formData.get('password') || '');
  if (!isDbConfigured()) redirect('/ops/login?error=db');
  if (!email || !password) redirect('/ops/login?error=missing');

  const reqHeaders = headers();
  const ip = extractClientIp((name) => reqHeaders.get(name));

  if (await isLoginThrottled(email, ip)) redirect('/ops/login?error=locked');

  // Reject overlong passwords before scrypt to prevent CPU/memory DoS.
  if (password.length > PASSWORD_MAX_LENGTH || email.length > 254) {
    const { sprayAlert, emailTotalFails } = await recordLoginFailure(email.slice(0, 254), ip);
    await logAudit(null, 'auth.login_failed', 'user', null, `${email.slice(0, 120)} (bounds)`);
    if (sprayAlert) {
      await logAudit(null, 'auth.login_spray_detected', 'user', null, `${email.slice(0, 120)} (${emailTotalFails} fails / 15m)`);
    }
    redirect('/ops/login?error=invalid');
  }

  const user = await one<OpsUser & { password_hash: string }>(`SELECT * FROM ops_users WHERE lower(email) = ?`, [email]);
  let ok = false;
  if (user && user.is_active === 1) {
    ok = verifyPassword(password, user.password_hash);
  } else {
    burnPasswordCheck(password);
  }

  if (!ok || !user) {
    const { sprayAlert, emailTotalFails } = await recordLoginFailure(email, ip);
    await logAudit(user?.id ?? null, 'auth.login_failed', 'user', user?.id ?? null, email);
    if (sprayAlert) {
      await logAudit(user?.id ?? null, 'auth.login_spray_detected', 'user', user?.id ?? null, `${email} (${emailTotalFails} fails / 15m)`);
    }
    redirect('/ops/login?error=invalid');
  }

  await clearLoginThrottle(email, ip);
  const ua = reqHeaders.get('user-agent');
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
  if (!name || email.length > 254 || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) redirect('/ops/setup?error=fields');
  if (password.length < PASSWORD_MIN_LENGTH || password.length > PASSWORD_MAX_LENGTH) redirect('/ops/setup?error=password');

  await createUser({ email, name, role: 'owner', password });
  await logAudit(null, 'setup.owner_created', 'user', null, email);
  redirect('/ops/login?setup=1');
}
