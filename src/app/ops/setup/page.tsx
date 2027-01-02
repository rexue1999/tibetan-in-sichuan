import Link from 'next/link';
import { redirect } from 'next/navigation';
import { countUsers } from '@/lib/ops/auth';
import { isDbConfigured } from '@/lib/ops/db';
import { setupOwnerAction } from '../_actions/auth';
import { Notice, btnPrimary, inputCls, labelCls } from '../_components/ui';

export const metadata = { title: '首次初始化 · 运营工作台' };
export const dynamic = 'force-dynamic';

const ERRORS: Record<string, string> = {
  token: '初始化令牌不正确。',
  no_token: '服务器未设置 OPS_SETUP_TOKEN。',
  fields: '请填写姓名和有效邮箱。',
  password: '密码长度需为 10–256 位。',
  db: '尚未配置数据库。',
};

export default async function OpsSetupPage({ searchParams }: { searchParams: { error?: string } }) {
  if (!isDbConfigured()) redirect('/ops/login?error=db');
  const users = await countUsers();
  if (users > 0) redirect('/ops/login');
  const hasToken = Boolean(process.env.OPS_SETUP_TOKEN);
  const err = searchParams.error ? ERRORS[searchParams.error] || '初始化失败。' : null;

  return (
    <main className="flex min-h-screen items-center justify-center bg-stone-100 p-6">
      <div className="w-full max-w-md">
        <div className="mb-6 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[3px] text-[#8C3B2E]">Chengdu Journeys</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight">创建负责人账号</h1>
          <p className="mt-1 text-sm text-stone-500">仅当系统还没有任何用户时可用。</p>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
          {err ? <Notice tone="red">{err}</Notice> : null}
          {!hasToken ? (
            <div className="space-y-3 text-sm text-stone-600">
              <Notice tone="amber">
                为安全起见，网页初始化要求服务器设置环境变量 <code className="rounded bg-stone-100 px-1">OPS_SETUP_TOKEN</code>。
              </Notice>
              <p>两种方式任选其一：</p>
              <ol className="list-decimal space-y-2 pl-5">
                <li>
                  在服务器设置 <code className="rounded bg-stone-100 px-1">OPS_SETUP_TOKEN</code>，刷新本页后输入令牌。
                </li>
                <li>
                  或在服务器执行以下命令（无需令牌）：
                  <pre className="mt-1 overflow-x-auto rounded-lg bg-stone-900 p-3 text-xs text-stone-100">npm run ops:create-owner -- you@example.com &quot;your-strong-password&quot; &quot;Your Name&quot;</pre>
                </li>
              </ol>
              <Link href="/ops/login" className="text-sm font-medium text-[#8C3B2E] hover:underline">
                ← 返回登录
              </Link>
            </div>
          ) : (
            <form action={setupOwnerAction} className="space-y-4">
              <label className="block">
                <span className={labelCls}>初始化令牌（OPS_SETUP_TOKEN）</span>
                <input name="token" type="password" required className={inputCls} autoComplete="off" />
              </label>
              <label className="block">
                <span className={labelCls}>姓名</span>
                <input name="name" type="text" required className={inputCls} />
              </label>
              <label className="block">
                <span className={labelCls}>邮箱</span>
                <input name="email" type="email" required className={inputCls} />
              </label>
              <label className="block">
                <span className={labelCls}>密码（至少 10 位）</span>
                <input name="password" type="password" required minLength={10} maxLength={256} className={inputCls} autoComplete="new-password" />
              </label>
              <button type="submit" className={btnPrimary + ' w-full'}>
                创建负责人账号
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
