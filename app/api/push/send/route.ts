import { NextRequest, NextResponse } from 'next/server';
import { createServiceClient } from '@/lib/supabase/server';
import { sendPushNotification } from '@/lib/push';

export async function GET(request: NextRequest) {
  // Vercel Cron calls this with GET
  const authHeader = request.headers.get('authorization');
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const supabase = await createServiceClient();

  const { data: subs } = await supabase
    .from('push_subscriptions')
    .select('*, profiles!inner(push_enabled, push_magia_reminders, push_angol_reminders)')
    .eq('profiles.push_enabled', true);

  const results = await Promise.allSettled(
    (subs ?? []).map(async (sub) => {
      const profile = (sub as { profiles: { push_magia_reminders: boolean; push_angol_reminders: boolean } }).profiles;
      const notifications = [];

      if (profile.push_magia_reminders) {
        notifications.push(
          sendPushNotification(
            { endpoint: sub.endpoint, p256dh: sub.p256dh, auth: sub.auth },
            { title: 'Quintessence — Mágia', body: 'Ne felejtsd el a napi mágikus gyakorlatod!', url: '/hu/modules/magia' }
          )
        );
      }

      if (profile.push_angol_reminders) {
        notifications.push(
          sendPushNotification(
            { endpoint: sub.endpoint, p256dh: sub.p256dh, auth: sub.auth },
            { title: 'Quintessence — Angol', body: 'Ideje egy kis angol tanulás!', url: '/hu/modules/angol' }
          )
        );
      }

      await Promise.all(notifications);
    })
  );

  const sent = results.filter((r) => r.status === 'fulfilled').length;
  return NextResponse.json({ sent });
}
