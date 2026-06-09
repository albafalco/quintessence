import { createClient } from '@/lib/supabase/server';
import { redirect, notFound } from 'next/navigation';
import { Sidebar } from '@/components/layout/Sidebar';
import { MobileNav } from '@/components/layout/MobileNav';
import { Navbar } from '@/components/layout/Navbar';
import { SzakazContent } from './SzakazContent';

export default async function SzakazPage({
  params,
}: {
  params: Promise<{ locale: string; id: string; sid: string }>;
}) {
  const { locale, id, sid } = await params;

  if (locale !== 'hu') redirect(`/${locale}`);

  const sectionId = parseInt(sid);
  const lessonId = parseInt(id);

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect(`/${locale}/auth/login`);

  const { data: profile } = await supabase.from('profiles').select('preferred_language').eq('id', user.id).single();
  if (profile?.preferred_language !== 'hu') redirect(`/${locale}`);

  // Check if this section is unlocked
  const { data: unlock } = await supabase
    .from('angol_section_unlocks')
    .select('id')
    .eq('user_id', user.id)
    .eq('lesson_id', lessonId)
    .eq('section_id', sectionId)
    .single();

  if (!unlock) redirect(`/${locale}/modules/angol`);

  // Load card progress
  const { data: cardProgress } = await supabase
    .from('angol_card_progress')
    .select('*')
    .eq('user_id', user.id)
    .eq('lesson_id', lessonId);

  // Load exam results for this section
  const { data: examResults } = await supabase
    .from('angol_exam_results')
    .select('*')
    .eq('user_id', user.id)
    .eq('lesson_id', lessonId)
    .eq('section_id', sectionId)
    .order('taken_at', { ascending: false })
    .limit(5);

  return (
    <div className="flex min-h-screen">
      <Sidebar locale={locale} showAngol={true} />
      <div className="flex-1 flex flex-col">
        <Navbar locale={locale} />
        <main className="flex-1 p-4 md:p-8 pb-24 md:pb-8">
          <div className="max-w-3xl mx-auto">
            <SzakazContent
              sectionId={sectionId}
              lessonId={lessonId}
              locale={locale}
              userId={user.id}
              cardProgress={cardProgress ?? []}
              examResults={examResults ?? []}
            />
          </div>
        </main>
        <MobileNav locale={locale} showAngol={true} />
      </div>
    </div>
  );
}
