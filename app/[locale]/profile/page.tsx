import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { Sidebar } from '@/components/layout/Sidebar';
import { MobileNav } from '@/components/layout/MobileNav';
import { Navbar } from '@/components/layout/Navbar';
import { ProfileForm } from './ProfileForm';

export default async function ProfilePage({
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

  const t = await getTranslations('profile');
  const showAngol = profile.preferred_language === 'hu';

  return (
    <div className="flex min-h-screen">
      <Sidebar locale={locale} showAngol={showAngol} />
      <div className="flex-1 flex flex-col">
        <Navbar locale={locale} />
        <main className="flex-1 p-4 md:p-8 pb-24 md:pb-8">
          <div className="max-w-2xl mx-auto">
            <h1 className="text-2xl font-heading font-bold text-white mb-6">{t('title')}</h1>
            <ProfileForm profile={profile} email={user.email ?? ''} locale={locale} />
          </div>
        </main>
        <MobileNav locale={locale} showAngol={showAngol} />
      </div>
    </div>
  );
}
