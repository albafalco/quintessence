'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { PushToggle } from '@/components/push/PushToggle';

const LANGUAGES = [
  { value: 'hu', label: 'Magyar' },
  { value: 'en', label: 'English' },
  { value: 'de', label: 'Deutsch' },
  { value: 'es', label: 'Español' },
  { value: 'it', label: 'Italiano' },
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

    // Redirect to new locale if changed
    if (lang !== locale) {
      router.push(`/${lang}/profile`);
    } else {
      router.refresh();
    }
  }

  const inputCls = 'bg-[#0f0f1a] border-[#2d2d3f] text-white';

  return (
    <div className="space-y-6">
      {/* Személyes adatok */}
      <div className="bg-[#1e1e2e] rounded-2xl p-6 border border-[#2d2d3f] space-y-4">
        <h2 className="font-heading font-semibold text-white">{t('personalData')}</h2>
        <div className="space-y-1.5">
          <Label className="text-slate-300">{t('title') === 'Profil' ? 'Teljes név' : 'Full name'}</Label>
          <Input value={name} onChange={(e) => setName(e.target.value)} className={inputCls} />
        </div>
        <div className="space-y-1.5">
          <Label className="text-slate-400">Felhasználónév <span className="text-xs">({t('notModifiable')})</span></Label>
          <Input value={profile.username} disabled className={`${inputCls} opacity-50`} />
        </div>
        <div className="space-y-1.5">
          <Label className="text-slate-400">Email <span className="text-xs">({t('notModifiable')})</span></Label>
          <Input value={email} disabled className={`${inputCls} opacity-50`} />
        </div>
      </div>

      {/* Megjelenítés */}
      <div className="bg-[#1e1e2e] rounded-2xl p-6 border border-[#2d2d3f] space-y-4">
        <h2 className="font-heading font-semibold text-white">{t('display')}</h2>
        <div className="space-y-1.5">
          <Label className="text-slate-300">{t('preferredLanguage')}</Label>
          <Select value={lang} onValueChange={(v) => { if (v) setLang(v); }}>
            <SelectTrigger className={inputCls}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-[#1e1e2e] border-[#2d2d3f]">
              {LANGUAGES.map((l) => (
                <SelectItem key={l.value} value={l.value} className="text-white hover:bg-[#2d2d3f]">
                  {l.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {lang !== 'hu' && (
            <p className="text-xs text-amber-400">A Kreatív Angol modul csak magyar nyelven érhető el.</p>
          )}
        </div>
      </div>

      {/* Push értesítések */}
      <div className="bg-[#1e1e2e] rounded-2xl p-6 border border-[#2d2d3f] space-y-4">
        <h2 className="font-heading font-semibold text-white">{t('pushNotifications')}</h2>
        <PushToggle userId={profile.id} pushEnabled={profile.push_enabled} />
        {profile.push_enabled && (
          <>
            <Separator className="bg-[#2d2d3f]" />
            <div className="flex items-center justify-between">
              <Label className="text-slate-300">{t('magiaReminder')}</Label>
              <Switch checked={pushMagia} onCheckedChange={setPushMagia} />
            </div>
            <div className="flex items-center justify-between">
              <Label className="text-slate-300">{t('anglolReminder')}</Label>
              <Switch checked={pushAngol} onCheckedChange={setPushAngol} />
            </div>
          </>
        )}
      </div>

      {/* Jelszó */}
      <div className="bg-[#1e1e2e] rounded-2xl p-6 border border-[#2d2d3f] space-y-4">
        <h2 className="font-heading font-semibold text-white">{t('changePassword')}</h2>
        <div className="space-y-1.5">
          <Label className="text-slate-300">{t('newPassword')}</Label>
          <Input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            minLength={8}
            placeholder="Min. 8 karakter"
            className={inputCls}
          />
        </div>
      </div>

      <Button
        onClick={handleSave}
        disabled={loading}
        className="w-full bg-violet-600 hover:bg-violet-700 text-white"
      >
        {saved ? t('saved') : loading ? '...' : t('save')}
      </Button>
    </div>
  );
}
