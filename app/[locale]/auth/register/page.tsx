import { RegisterForm } from '@/components/auth/RegisterForm';
import { getTranslations } from 'next-intl/server';
import Link from 'next/link';

export default async function RegisterPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations('auth');

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8 relative overflow-hidden">
      <div className="auth-bg-glow-1" />
      <div className="auth-bg-glow-2" />

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <h1
            style={{
              fontFamily: 'Cinzel, serif',
              fontSize: '1.5rem',
              letterSpacing: '0.1em',
              fontWeight: 600,
              color: 'var(--gold-core)',
              marginBottom: '0.5rem',
            }}
          >
            ✦ QUINTESSENCE ✦
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{t('register')}</p>
        </div>
        <div className="auth-card p-8">
          <RegisterForm locale={locale} />
          <p className="mt-6 text-center" style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            {t('hasAccount')}{' '}
            <Link
              href={`/${locale}/auth/login`}
              style={{ color: 'var(--violet-glow)' }}
            >
              {t('login')}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
