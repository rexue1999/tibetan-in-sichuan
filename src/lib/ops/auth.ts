/**
 * Ops Desk authentication: scrypt password hashes, opaque session tokens stored
 * (hashed) in the database, HttpOnly cookie. Every page and server action
 * re-validates the session on the server — the cookie alone grants nothing.
 */
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { cache } from 'react';
import { createHash, randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import { all, one, run } from './db';
import { can, uid, type Perm, type Role } from './constants';

export const SESSION_COOKIE = 'ops_session';
export const PASSWORD_MIN_LENGTH = 10;
export const PASSWORD_MAX_LENGTH = 256;
const SESSION_DAYS = 7;

export type OpsUser = {
  id: string;
  email: string;
  name: string;
  role: Role;
  is_active: number;
  created_at: string;
  last_login_at: string | null;
};

let dummyPasswordHash: string | null = null;

export function hashPassword(password: string): string {
  if (!password || password.length > PASSWORD_MAX_LENGTH) {
    throw new Error('INVALID_PASSWORD_LENGTH');
  }
  const salt = randomBytes(16).toString('hex');
  const hash = scryptSync(password, salt, 64).toString('hex');
  return `scrypt$${salt}$${hash}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  if (!password || password.length > PASSWORD_MAX_LENGTH) return false;
  try {
    const [scheme, salt, hash] = stored.split('$');
    if (scheme !== 'scrypt' || !salt || !hash) return false;
    const expected = Buffer.from(hash, 'hex');
    const actual = scryptSync(password, salt, expected.length);
    return expected.length === actual.length && timingSafeEqual(expected, actual);
  } catch {
    return false;
  }
}

/** Constant-work check used when a user does not exist, avoiding timing enumeration. */
export function burnPasswordCheck(password: string): void {
  if (!password || password.length > PASSWORD_MAX_LENGTH) return;
  if (!dummyPasswordHash) {
    dummyPasswordHash = hashPassword(randomBytes(24).toString('hex'));
  }
  verifyPassword(password, dummyPasswordHash);
}

const hashToken = (token: string) => createHash('sha256').update(token).digest('hex');

export async function createSession(userId: string, userAgent?: string | null): Promise<string> {
  const token = randomBytes(32).toString('base64url');
  const now = new Date();
  const expires = new Date(now.getTime() + SESSION_DAYS * 86400000);
  await run(`INSERT INTO ops_sessions (token_hash, user_id, created_at, expires_at, user_agent) VALUES (?, ?, ?, ?, ?)`, [
    hashToken(token),
    userId,
    now.toISOString(),
    expires.toISOString(),
    (userAgent || '').slice(0, 200),
  ]);
  // Housekeeping: drop expired sessions.
  await run(`DELETE FROM ops_sessions WHERE expires_at < ?`, [now.toISOString()]);
  return token;
}

export function setSessionCookie(token: string) {
  cookies().set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: SESSION_DAYS * 86400,
  });
}

export function clearSessionCookie() {
  cookies().set(SESSION_COOKIE, '', { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/', maxAge: 0 });
}

export async function destroySession(token: string | undefined) {
  if (!token) return;
  await run(`DELETE FROM ops_sessions WHERE token_hash = ?`, [hashToken(token)]);
}

export const getSessionUser = cache(async (): Promise<OpsUser | null> => {
  try {
    const token = cookies().get(SESSION_COOKIE)?.value;
    if (!token) return null;
    const row = await one<OpsUser>(
      `SELECT u.id, u.email, u.name, u.role, u.is_active, u.created_at, u.last_login_at
       FROM ops_sessions s JOIN ops_users u ON u.id = s.user_id
       WHERE s.token_hash = ? AND s.expires_at > ? AND u.is_active = 1`,
      [hashToken(token), new Date().toISOString()],
    );
    return row ?? null;
  } catch {
    return null;
  }
});

export async function requireUser(): Promise<OpsUser> {
  const user = await getSessionUser();
  if (!user) redirect('/ops/login');
  return user;
}

export async function requirePerm(perm: Perm): Promise<OpsUser> {
  const user = await requireUser();
  if (!can(user.role, perm)) {
    throw new Error('FORBIDDEN');
  }
  return user;
}

/** For server actions: returns user or throws; never redirects silently. */
export async function actionUser(): Promise<OpsUser> {
  const user = await getSessionUser();
  if (!user) throw new Error('UNAUTHENTICATED');
  return user;
}

export async function actionUserWith(perm: Perm): Promise<OpsUser> {
  const user = await actionUser();
  if (!can(user.role, perm)) throw new Error('FORBIDDEN');
  return user;
}

export async function listUsers(): Promise<OpsUser[]> {
  return all<OpsUser>(`SELECT id, email, name, role, is_active, created_at, last_login_at FROM ops_users ORDER BY created_at ASC`);
}

export async function countUsers(): Promise<number> {
  const row = await one<{ n: number }>(`SELECT COUNT(*) AS n FROM ops_users`);
  return Number(row?.n ?? 0);
}

export async function createUser(input: {
  email: string;
  name: string;
  role: Role;
  password: string;
  createdBy?: string | null;
}): Promise<string> {
  const id = uid();
  const now = new Date().toISOString();
  await run(
    `INSERT INTO ops_users (id, email, name, role, password_hash, is_active, created_at) VALUES (?, ?, ?, ?, ?, 1, ?)`,
    [id, input.email.trim().toLowerCase(), input.name.trim(), input.role, hashPassword(input.password), now],
  );
  await logAudit(input.createdBy ?? null, 'user.create', 'user', id, `${input.email} (${input.role})`);
  return id;
}

export async function logAudit(
  userId: string | null,
  action: string,
  entityType?: string | null,
  entityId?: string | null,
  detail?: string | null,
): Promise<void> {
  try {
    await run(`INSERT INTO ops_audit_log (id, user_id, action, entity_type, entity_id, detail, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)`, [
      uid(),
      userId,
      action,
      entityType ?? null,
      entityId ?? null,
      detail ? detail.slice(0, 1000) : null,
      new Date().toISOString(),
    ]);
  } catch {
    // Audit logging must never break the user's action; failures are silent by design.
  }
}
