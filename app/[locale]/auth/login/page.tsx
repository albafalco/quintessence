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
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{t('login')}</p>
        </div>
        <div className="auth-card p-8">
          <LoginForm locale={locale} />
          <p className="mt-6 text-center" style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            {t('noAccount')}{' '}
            <Link
              href={`/${locale}/auth/register`}
              style={{ color: 'var(--violet-glow)' }}
              onMouseOver={(e) => (e.currentTarget.style.color = 'var(--violet-glow)')}
            >
              {t('register')}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
