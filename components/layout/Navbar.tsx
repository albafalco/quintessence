import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

interface NavbarProps {
  locale: string;
}

export async function Navbar({ locale }: NavbarProps) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  async function logout() {
    'use server';
    const sb = await createClient();
    await sb.auth.signOut();
    redirect(`/${locale}/auth/login`);
  }

  return (
    <header
      className="md:hidden flex items-center justify-between px-4 py-3"
      style={{
        background: 'var(--bg-surface)',
        borderBottom: '1px solid rgba(124, 58, 237, 0.1)',
      }}
    >
      <span
        style={{
          fontFamily: 'Cinzel, serif',
          fontSize: '0.9rem',
          letterSpacing: '0.1em',
          fontWeight: 600,
          color: 'var(--gold-core)',
        }}
      >
        ✦ QUINTESSENCE ✦
      </span>
      {user && (
        <form action={logout}>
          <button
            type="submit"
            style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text-primary)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
          >
            Kilépés
          </button>
        </form>
      )}
    </header>
  );
}
