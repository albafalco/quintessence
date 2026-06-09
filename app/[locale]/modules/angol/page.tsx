import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { Sidebar } from '@/components/layout/Sidebar';
import { MobileNav } from '@/components/layout/MobileNav';
import { Navbar } from '@/components/layout/Navbar';
import Link from 'next/link';

const SECTION_NAMES: Record<number, string> = {
  0: 'Szólap',
  1: 'Szólap Magyarázat',
  2: 'Nyelvtan I.',
  5: 'Gyakorló A',
  6: 'Határozatlan Névelő',
  7: 'Határozott Névelő',
  8: 'Mutató Névmások',
  9: 'Birtokos Névmások',
  10: 'Egyéb Kapcsolások',
  11: 'Mondatrész Vegyes',
  12: 'Mondat Ez+Egyéb',
  13: 'Mondat Ez+ABC',
  14: 'Mondat Ő+Egyéb',
  15: 'Mondat Ő+ABC',
  16: 'Mondat ABC+Egyéb',
  17: 'Mondat ABC+ABC',
  18: 'Mondat Vegyes',
};

const ALL_SECTIONS = [0, 1, 2, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18];

export default async function AnglolPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (locale !== 'hu') redirect(`/${locale}`);

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect(`/${locale}/auth/login`);

  const { data: profile } = await supabase.from('profiles').select('preferred_language').eq('id', user.id).single();
  if (profile?.preferred_language !== 'hu') redirect(`/${locale}`);

  const { data: unlocks } = await supabase
    .from('angol_section_unlocks')
    .select('section_id')
    .eq('user_id', user.id)
    .eq('lesson_id', 1);

  const unlockedIds = new Set(unlocks?.map((u) => u.section_id) ?? []);

  return (
    <div className="flex min-h-screen">
      <Sidebar locale={locale} showAngol={true} />
      <div className="flex-1 flex flex-col">
        <Navbar locale={locale} />
        <main className="flex-1 p-4 md:p-8 pb-24 md:pb-8">
          <div className="max-w-3xl mx-auto">
            <div className="mb-8">
              <h1 className="text-2xl md:text-3xl font-heading font-bold text-white mb-1">🇬🇧 Kreatív Angol</h1>
              <p className="text-slate-400">1. Lecke</p>
            </div>

            <div className="space-y-2">
              {ALL_SECTIONS.map((sid) => {
                const unlocked = unlockedIds.has(sid);
                const href = `/${locale}/modules/angol/lecke/1/szakasz/${sid}`;
                return (
                  <div
                    key={sid}
                    className={`flex items-center justify-between rounded-xl p-4 border transition-colors ${
                      unlocked
                        ? 'bg-[#1e1e2e] border-[#2d2d3f] hover:border-amber-500/40'
                        : 'bg-[#1e1e2e]/50 border-[#2d2d3f]/50 opacity-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-lg">{unlocked ? '✅' : '🔒'}</span>
                      <div>
                        <p className={`font-medium ${unlocked ? 'text-white' : 'text-slate-500'}`}>
                          {SECTION_NAMES[sid]}
                        </p>
                        <p className="text-xs text-slate-500">Szakasz {sid === 0 || sid === 1 || sid === 2 ? sid : sid}</p>
                      </div>
                    </div>
                    {unlocked ? (
                      <Link
                        href={href}
                        className="text-sm text-amber-400 hover:text-amber-300 font-medium"
                      >
                        Megnyitás →
                      </Link>
                    ) : (
                      <span className="text-xs text-slate-600">Zárolt</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </main>
        <MobileNav locale={locale} showAngol={true} />
      </div>
    </div>
  );
}
