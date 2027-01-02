/**
 * Persistent, serverless-safe login rate limiter backed by libSQL (`ops_login_attempts`).
 *
 * Anti-lockout design:
 * - Hard locks are scoped to `(email, ip)` and `ip` only — never globally to `email`.
 *   An attacker from IP A cannot lock out the owner logging in from IP B.
 * - A separate `email_alert` counter detects distributed credential spraying for
 *   audit logging without locking out the legitimate account.
 * - Bucket keys store SHA-256 hashes rather than raw email/IP strings.
 */
import { createHash } from 'node:crypto';
import { one, run } from './db';

const WINDOW_MS = 15 * 60 * 1000;
const RETENTION_MS = 24 * 60 * 60 * 1000;

const EMAIL_IP_LOCK_THRESHOLD = 6;
const IP_LOCK_THRESHOLD = 20;
const EMAIL_ALERT_THRESHOLD = 30;

const hashKey = (scope: string, value: string) =>
  createHash('sha256').update(`${scope}:${value}`).digest('hex');

function lockoutDurationMs(scope: 'email_ip' | 'ip', failCount: number): number {
  if (scope === 'email_ip') {
    if (failCount >= 14) return 30 * 60 * 1000;
    if (failCount >= 10) return 15 * 60 * 1000;
    if (failCount >= EMAIL_IP_LOCK_THRESHOLD) return 5 * 60 * 1000;
    return 0;
  }
  if (failCount >= 40) return 30 * 60 * 1000;
  if (failCount >= IP_LOCK_THRESHOLD) return 10 * 60 * 1000;
  return 0;
}

/** Extract client IP from request headers (prefers platform-set x-real-ip). */
export function extractClientIp(headerGetter: (name: string) => string | null): string {
  const realIp = headerGetter('x-real-ip')?.trim();
  if (realIp) return realIp.slice(0, 64);
  const forwarded = headerGetter('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first.slice(0, 64);
  }
  return 'unknown';
}

export async function isLoginThrottled(email: string, ip: string): Promise<boolean> {
  const nowIso = new Date().toISOString();
  const keys = [hashKey('email_ip', `${email}|${ip}`), hashKey('ip', ip)];
  const row = await one<{ bucket_key: string }>(
    `SELECT bucket_key FROM ops_login_attempts
     WHERE bucket_key IN (?, ?) AND locked_until IS NOT NULL AND locked_until > ?
     LIMIT 1`,
    [keys[0], keys[1], nowIso],
  );
  return Boolean(row);
}

async function bumpBucket(
  bucketKey: string,
  scope: 'email_ip' | 'ip' | 'email_alert',
  nowMs: number,
): Promise<{ failCount: number; lockMs: number }> {
  const nowIso = new Date(nowMs).toISOString();
  const windowCutoffIso = new Date(nowMs - WINDOW_MS).toISOString();

  await run(
    `INSERT INTO ops_login_attempts (bucket_key, scope, fail_count, first_fail_at, last_fail_at, locked_until)
     VALUES (?, ?, 1, ?, ?, NULL)
     ON CONFLICT(bucket_key) DO UPDATE SET
       fail_count = CASE WHEN first_fail_at < ? THEN 1 ELSE fail_count + 1 END,
       first_fail_at = CASE WHEN first_fail_at < ? THEN excluded.first_fail_at ELSE first_fail_at END,
       last_fail_at = excluded.last_fail_at,
       locked_until = CASE WHEN first_fail_at < ? THEN NULL ELSE locked_until END`,
    [bucketKey, scope, nowIso, nowIso, windowCutoffIso, windowCutoffIso, windowCutoffIso],
  );

  const row = await one<{ fail_count: number }>(
    `SELECT fail_count FROM ops_login_attempts WHERE bucket_key = ?`,
    [bucketKey],
  );
  const failCount = Number(row?.fail_count ?? 1);
  if (scope === 'email_alert') {
    return { failCount, lockMs: 0 };
  }
  const lockMs = lockoutDurationMs(scope, failCount);
  if (lockMs > 0) {
    const lockedUntil = new Date(nowMs + lockMs).toISOString();
    await run(`UPDATE ops_login_attempts SET locked_until = ? WHERE bucket_key = ?`, [
      lockedUntil,
      bucketKey,
    ]);
  }
  return { failCount, lockMs };
}

export async function recordLoginFailure(
  email: string,
  ip: string,
): Promise<{ sprayAlert: boolean; emailTotalFails: number }> {
  const nowMs = Date.now();
  await bumpBucket(hashKey('email_ip', `${email}|${ip}`), 'email_ip', nowMs);
  await bumpBucket(hashKey('ip', ip), 'ip', nowMs);
  // Global email bucket is strictly for spray detection — never locks the owner out.
  const alertBucket = await bumpBucket(hashKey('email_alert', email), 'email_alert', nowMs);

  // Opportunistic housekeeping: drop rows idle for >24h.
  const purgeIso = new Date(nowMs - RETENTION_MS).toISOString();
  await run(`DELETE FROM ops_login_attempts WHERE last_fail_at < ?`, [purgeIso]);

  return {
    sprayAlert: alertBucket.failCount === EMAIL_ALERT_THRESHOLD,
    emailTotalFails: alertBucket.failCount,
  };
}

export async function clearLoginThrottle(email: string, ip: string): Promise<void> {
  await run(`DELETE FROM ops_login_attempts WHERE bucket_key = ?`, [
    hashKey('email_ip', `${email}|${ip}`),
  ]);
}
