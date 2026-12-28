'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

type NavItem = { href: string; label: string; zh: string };

export function OpsNav({ items }: { items: NavItem[] }) {
  const pathname = usePathname();
  return (
    <nav className="flex gap-1 overflow-x-auto lg:flex-col lg:gap-0.5 lg:overflow-visible">
      {items.map((item) => {
        const active = item.href === '/ops' ? pathname === '/ops' : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex shrink-0 items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm transition-colors ${
              active ? 'bg-white/10 font-semibold text-white' : 'text-stone-300 hover:bg-white/5 hover:text-white'
            }`}
          >
            <span>{item.zh}</span>
            <span className="hidden text-[10px] text-stone-500 lg:inline">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
