import { NextRequest, NextResponse } from 'next/server';
import { createServiceClient, createClient } from '@/lib/supabase/server';

export async function POST(request: NextRequest) {
  const { name, username, email, password, inviteCode } = await request.json();

  console.log('[register] inviteCode received:', inviteCode);
  console.log('[register] SUPABASE_URL:', process.env.NEXT_PUBLIC_SUPABASE_URL?.substring(0, 30));
  console.log('[register] SERVICE_KEY prefix:', process.env.SUPABASE_SERVICE_ROLE_KEY?.substring(0, 20));

  // Use service role to check invite codes (bypasses RLS)
  const serviceSupabase = await createServiceClient();

  const { data: invite, error: inviteError } = await serviceSupabase
    .from('invite_codes')
    .select('*')
    .eq('code', inviteCode)
    .eq('is_used', false)
    .single();

  console.log('[register] invite:', JSON.stringify(invite));
  console.log('[register] inviteError:', JSON.stringify(inviteError));

  if (inviteError || !invite) {
    return NextResponse.json({ error: 'Érvénytelen vagy már használt meghívókód', debug: inviteError?.message }, { status: 400 });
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
