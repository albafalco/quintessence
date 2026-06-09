import { LoginForm } from '@/components/auth/LoginForm';
import { getTranslations } from 'next-intl/server';
import Link from 'next/link';

export default async function LoginPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations('auth');

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-heading font-bold text-violet-400 mb-2">Quintessence</h1>
          <p className="text-slate-400">{t('login')}</p>
        </div>
        <div className="bg-[#1e1e2e] rounded-2xl p-8 border border-[#2d2d3f]">
          <LoginForm locale={locale} />
          <p className="mt-6 text-center text-sm text-slate-400">
            {t('noAccount')}{' '}
            <Link href={`/${locale}/auth/register`} className="text-violet-400 hover:text-violet-300">
              {t('register')}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
