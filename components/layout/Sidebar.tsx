'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Sparkles,
  BookOpen,
  CircleUser,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

interface SidebarProps {
  locale: string;
  showAngol: boolean;
}

export function Sidebar({ locale, showAngol }: SidebarProps) {
  const t = useTranslations('nav');
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const router = useRouter();

  const links = [
    { href: `/${locale}`, label: t('dashboard'), icon: LayoutDashboard },
    { href: `/${locale}/modules/magia`, label: t('magia'), icon: Sparkles },
    ...(showAngol ? [{ href: `/${locale}/modules/angol`, label: t('angol'), icon: BookOpen }] : []),
    { href: `/${locale}/profile`, label: t('profile'), icon: CircleUser },
  ];

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push(`/${locale}/auth/login`);
    router.refresh();
  }

  return (
    <aside
      className="hidden md:flex flex-col h-screen sticky top-0 transition-all duration-200"
      style={{
        width: collapsed ? '64px' : '220px',
        background: 'var(--bg-surface)',
        borderRight: '1px solid rgba(124, 58, 237, 0.12)',
        flexShrink: 0,
      }}
    >
      {/* Logo */}
      <div
        className="flex items-center justify-between px-4 py-5"
        style={{ borderBottom: '1px solid rgba(124, 58, 237, 0.1)' }}
      >
        {!collapsed && (
          <span
            style={{
              fontFamily: 'Cinzel, serif',
              fontSize: '0.95rem',
              letterSpacing: '0.12em',
              fontWeight: 600,
              color: 'var(--gold-core)',
            }}
          >
            ✦ QUINTESSENCE
          </span>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1.5 rounded-lg transition-colors flex-shrink-0"
          style={{ color: 'var(--text-muted)' }}
          onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text-primary)')}
          onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
          aria-label="Toggle sidebar"
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      {/* Nav links */}
      <nav className="flex-1 py-4 space-y-0.5 px-2">
        {links.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || (href !== `/${locale}` && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-3 py-2.5 rounded-lg transition-all relative overflow-hidden"
              style={{
                padding: collapsed ? '10px 20px' : '10px 12px',
                color: active ? 'var(--violet-glow)' : 'var(--text-secondary)',
                background: active ? 'rgba(124, 58, 237, 0.08)' : 'transparent',
              }}
              onMouseEnter={(e) => {
                if (!active) e.currentTarget.style.color = 'var(--text-primary)';
                if (!active) e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
              }}
              onMouseLeave={(e) => {
                if (!active) e.currentTarget.style.color = 'var(--text-secondary)';
                if (!active) e.currentTarget.style.background = 'transparent';
              }}
            >
              {/* Active indicator bar */}
              {active && (
                <span
                  className="absolute left-0 top-1 bottom-1"
                  style={{
                    width: '3px',
                    background: 'var(--violet-core)',
                    borderRadius: '0 2px 2px 0',
                  }}
                />
              )}
              <Icon
                size={18}
                strokeWidth={1.5}
                style={{ flexShrink: 0, marginLeft: active ? '6px' : '3px' }}
              />
              {!collapsed && (
                <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>{label}</span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="px-2 pb-4" style={{ borderTop: '1px solid rgba(124, 58, 237, 0.08)' }}>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full py-2.5 rounded-lg transition-colors"
          style={{
            padding: collapsed ? '10px 20px' : '10px 12px',
            color: 'var(--text-muted)',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--error)')}
          onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
        >
          <LogOut size={18} strokeWidth={1.5} style={{ flexShrink: 0, marginLeft: '3px' }} />
          {!collapsed && (
            <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>Kijelentkezés</span>
          )}
        </button>
      </div>
    </aside>
  );
}
