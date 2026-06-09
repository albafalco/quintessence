import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { MAGIA_FOKOZATOK } from '@/lib/magia-data';
import { Sidebar } from '@/components/layout/Sidebar';
import { MobileNav } from '@/components/layout/MobileNav';
import { Navbar } from '@/components/layout/Navbar';
import { FokozatCard } from '@/components/magia/FokozatCard';

export default async function MagiaPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect(`/${locale}/auth/login`);

  const { data: profile } = await supabase.from('profiles').select('preferred_language').eq('id', user.id).single();
  const showAngol = profile?.preferred_language === 'hu';

  const { data: progress } = await supabase
    .from('magia_progress')
    .select('fokozat, section, completed')
    .eq('user_id', user.id);

  return (
    <div className="flex min-h-screen">
      <Sidebar locale={locale} showAngol={showAngol} />
      <div className="flex-1 flex flex-col">
        <Navbar locale={locale} />
        <main className="flex-1 p-4 md:p-8 pb-24 md:pb-8">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <h1 className="text-2xl md:text-3xl font-heading font-bold text-white mb-1">🔮 Mágia</h1>
              <p className="text-slate-400">Franz Bardon — Az Igazi Beavatás Útja</p>
            </div>
            <div className="space-y-4">
              {MAGIA_FOKOZATOK.map((fokozat) => {
                const szellemTotal = fokozat.szellem.gyakorlatok.length;
                const lelekTotal = fokozat.lelek.gyakorlatok.length;
                const testTotal = fokozat.test.gyakorlatok.length;

                const szellemDone = progress?.filter(p => p.fokozat === fokozat.id && p.section === 'szellem' && p.completed).length ?? 0;
                const lelekDone = progress?.filter(p => p.fokozat === fokozat.id && p.section === 'lelek' && p.completed).length ?? 0;
                const testDone = progress?.filter(p => p.fokozat === fokozat.id && p.section === 'test' && p.completed).length ?? 0;

                return (
                  <FokozatCard
                    key={fokozat.id}
                    fokozat={fokozat}
                    locale={locale}
                    szellemDone={szellemDone}
                    szellemTotal={szellemTotal}
                    lelekDone={lelekDone}
                    lelekTotal={lelekTotal}
                    testDone={testDone}
                    testTotal={testTotal}
                  />
                );
              })}
            </div>
          </div>
        </main>
        <MobileNav locale={locale} showAngol={showAngol} />
      </div>
    </div>
  );
}
