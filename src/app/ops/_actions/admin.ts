'use server';

import { redirect } from 'next/navigation';
import { actionUserWith, createUser, hashPassword, logAudit, PASSWORD_MAX_LENGTH, PASSWORD_MIN_LENGTH, type OpsUser } from '@/lib/ops/auth';
import { one, run } from '@/lib/ops/db';
import { DEFAULT_SETTINGS, uid, type Role } from '@/lib/ops/constants';
import { s } from './util';

const ROLES: Role[] = ['owner', 'manager', 'staff'];

// ---------- Team ----------

export async function createStaffAction(fd: FormData) {
  const user = await actionUserWith('team.manage');
  const name = s(fd, 'name');
  const email = s(fd, 'email').toLowerCase();
  const role = s(fd, 'role') as Role;
  const password = s(fd, 'password');
  if (!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) redirect('/ops/team?error=fields');
  if (!ROLES.includes(role)) redirect('/ops/team?error=role');
  if (password.length < PASSWORD_MIN_LENGTH || password.length > PASSWORD_MAX_LENGTH) redirect('/ops/team?error=password');
  const existing = await one<{ id: string }>(`SELECT id FROM ops_users WHERE lower(email) = ?`, [email]);
  if (existing) redirect('/ops/team?error=exists');
  await createUser({ email, name, role, password, createdBy: user.id });
  redirect('/ops/team?created=1');
}

export async function updateUserAction(fd: FormData) {
  const user = await actionUserWith('team.manage');
  const id = s(fd, 'id');
  const role = s(fd, 'role') as Role;
  const active = s(fd, 'is_active') === '1' ? 1 : 0;
  const target = await one<OpsUser>(`SELECT * FROM ops_users WHERE id = ?`, [id]);
  if (!target || !ROLES.includes(role)) redirect('/ops/team?error=fields');
  if (id === user.id && (role !== 'owner' || active !== 1)) redirect('/ops/team?error=self');
  if (target.role === 'owner' && (role !== 'owner' || active !== 1)) {
    const owners = await one<{ n: number }>(`SELECT COUNT(*) AS n FROM ops_users WHERE role='owner' AND is_active=1`);
    if (Number(owners?.n ?? 0) <= 1) redirect('/ops/team?error=lastowner');
  }
  await run(`UPDATE ops_users SET role=?, is_active=? WHERE id=?`, [role, active, id]);
  if (active === 0) await run(`DELETE FROM ops_sessions WHERE user_id=?`, [id]);
  await logAudit(user.id, 'user.update', 'user', id, `角色=${role}；启用=${active}`);
  redirect('/ops/team?saved=1');
}

export async function resetPasswordAction(fd: FormData) {
  const user = await actionUserWith('team.manage');
  const id = s(fd, 'id');
  const password = s(fd, 'password');
  if (password.length < PASSWORD_MIN_LENGTH || password.length > PASSWORD_MAX_LENGTH) redirect('/ops/team?error=password');
  const target = await one<OpsUser>(`SELECT * FROM ops_users WHERE id = ?`, [id]);
  if (!target) redirect('/ops/team?error=fields');
  await run(`UPDATE ops_users SET password_hash=? WHERE id=?`, [hashPassword(password), id]);
  await run(`DELETE FROM ops_sessions WHERE user_id=?`, [id]);
  await logAudit(user.id, 'user.password_reset', 'user', id, target.email);
  redirect('/ops/team?saved=1');
}

// ---------- Settings ----------

const ALLOWED_SETTINGS = new Set([
  'ref_rate_suv',
  'ref_rate_van',
  'ref_currency',
  'ref_allowance',
  'ref_included',
  'company_name',
  'company_whatsapp',
  'company_email',
  'company_website',
]);

export async function updateSettingsAction(fd: FormData) {
  const user = await actionUserWith('settings.manage');
  const now = new Date().toISOString();
  for (const key of Object.keys(DEFAULT_SETTINGS)) {
    if (!ALLOWED_SETTINGS.has(key)) continue;
    const val = s(fd, key);
    if (val === '') continue;
    await run(`UPDATE ops_settings SET value=?, updated_by=?, updated_at=? WHERE key=?`, [val, user.id, now, key]);
  }
  await logAudit(user.id, 'settings.update', 'settings', null, null);
  redirect('/ops/settings?saved=1');
}

// ---------- Message templates ----------

export async function saveTemplateAction(fd: FormData) {
  const user = await actionUserWith('templates.manage');
  const id = s(fd, 'id');
  const category = s(fd, 'category') || 'A';
  const name = s(fd, 'name');
  const language = s(fd, 'language') || 'en';
  const subject = s(fd, 'subject') || null;
  const body = s(fd, 'body');
  if (!name || !body) redirect('/ops/templates?error=fields');
  const now = new Date().toISOString();
  if (id) {
    await run(`UPDATE ops_templates SET category=?, name=?, language=?, subject=?, body=?, updated_at=? WHERE id=?`, [category, name, language, subject, body, now, id]);
    await logAudit(user.id, 'template.update', 'template', id, `${category}/${language} ${name}`);
  } else {
    const newId = uid();
    try {
      await run(
        `INSERT INTO ops_templates (id, category, name, language, subject, body, sort_order, is_active, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, 99, 1, ?, ?)`,
        [newId, category, name, language, subject, body, now, now],
      );
    } catch {
      redirect('/ops/templates?error=duplicate');
    }
    await logAudit(user.id, 'template.create', 'template', newId, `${category}/${language} ${name}`);
  }
  redirect('/ops/templates?saved=1');
}
