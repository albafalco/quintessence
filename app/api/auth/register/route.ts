import { NextRequest, NextResponse } from 'next/server';
import { createServiceClient, createClient } from '@/lib/supabase/server';

export async function POST(request: NextRequest) {
  const { name, username, email, password, inviteCode } = await request.json();

  // Use service role to check invite codes (bypasses RLS)
  const serviceSupabase = await createServiceClient();

  const { data: invite, error: inviteError } = await serviceSupabase
    .from('invite_codes')
    .select('*')
    .eq('code', inviteCode)
    .eq('is_used', false)
    .single();

  if (inviteError || !invite) {
    return NextResponse.json({ error: 'Érvénytelen vagy már használt meghívókód' }, { status: 400 });
  }

  // Sign up via regular client
  const supabase = await createClient();
  const { data: authData, error: signUpError } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { name, username } },
  });

  if (signUpError || !authData.user) {
    return NextResponse.json({ error: signUpError?.message || 'Regisztráció sikertelen' }, { status: 400 });
  }

  const userId = authData.user.id;

  // Create profile
  await serviceSupabase.from('profiles').insert({
    id: userId,
    name,
    username,
    preferred_language: 'hu',
  });

  // Mark invite as used
  await serviceSupabase
    .from('invite_codes')
    .update({ is_used: true, used_by: userId, used_at: new Date().toISOString() })
    .eq('id', invite.id);

  // Unlock first 3 sections + section 5 for English module
  await serviceSupabase.from('angol_section_unlocks').insert([
    { user_id: userId, lesson_id: 1, section_id: 0 },
    { user_id: userId, lesson_id: 1, section_id: 1 },
    { user_id: userId, lesson_id: 1, section_id: 2 },
    { user_id: userId, lesson_id: 1, section_id: 5 },
  ]);

  return NextResponse.json({ success: true });
}
