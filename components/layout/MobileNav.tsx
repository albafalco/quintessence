'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';

interface MobileNavProps {
  locale: string;
  showAngol: boolean;
}

export function MobileNav({ locale, showAngol }: MobileNavProps) {
  const t = useTranslations('nav');
  const pathname = usePathname();

  const links = [
    { href: `/${locale}`, label: t('dashboard'), icon: '🏠' },
    { href: `/${locale}/modules/magia`, label: t('magia'), icon: '🔮' },
    ...(showAngol ? [{ href: `/${locale}/modules/angol`, label: t('angol'), icon: '🇬🇧' }] : []),
    { href: `/${locale}/profile`, label: t('profile'), icon: '👤' },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-[#1e1e2e] border-t border-[#2d2d3f] z-50">
      <div className="flex justify-around py-2">
        {links.map(({ href, label, icon }) => {
          const active = pathname === href || (href !== `/${locale}` && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 ${
                active ? 'text-violet-400' : 'text-slate-400'
              }`}
            >
              <span className="text-2xl">{icon}</span>
              <span className="text-[10px]">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
