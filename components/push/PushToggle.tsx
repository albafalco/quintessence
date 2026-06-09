'use client';

import { useState } from 'react';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { createClient } from '@/lib/supabase/client';

interface PushToggleProps {
  userId: string;
  pushEnabled: boolean;
}

export function PushToggle({ userId, pushEnabled: initialEnabled }: PushToggleProps) {
  const [enabled, setEnabled] = useState(initialEnabled);
  const [loading, setLoading] = useState(false);

  async function togglePush(checked: boolean) {
    setLoading(true);

    if (checked) {
      const permission = await Notification.requestPermission();
      if (permission !== 'granted') {
        setLoading(false);
        return;
      }

      const registration = await navigator.serviceWorker.ready;
      const subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY,
      });

      const { endpoint, keys } = subscription.toJSON() as {
        endpoint: string;
        keys: { p256dh: string; auth: string };
      };

      await fetch('/api/push/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ endpoint, p256dh: keys.p256dh, auth: keys.auth }),
      });
    }

    const supabase = createClient();
    await supabase.from('profiles').update({ push_enabled: checked }).eq('id', userId);

    setEnabled(checked);
    setLoading(false);
  }

  return (
    <div className="flex items-center justify-between">
      <Label className="text-slate-300">Push értesítések engedélyezése</Label>
      <Switch checked={enabled} onCheckedChange={togglePush} disabled={loading} />
    </div>
  );
}
