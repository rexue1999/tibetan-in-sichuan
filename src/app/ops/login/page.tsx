import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getSessionUser } from '@/lib/ops/auth';
import { countUsers } from '@/lib/ops/auth';
import { isDbConfigured } from '@/lib/ops/db';
import { loginAction } from '../_actions/auth';
import { Notice, btnPrimary, inputCls, labelCls } from '../_components/ui';

export const metadata = { title: 'Sign in' };
export const dynamic = 'force-dynamic';

const ERRORS: Record<string, string> = {
  invalid: 'Email or password is incorrect.',
  missing: 'Please enter your email and password.',
  locked: 'Too many failed attempts. Please wait 5 minutes and try again.',
  db: 'Database is not configured on this environment.',
};

export default async function OpsLoginPage({ searchParams }: { searchParams: { error?: string; setup?: string } }) {
  if (!isDbConfigured()) {
    return (
      <main className="flex min-h-screen items-center justify-center p-6">
        <div className="w-full max-w-md rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
          <h1 className="text-lg font-semibold">Chengdu Journeys Ops</h1>
          <p className="mt-2 text-sm text-stone-600">
            Database is not configured. Set <code className="rounded bg-stone-100 px-1">OPS_DATABASE_URL</code> (and{' '}
            <code className="rounded bg-stone-100 px-1">OPS_DATABASE_AUTH_TOKEN</code> for hosted libSQL) before using the ops
            desk in this environment.
          </p>
        </div>
      </main>
    );
  }

  const user = await getSessionUser();
  if (user) redirect('/ops');
  const users = await countUsers();
  const err = searchParams.error ? ERRORS[searchParams.error] || 'Sign-in failed.' : null;

  return (
    <main className="flex min-h-screen items-center justify-center bg-stone-100 p-6">
      <div className="w-full max-w-sm">
        <div className="mb-6 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[3px] text-[#8C3B2E]">Chengdu Journeys</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight">Operations Desk</h1>
          <p className="mt-1 text-sm text-stone-500">Internal use only · 内部运营工作台</p>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
          {searchParams.setup ? <Notice tone="green">Owner account created. Sign in below.</Notice> : null}
          {err ? <Notice tone="red">{err}</Notice> : null}
          {users === 0 ? (
            <div className="space-y-3 text-sm text-stone-600">
              <p>No users exist yet.</p>
              <Link href="/ops/setup" className={btnPrimary + ' w-full'}>
                Create the first Owner account
              </Link>
              <p className="text-xs text-stone-400">
                Or run <code className="rounded bg-stone-100 px-1">npm run ops:create-owner -- you@example.com &quot;password&quot; &quot;Name&quot;</code>{' '}
                on the server.
              </p>
            </div>
          ) : (
            <form action={loginAction} className="space-y-4">
              <label className="block">
                <span className={labelCls}>Email</span>
                <input name="email" type="email" autoComplete="username" required className={inputCls} placeholder="you@example.com" />
              </label>
              <label className="block">
                <span className={labelCls}>Password</span>
                <input name="password" type="password" autoComplete="current-password" required className={inputCls} />
              </label>
              <button type="submit" className={btnPrimary + ' w-full'}>
                Sign in
              </button>
            </form>
          )}
        </div>
        <p className="mt-4 text-center text-xs text-stone-400">Private internal system · not indexed · client data protected</p>
      </div>
    </main>
  );
}
