'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { Key } from 'lucide-react';

interface RegisterFormProps {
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

export function RegisterForm({ locale }: RegisterFormProps) {
  const t = useTranslations('auth');
  const router = useRouter();
  const [form, setForm] = useState({ name: '', username: '', email: '', password: '', inviteCode: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  function update(field: string, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
  }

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

    if (form.password.length < 8) {
      setError(t('passwordMin'));
      setLoading(false);
      return;
    }

    if (!/^[a-z0-9_-]+$/.test(form.username)) {
      setError(t('usernameFormat'));
      setLoading(false);
      return;
    }

    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.error || t('invalidCode'));
      setLoading(false);
    } else {
      router.push(`/${locale}`);
      router.refresh();
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label style={labelStyle}>{t('name')}</label>
        <input
          value={form.name}
          onChange={(e) => update('name', e.target.value)}
          required
          style={inputStyle}
          onFocus={handleFocus}
          onBlur={handleBlur}
        />
      </div>
      <div>
        <label style={labelStyle}>{t('username')}</label>
        <input
          value={form.username}
          onChange={(e) => update('username', e.target.value)}
          required
          pattern="[a-z0-9_-]+"
          placeholder="csak kisbetű, szám, - és _"
          style={{ ...inputStyle, fontFamily: 'JetBrains Mono, monospace' }}
          onFocus={handleFocus}
          onBlur={handleBlur}
        />
      </div>
      <div>
        <label style={labelStyle}>{t('email')}</label>
        <input
          type="email"
          value={form.email}
          onChange={(e) => update('email', e.target.value)}
          required
          style={inputStyle}
          onFocus={handleFocus}
          onBlur={handleBlur}
        />
      </div>
      <div>
        <label style={labelStyle}>{t('password')}</label>
        <input
          type="password"
          value={form.password}
          onChange={(e) => update('password', e.target.value)}
          required
          minLength={8}
          style={inputStyle}
          onFocus={handleFocus}
          onBlur={handleBlur}
        />
      </div>
      <div>
        <label style={labelStyle}>{t('inviteCode')}</label>
        <div style={{ position: 'relative' }}>
          <Key
            size={16}
            style={{
              position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)',
              color: 'var(--gold-mid)', pointerEvents: 'none',
            }}
          />
          <input
            value={form.inviteCode}
            onChange={(e) => update('inviteCode', e.target.value.toUpperCase())}
            required
            style={{
              ...inputStyle,
              paddingLeft: '38px',
              fontFamily: 'JetBrains Mono, monospace',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
            onFocus={handleFocus}
            onBlur={handleBlur}
          />
        </div>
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
        {loading ? '...' : t('registerButton')}
      </button>
    </form>
  );
}
