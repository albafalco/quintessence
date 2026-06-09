'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { LayoutDashboard, Sparkles, BookOpen, CircleUser } from 'lucide-react';

interface MobileNavProps {
  locale: string;
  showAngol: boolean;
}

export function MobileNav({ locale, showAngol }: MobileNavProps) {
  const t = useTranslations('nav');
  const pathname = usePathname();

  const links = [
    { href: `/${locale}`, label: t('dashboard'), icon: LayoutDashboard },
    { href: `/${locale}/modules/magia`, label: t('magia'), icon: Sparkles },
    ...(showAngol ? [{ href: `/${locale}/modules/angol`, label: t('angol'), icon: BookOpen }] : []),
    { href: `/${locale}/profile`, label: t('profile'), icon: CircleUser },
  ];

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-50"
      style={{
        background: 'rgba(26, 26, 46, 0.92)',
        backdropFilter: 'blur(12px)',
        borderTop: '1px solid rgba(124, 58, 237, 0.15)',
      }}
    >
      <div className="flex justify-around py-2">
        {links.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || (href !== `/${locale}` && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              className="flex flex-col items-center gap-1 px-3 py-1 relative"
              style={{ color: active ? 'var(--violet-glow)' : 'var(--text-muted)' }}
            >
              <Icon size={22} strokeWidth={1.5} />
              <span style={{ fontSize: '10px', fontWeight: 500 }}>{label}</span>
              {active && (
                <span
                  className="absolute bottom-0 left-1/2 -translate-x-1/2"
                  style={{
                    width: '4px',
                    height: '4px',
                    borderRadius: '50%',
                    background: 'var(--violet-core)',
                  }}
                />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
