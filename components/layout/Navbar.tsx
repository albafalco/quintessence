import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { getTranslations } from 'next-intl/server';

interface NavbarProps {
  locale: string;
}

export async function Navbar({ locale }: NavbarProps) {
  const t = await getTranslations('auth');
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  async function logout() {
    'use server';
    const sb = await createClient();
    await sb.auth.signOut();
    redirect(`/${locale}/auth/login`);
  }

  return (
    <header className="bg-[#1e1e2e] border-b border-[#2d2d3f] px-4 py-3 flex items-center justify-between md:hidden">
      <span className="font-heading font-bold text-violet-400">Quintessence</span>
      {user && (
        <form action={logout}>
          <button
            type="submit"
            className="text-sm text-slate-400 hover:text-white"
          >
            {t('logout')}
          </button>
        </form>
      )}
    </header>
  );
}
