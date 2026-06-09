'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Switch } from '@/components/ui/switch';
import { PushToggle } from '@/components/push/PushToggle';

const LANGUAGES = [
  { value: 'hu', flag: '🇭🇺', label: 'Magyar' },
  { value: 'en', flag: '🇬🇧', label: 'English' },
  { value: 'de', flag: '🇩🇪', label: 'Deutsch' },
  { value: 'es', flag: '🇪🇸', label: 'Español' },
  { value: 'it', flag: '🇮🇹', label: 'Italiano' },
];

interface Profile {
  id: string;
  name: string;
  username: string;
  preferred_language: string;
  push_enabled: boolean;
  push_magia_reminders: boolean;
  push_angol_reminders: boolean;
}

interface ProfileFormProps {
  profile: Profile;
  email: string;
  locale: string;
}

const sectionStyle: React.CSSProperties = {
  background: 'var(--bg-surface)',
  border: '1px solid rgba(124, 58, 237, 0.12)',
  borderRadius: '12px',
  overflow: 'hidden',
};

const sectionHeaderStyle: React.CSSProperties = {
  padding: '12px 20px',
  borderBottom: '1px solid rgba(124, 58, 237, 0.08)',
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
};

const sectionTitleStyle: React.CSSProperties = {
  fontFamily: 'Cinzel, serif',
  fontSize: '0.875rem',
  fontWeight: 600,
  letterSpacing: '0.04em',
  color: 'var(--text-primary)',
};

const labelStyle: React.CSSProperties = {
  color: 'var(--text-secondary)',
  fontSize: '0.8125rem',
  fontWeight: 500,
  display: 'block',
  marginBottom: '6px',
};

const inputStyle: React.CSSProperties = {
  background: 'var(--bg-base)',
  border: '1px solid rgba(124, 58, 237, 0.2)',
  borderRadius: '8px',
  padding: '10px 14px',
  color: 'var(--text-primary)',
  fontSize: '0.9375rem',
  width: '100%',
  outline: 'none',
};

export function ProfileForm({ profile, email, locale }: ProfileFormProps) {
  const t = useTranslations('profile');
  const router = useRouter();
  const [name, setName] = useState(profile.name);
  const [lang, setLang] = useState(profile.preferred_language);
  const [pushMagia, setPushMagia] = useState(profile.push_magia_reminders);
  const [pushAngol, setPushAngol] = useState(profile.push_angol_reminders);
  const [newPassword, setNewPassword] = useState('');
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSave() {
    setLoading(true);
    const supabase = createClient();
    await supabase.from('profiles').update({
      name,
      preferred_language: lang,
      push_magia_reminders: pushMagia,
      push_angol_reminders: pushAngol,
    }).eq('id', profile.id);

    if (newPassword.length >= 8) {
      await supabase.auth.updateUser({ password: newPassword });
      setNewPassword('');
    }

    setSaved(true);
    setLoading(false);
    setTimeout(() => setSaved(false), 2000);

    if (lang !== locale) {
      router.push(`/${lang}/profile`);
    } else {
      router.refresh();
    }
  }

  return (
    <div className="space-y-5">
      {/* Personal data */}
      <div style={sectionStyle}>
        <div style={sectionHeaderStyle}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--violet-core)', display: 'inline-block', flexShrink: 0 }} />
          <span style={sectionTitleStyle}>{t('personalData')}</span>
        </div>
        <div style={{ padding: '20px' }} className="space-y-4">
          <div>
            <label style={labelStyle}>Teljes név</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={inputStyle}
              onFocus={(e) => { e.target.style.borderColor = 'var(--violet-mid)'; e.target.style.boxShadow = '0 0 0 3px rgba(124,58,237,0.12)'; }}
              onBlur={(e) => { e.target.style.borderColor = 'rgba(124, 58, 237, 0.2)'; e.target.style.boxShadow = 'none'; }}
            />
          </div>
          <div>
            <label style={labelStyle}>
              Felhasználónév <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>({t('notModifiable')})</span>
            </label>
            <input
              value={profile.username}
              disabled
              style={{ ...inputStyle, opacity: 0.5, fontFamily: 'JetBrains Mono, monospace', cursor: 'not-allowed' }}
            />
          </div>
          <div>
            <label style={labelStyle}>
              Email <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>({t('notModifiable')})</span>
            </label>
            <input
              value={email}
              disabled
              style={{ ...inputStyle, opacity: 0.5, cursor: 'not-allowed' }}
            />
          </div>
        </div>
      </div>

      {/* Language */}
      <div style={sectionStyle}>
        <div style={sectionHeaderStyle}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--gold-core)', display: 'inline-block', flexShrink: 0 }} />
          <span style={sectionTitleStyle}>{t('display')}</span>
        </div>
        <div style={{ padding: '20px' }}>
          <label style={labelStyle}>{t('preferredLanguage')}</label>
          <div className="flex flex-wrap gap-2">
            {LANGUAGES.map((l) => (
              <button
                key={l.value}
                onClick={() => setLang(l.value)}
                style={{
                  padding: '8px 14px',
                  borderRadius: '8px',
                  border: `1px solid ${lang === l.value ? 'var(--violet-core)' : 'rgba(124, 58, 237, 0.15)'}`,
                  background: lang === l.value ? 'rgba(124, 58, 237, 0.12)' : 'var(--bg-base)',
                  color: lang === l.value ? 'var(--violet-glow)' : 'var(--text-secondary)',
                  fontSize: '0.875rem',
                  fontWeight: lang === l.value ? 500 : 400,
                  cursor: 'pointer',
                  transition: 'all 0.15s',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <span>{l.flag}</span>
                <span>{l.label}</span>
              </button>
            ))}
          </div>
          {lang !== 'hu' && (
            <p style={{ marginTop: '10px', fontSize: '0.8125rem', color: 'var(--gold-core)' }}>
              A Kreatív Angol modul csak magyar nyelven érhető el.
            </p>
          )}
        </div>
      </div>

      {/* Push notifications */}
      <div style={sectionStyle}>
        <div style={sectionHeaderStyle}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--violet-glow)', display: 'inline-block', flexShrink: 0 }} />
          <span style={sectionTitleStyle}>{t('pushNotifications')}</span>
        </div>
        <div style={{ padding: '20px' }} className="space-y-4">
          <PushToggle userId={profile.id} pushEnabled={profile.push_enabled} />
          {profile.push_enabled && (
            <>
              <div style={{ height: '1px', background: 'rgba(124, 58, 237, 0.08)' }} />
              <div className="flex items-center justify-between">
                <label style={{ ...labelStyle, marginBottom: 0 }}>{t('magiaReminder')}</label>
                <Switch checked={pushMagia} onCheckedChange={setPushMagia} />
              </div>
              <div className="flex items-center justify-between">
                <label style={{ ...labelStyle, marginBottom: 0 }}>{t('anglolReminder')}</label>
                <Switch checked={pushAngol} onCheckedChange={setPushAngol} />
              </div>
            </>
          )}
        </div>
      </div>

      {/* Password */}
      <div style={sectionStyle}>
        <div style={sectionHeaderStyle}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--text-muted)', display: 'inline-block', flexShrink: 0 }} />
          <span style={sectionTitleStyle}>{t('changePassword')}</span>
        </div>
        <div style={{ padding: '20px' }}>
          <label style={labelStyle}>{t('newPassword')}</label>
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            minLength={8}
            placeholder="Min. 8 karakter"
            style={inputStyle}
            onFocus={(e) => { e.target.style.borderColor = 'var(--violet-mid)'; e.target.style.boxShadow = '0 0 0 3px rgba(124,58,237,0.12)'; }}
            onBlur={(e) => { e.target.style.borderColor = 'rgba(124, 58, 237, 0.2)'; e.target.style.boxShadow = 'none'; }}
          />
        </div>
      </div>

      <button
        onClick={handleSave}
        disabled={loading}
        className="btn-primary w-full"
      >
        {saved ? t('saved') : loading ? '...' : t('save')}
      </button>
    </div>
  );
}
