'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

interface SidebarProps {
  locale: string;
  showAngol: boolean;
}

export function Sidebar({ locale, showAngol }: SidebarProps) {
  const t = useTranslations('nav');
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  const links = [
    { href: `/${locale}`, label: t('dashboard'), icon: '🏠' },
    { href: `/${locale}/modules/magia`, label: t('magia'), icon: '🔮' },
    ...(showAngol ? [{ href: `/${locale}/modules/angol`, label: t('angol'), icon: '🇬🇧' }] : []),
    { href: `/${locale}/profile`, label: t('profile'), icon: '👤' },
  ];

  return (
    <aside
      className={`hidden md:flex flex-col h-screen sticky top-0 bg-[#1e1e2e] border-r border-[#2d2d3f] transition-all duration-300 ${
        collapsed ? 'w-16' : 'w-56'
      }`}
    >
      <div className="flex items-center justify-between px-4 py-5 border-b border-[#2d2d3f]">
        {!collapsed && (
          <span className="font-heading font-bold text-lg text-violet-400">Quintessence</span>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1 rounded text-slate-400 hover:text-white"
          aria-label="Toggle sidebar"
        >
          {collapsed ? '→' : '←'}
        </button>
      </div>
      <nav className="flex-1 py-4 space-y-1 px-2">
        {links.map(({ href, label, icon }) => {
          const active = pathname === href || (href !== `/${locale}` && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                active
                  ? 'bg-violet-600/20 text-violet-300'
                  : 'text-slate-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <span className="text-xl">{icon}</span>
              {!collapsed && <span className="text-sm font-medium">{label}</span>}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
