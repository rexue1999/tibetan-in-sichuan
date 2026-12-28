import Link from 'next/link';
import { redirect } from 'next/navigation';
import { requireUser } from '@/lib/ops/auth';
import { isDbConfigured } from '@/lib/ops/db';
import { can, ROLES } from '@/lib/ops/constants';
import { logoutAction } from '../_actions/auth';
import { OpsNav } from '../_components/sidebar';

export const dynamic = 'force-dynamic';

export default async function OpsAppLayout({ children }: { children: React.ReactNode }) {
  if (!isDbConfigured()) redirect('/ops/login?error=db');
  const user = await requireUser();

  const items = [
    { href: '/ops', label: 'Dashboard', zh: '首页' },
    { href: '/ops/clients', label: 'Clients', zh: '客户' },
    { href: '/ops/tasks', label: 'Tasks', zh: '任务' },
    ...(can(user.role, 'quotations.manage') ? [{ href: '/ops/quotations', label: 'Quotations', zh: '报价' }] : []),
    ...(can(user.role, 'orders.manage') ? [{ href: '/ops/orders', label: 'Orders', zh: '订单' }] : []),
    ...(can(user.role, 'reviews.manage') ? [{ href: '/ops/reviews', label: 'Reviews', zh: '评价' }] : []),
    { href: '/ops/templates', label: 'Templates', zh: '模板' },
    ...(can(user.role, 'team.manage') ? [{ href: '/ops/team', label: 'Team', zh: '员工' }] : []),
    ...(can(user.role, 'settings.manage') ? [{ href: '/ops/settings', label: 'Settings & Export', zh: '设置与导出' }] : []),
    { href: '/ops/help', label: 'Help / SOP', zh: '操作手册' },
  ];

  return (
    <div className="min-h-screen lg:flex">
      <aside className="bg-[#1F1F1F] px-4 py-4 lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-60 lg:shrink-0 lg:flex-col lg:px-3 lg:py-5">
        <div className="mb-4 flex items-center justify-between gap-3 lg:mb-6 lg:block">
          <Link href="/ops" className="block">
            <span className="block text-[10px] font-semibold uppercase tracking-[3px] text-[#C9A18F]">Chengdu Journeys</span>
            <span className="mt-0.5 block text-base font-semibold tracking-tight text-white">运营工作台</span>
          </Link>
          <div className="text-right text-xs text-stone-400 lg:hidden">
            {user.name} · {ROLES.find((r) => r.value === user.role)?.label || user.role}
          </div>
        </div>
        <OpsNav items={items} />
        <div className="mt-6 hidden lg:mt-auto lg:block">
          <div className="rounded-lg bg-white/5 px-3 py-2.5">
            <p className="truncate text-sm font-medium text-white">{user.name}</p>
            <p className="truncate text-[11px] text-stone-400">
              {ROLES.find((r) => r.value === user.role)?.label || user.role} · {user.email}
            </p>
            <form action={logoutAction} className="mt-2">
              <button type="submit" className="text-xs font-medium text-[#E3B7A6] hover:text-white">
                退出登录
              </button>
            </form>
          </div>
        </div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <main className="mx-auto w-full max-w-[1400px] flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
        <footer className="flex items-center justify-between px-4 pb-5 text-[11px] text-stone-400 sm:px-6 lg:px-8">
          <span>内部运营系统 · 客户资料严格保密</span>
          <form action={logoutAction} className="lg:hidden">
            <button type="submit" className="font-medium text-stone-600 underline">
              退出登录（{user.name}）
            </button>
          </form>
        </footer>
      </div>
    </div>
  );
}
