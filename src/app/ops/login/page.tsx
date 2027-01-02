import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getSessionUser } from '@/lib/ops/auth';
import { countUsers } from '@/lib/ops/auth';
import { isDbConfigured } from '@/lib/ops/db';
import { loginAction } from '../_actions/auth';
import { Notice, btnPrimary, inputCls, labelCls } from '../_components/ui';

export const metadata = { title: '登录 · 运营工作台' };
export const dynamic = 'force-dynamic';

const ERRORS: Record<string, string> = {
  invalid: '邮箱或密码不正确。',
  missing: '请输入邮箱和密码。',
  locked: '失败次数过多，请稍后再试。',
  db: '当前环境尚未配置数据库。',
};

export default async function OpsLoginPage({ searchParams }: { searchParams: { error?: string; setup?: string } }) {
  if (!isDbConfigured()) {
    return (
      <main className="flex min-h-screen items-center justify-center p-6">
        <div className="w-full max-w-md rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
          <h1 className="text-lg font-semibold">Chengdu Journeys 运营工作台</h1>
          <p className="mt-2 text-sm text-stone-600">
            当前环境尚未配置数据库。使用前请设置 <code className="rounded bg-stone-100 px-1">OPS_DATABASE_URL</code>（托管 libSQL 还需设置{' '}
            <code className="rounded bg-stone-100 px-1">OPS_DATABASE_AUTH_TOKEN</code>）。
          </p>
        </div>
      </main>
    );
  }

  const user = await getSessionUser();
  if (user) redirect('/ops');
  const users = await countUsers();
  const err = searchParams.error ? ERRORS[searchParams.error] || '登录失败。' : null;

  return (
    <main className="flex min-h-screen items-center justify-center bg-stone-100 p-6">
      <div className="w-full max-w-sm">
        <div className="mb-6 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[3px] text-[#8C3B2E]">Chengdu Journeys</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight">运营工作台</h1>
          <p className="mt-1 text-sm text-stone-500">仅限内部使用 · 客户资料严格保密</p>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
          {searchParams.setup ? <Notice tone="green">负责人账号已创建，请在下方登录。</Notice> : null}
          {err ? <Notice tone="red">{err}</Notice> : null}
          {users === 0 ? (
            <div className="space-y-3 text-sm text-stone-600">
              <p>系统尚无用户。</p>
              <Link href="/ops/setup" className={btnPrimary + ' w-full'}>
                创建首位负责人账号
              </Link>
              <p className="text-xs text-stone-400">
                或在服务器执行 <code className="rounded bg-stone-100 px-1">npm run ops:create-owner -- you@example.com &quot;password&quot; &quot;Name&quot;</code>。
              </p>
            </div>
          ) : (
            <form action={loginAction} className="space-y-4">
              <label className="block">
                <span className={labelCls}>邮箱</span>
                <input name="email" type="email" autoComplete="username" required className={inputCls} placeholder="you@example.com" />
              </label>
              <label className="block">
                <span className={labelCls}>密码</span>
                <input name="password" type="password" autoComplete="current-password" required maxLength={256} className={inputCls} />
              </label>
              <button type="submit" className={btnPrimary + ' w-full'}>
                登录
              </button>
            </form>
          )}
        </div>
        <p className="mt-4 text-center text-xs text-stone-400">内部私有系统 · 禁止搜索引擎收录 · 客户数据受保护</p>
      </div>
    </main>
  );
}
