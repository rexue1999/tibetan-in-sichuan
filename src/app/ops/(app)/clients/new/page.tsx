import Link from 'next/link';
import { redirect } from 'next/navigation';
import { requireUser } from '@/lib/ops/auth';
import { getUserMap } from '@/lib/ops/data';
import { can } from '@/lib/ops/constants';
import { createClientAction } from '@/app/ops/_actions/clients';
import { ClientFields } from '@/app/ops/_components/client-fields';
import { Card, Notice, PageHeader, btnPrimary, btnSecondary } from '@/app/ops/_components/ui';

export const metadata = { title: 'New client' };
export const dynamic = 'force-dynamic';

export default async function NewClientPage({ searchParams }: { searchParams: { error?: string } }) {
  const user = await requireUser();
  if (!can(user.role, 'clients.create')) redirect('/ops/clients');
  const users = await getUserMap();
  const assignOptions = Array.from(users.entries()).map(([id, u]) => ({ id, name: u.name, role: u.role }));

  return (
    <>
      <PageHeader
        title="New client"
        subtitle="Log a new inquiry · 录入新询盘"
        actions={
          <Link href="/ops/clients" className={btnSecondary}>
            ← Back to clients
          </Link>
        }
      />
      {searchParams.error === 'name' ? <Notice tone="red">Client name is required.</Notice> : null}
      <Card>
        <form action={createClientAction} className="space-y-4">
          <ClientFields assignOptions={can(user.role, 'clients.assign') ? assignOptions : undefined} />
          {!can(user.role, 'clients.assign') ? <input type="hidden" name="assigned_to" value={user.id} /> : null}
          <div className="flex flex-wrap items-center gap-2 border-t border-stone-100 pt-4">
            <button type="submit" className={btnPrimary}>
              Create client
            </button>
            <Link href="/ops/clients" className={btnSecondary}>
              Cancel
            </Link>
            <span className="text-xs text-stone-400">After saving, possible duplicate clients are flagged automatically.</span>
          </div>
        </form>
      </Card>
    </>
  );
}
