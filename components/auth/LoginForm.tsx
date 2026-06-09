'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

interface LoginFormProps {
  locale: string;
}

const labelStyle: React.CSSProperties = { color: 'var(--text-secondary)', fontSize: '0.8125rem', fontWeight: 500, marginBottom: '6px', display: 'block' };
const inputStyle: React.CSSProperties = {
  background: 'var(--bg-base)',
  border: '1px solid rgba(124, 58, 237, 0.2)',
  borderRadius: '8px',
  padding: '10px 14px',
  color: 'var(--text-primary)',
  fontSize: '0.9375rem',
  width: '100%',
  outline: 'none',
  transition: 'border-color 0.15s, box-shadow 0.15s',
};

export function LoginForm({ locale }: LoginFormProps) {
  const t = useTranslations('auth');
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  function handleFocus(e: React.FocusEvent<HTMLInputElement>) {
    e.target.style.borderColor = 'var(--violet-mid)';
    e.target.style.boxShadow = '0 0 0 3px rgba(124, 58, 237, 0.12)';
  }
  function handleBlur(e: React.FocusEvent<HTMLInputElement>) {
    e.target.style.borderColor = 'rgba(124, 58, 237, 0.2)';
    e.target.style.boxShadow = 'none';
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');

    const supabase = createClient();
    const { error: authError } = await supabase.auth.signInWithPassword({ email, password });

    if (authError) {
      setError(authError.message);
      setLoading(false);
    } else {
      router.push(`/${locale}`);
      router.refresh();
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="email" style={labelStyle}>{t('email')}</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={inputStyle}
          onFocus={handleFocus}
          onBlur={handleBlur}
        />
      </div>
      <div>
        <label htmlFor="password" style={labelStyle}>{t('password')}</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={inputStyle}
          onFocus={handleFocus}
          onBlur={handleBlur}
        />
      </div>
      {error && (
        <p style={{ color: 'var(--error)', fontSize: '0.8125rem' }}>{error}</p>
      )}
      <button
        type="submit"
        disabled={loading}
        className="btn-primary w-full"
        style={{ marginTop: '8px' }}
      >
        {loading ? '...' : t('loginButton')}
      </button>
    </form>
  );
}
