'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface RegisterFormProps {
  locale: string;
}

export function RegisterForm({ locale }: RegisterFormProps) {
  const t = useTranslations('auth');
  const router = useRouter();
  const [form, setForm] = useState({ name: '', username: '', email: '', password: '', inviteCode: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  function update(field: string, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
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

    // Server action via API route for invite validation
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

  const inputCls = 'bg-[#0f0f1a] border-[#2d2d3f] text-white';

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-1.5">
        <Label className="text-slate-300">{t('name')}</Label>
        <Input value={form.name} onChange={(e) => update('name', e.target.value)} required className={inputCls} />
      </div>
      <div className="space-y-1.5">
        <Label className="text-slate-300">{t('username')}</Label>
        <Input value={form.username} onChange={(e) => update('username', e.target.value)} required pattern="[a-z0-9_-]+" className={inputCls} />
      </div>
      <div className="space-y-1.5">
        <Label className="text-slate-300">{t('email')}</Label>
        <Input type="email" value={form.email} onChange={(e) => update('email', e.target.value)} required className={inputCls} />
      </div>
      <div className="space-y-1.5">
        <Label className="text-slate-300">{t('password')}</Label>
        <Input type="password" value={form.password} onChange={(e) => update('password', e.target.value)} required minLength={8} className={inputCls} />
      </div>
      <div className="space-y-1.5">
        <Label className="text-slate-300">{t('inviteCode')}</Label>
        <Input value={form.inviteCode} onChange={(e) => update('inviteCode', e.target.value)} required className={inputCls} />
      </div>
      {error && <p className="text-red-400 text-sm">{error}</p>}
      <Button type="submit" disabled={loading} className="w-full bg-violet-600 hover:bg-violet-700 text-white">
        {loading ? '...' : t('registerButton')}
      </Button>
    </form>
  );
}
