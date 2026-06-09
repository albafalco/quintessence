import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { ModuleCard } from '@/components/dashboard/ModuleCard';
import { Sidebar } from '@/components/layout/Sidebar';
import { MobileNav } from '@/components/layout/MobileNav';
import { Navbar } from '@/components/layout/Navbar';

export default async function DashboardPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect(`/${locale}/auth/login`);

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single();

  if (!profile) redirect(`/${locale}/auth/login`);

  const t = await getTranslations('dashboard');

  // Mágia progress
  const { data: magiaProgress } = await supabase
    .from('magia_progress')
    .select('fokozat, completed')
    .eq('user_id', user.id)
    .eq('completed', true)
    .order('fokozat', { ascending: false });

  // Angol progress
  const { data: anglolUnlocks } = await supabase
    .from('angol_section_unlocks')
    .select('section_id')
    .eq('user_id', user.id)
    .eq('lesson_id', 1);

  const currentFokozat = magiaProgress && magiaProgress.length > 0
    ? Math.max(...magiaProgress.map((p) => p.fokozat))
    : 1;

  const showAngol = profile.preferred_language === 'hu';

  const today = new Date().toLocaleDateString(locale, {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });

  return (
    <div className="flex min-h-screen">
      <Sidebar locale={locale} showAngol={showAngol} />
      <div className="flex-1 flex flex-col">
        <Navbar locale={locale} />
        <main className="flex-1 p-4 md:p-8 pb-24 md:pb-8">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <h1 className="text-2xl md:text-3xl font-heading font-bold text-white mb-1">
                {t('greeting', { name: profile.name })}
              </h1>
              <p className="text-slate-400 capitalize">{today}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <ModuleCard
                icon="🔮"
                title="Mágia"
                subtitle={`Fokozat: ${currentFokozat}/10`}
                href={`/${locale}/modules/magia`}
                progress={(magiaProgress?.length ?? 0)}
                progressLabel={`${magiaProgress?.length ?? 0} elvégzett gyakorlat`}
                accentColor="#7c3aed"
              />
              {showAngol && (
                <ModuleCard
                  icon="🇬🇧"
                  title="Kreatív Angol"
                  subtitle="1. Lecke"
                  href={`/${locale}/modules/angol`}
                  progress={(anglolUnlocks?.length ?? 0) * 5}
                  progressLabel={`${anglolUnlocks?.length ?? 0} szakasz feloldva`}
                  accentColor="#f59e0b"
                />
              )}
            </div>
          </div>
        </main>
        <MobileNav locale={locale} showAngol={showAngol} />
      </div>
    </div>
  );
}
