import Link from 'next/link';
import { redirect } from 'next/navigation';
import { countUsers } from '@/lib/ops/auth';
import { isDbConfigured } from '@/lib/ops/db';
import { setupOwnerAction } from '../_actions/auth';
import { Notice, btnPrimary, inputCls, labelCls } from '../_components/ui';

export const metadata = { title: 'First-time setup' };
export const dynamic = 'force-dynamic';

const ERRORS: Record<string, string> = {
  token: 'Setup token is incorrect.',
  no_token: 'OPS_SETUP_TOKEN is not set on this server.',
  fields: 'Please fill in your name and a valid email.',
  password: 'Password must be at least 10 characters.',
  db: 'Database is not configured.',
};

export default async function OpsSetupPage({ searchParams }: { searchParams: { error?: string } }) {
  if (!isDbConfigured()) redirect('/ops/login?error=db');
  const users = await countUsers();
  if (users > 0) redirect('/ops/login');
  const hasToken = Boolean(process.env.OPS_SETUP_TOKEN);
  const err = searchParams.error ? ERRORS[searchParams.error] || 'Setup failed.' : null;

  return (
    <main className="flex min-h-screen items-center justify-center bg-stone-100 p-6">
      <div className="w-full max-w-md">
        <div className="mb-6 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[3px] text-[#8C3B2E]">Chengdu Journeys</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight">Create the Owner account</h1>
          <p className="mt-1 text-sm text-stone-500">This page only works while no users exist.</p>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
          {err ? <Notice tone="red">{err}</Notice> : null}
          {!hasToken ? (
            <div className="space-y-3 text-sm text-stone-600">
              <Notice tone="amber">
                For safety, web setup requires the environment variable <code className="rounded bg-stone-100 px-1">OPS_SETUP_TOKEN</code> to be
                set on this server.
              </Notice>
              <p>Two options:</p>
              <ol className="list-decimal space-y-2 pl-5">
                <li>
                  Set <code className="rounded bg-stone-100 px-1">OPS_SETUP_TOKEN</code> in your environment, reload this page and enter the
                  token below.
                </li>
                <li>
                  Or run this command on the server (works without the token):
                  <pre className="mt-1 overflow-x-auto rounded-lg bg-stone-900 p-3 text-xs text-stone-100">npm run ops:create-owner -- you@example.com &quot;your-strong-password&quot; &quot;Your Name&quot;</pre>
                </li>
              </ol>
              <Link href="/ops/login" className="text-sm font-medium text-[#8C3B2E] hover:underline">
                ← Back to sign in
              </Link>
            </div>
          ) : (
            <form action={setupOwnerAction} className="space-y-4">
              <label className="block">
                <span className={labelCls}>Setup token (OPS_SETUP_TOKEN)</span>
                <input name="token" type="password" required className={inputCls} autoComplete="off" />
              </label>
              <label className="block">
                <span className={labelCls}>Your name</span>
                <input name="name" type="text" required className={inputCls} />
              </label>
              <label className="block">
                <span className={labelCls}>Email</span>
                <input name="email" type="email" required className={inputCls} />
              </label>
              <label className="block">
                <span className={labelCls}>Password (at least 10 characters)</span>
                <input name="password" type="password" required minLength={10} className={inputCls} autoComplete="new-password" />
              </label>
              <button type="submit" className={btnPrimary + ' w-full'}>
                Create Owner account
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
