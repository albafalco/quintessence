import { createClient } from '@/lib/supabase/server';
import { redirect, notFound } from 'next/navigation';
import { MAGIA_FOKOZATOK } from '@/lib/magia-data';
import { Sidebar } from '@/components/layout/Sidebar';
import { MobileNav } from '@/components/layout/MobileNav';
import { Navbar } from '@/components/layout/Navbar';
import { FokozatTabs } from './FokozatTabs';

export async function generateStaticParams() {
  return MAGIA_FOKOZATOK.map((f) => ({ id: String(f.id) }));
}

export default async function FokozatPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  const fokozatId = parseInt(id);

  const fokozat = MAGIA_FOKOZATOK.find((f) => f.id === fokozatId);
  if (!fokozat) notFound();

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect(`/${locale}/auth/login`);

  const { data: profile } = await supabase.from('profiles').select('preferred_language').eq('id', user.id).single();
  const showAngol = profile?.preferred_language === 'hu';

  const { data: progress } = await supabase
    .from('magia_progress')
    .select('*')
    .eq('user_id', user.id)
    .eq('fokozat', fokozatId);

  const { data: journal } = await supabase
    .from('magia_journal')
    .select('*')
    .eq('user_id', user.id)
    .eq('fokozat', fokozatId)
    .order('entry_date', { ascending: false });

  return (
    <div className="flex min-h-screen">
      <Sidebar locale={locale} showAngol={showAngol} />
      <div className="flex-1 flex flex-col">
        <Navbar locale={locale} />
        <main className="flex-1 p-4 md:p-8 pb-24 md:pb-8">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <a href={`/${locale}/modules/magia`} className="text-slate-400 hover:text-white text-sm">← Vissza</a>
              <span className="text-slate-600">/</span>
              <h1 className="text-xl font-heading font-bold text-white">
                {fokozat.icon} {fokozat.rovidcim} — {fokozat.cim}
              </h1>
            </div>
            <FokozatTabs
              fokozat={fokozat}
              userId={user.id}
              progress={progress ?? []}
              journal={journal ?? []}
              locale={locale}
            />
          </div>
        </main>
        <MobileNav locale={locale} showAngol={showAngol} />
      </div>
    </div>
  );
}
