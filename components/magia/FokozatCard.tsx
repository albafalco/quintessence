import Link from 'next/link';
import type { Fokozat } from '@/lib/magia-data';

interface FokozatCardProps {
  fokozat: Fokozat;
  locale: string;
  szellemDone: number;
  szellemTotal: number;
  lelekDone: number;
  lelekTotal: number;
  testDone: number;
  testTotal: number;
}

const ACCENT_COLORS: Record<number, string> = {
  1: '#4ade80', 2: '#4ade80', 3: '#4ade80',
  4: '#818cf8', 5: '#818cf8', 6: '#818cf8',
  7: '#f9a8d4', 8: '#f9a8d4', 9: '#f9a8d4',
  10: '#fbbf24',
};

const ROMAN: Record<number, string> = {
  1:'I', 2:'II', 3:'III', 4:'IV', 5:'V',
  6:'VI', 7:'VII', 8:'VIII', 9:'IX', 10:'X',
};

function MiniBar({ done, total, label, color }: { done: number; total: number; label: string; color: string }) {
  const pct = total > 0 ? (done / total) * 100 : 0;
  return (
    <div className="flex-1">
      <div className="flex justify-between mb-1" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
        <span>{label}</span>
        <span style={{ fontFamily: 'JetBrains Mono, monospace' }}>{done}/{total}</span>
      </div>
      <div style={{ height: '3px', background: 'var(--bg-overlay)', borderRadius: '2px' }}>
        <div style={{ height: '3px', borderRadius: '2px', width: `${pct}%`, background: color, transition: 'width 0.3s ease' }} />
      </div>
    </div>
  );
}

export function FokozatCard({
  fokozat, locale,
  szellemDone, szellemTotal,
  lelekDone, lelekTotal,
  testDone, testTotal,
}: FokozatCardProps) {
  const totalDone = szellemDone + lelekDone + testDone;
  const totalAll = szellemTotal + lelekTotal + testTotal;
  const pct = totalAll > 0 ? Math.round((totalDone / totalAll) * 100) : 0;
  const accentColor = ACCENT_COLORS[fokozat.id] ?? '#818cf8';
  const roman = ROMAN[fokozat.id] ?? String(fokozat.id);

  return (
    <div
      className="q-card relative overflow-hidden flex"
      style={{ paddingLeft: 0 }}
    >
      {/* Left accent bar */}
      <div style={{ width: '4px', background: accentColor, borderRadius: '12px 0 0 12px', flexShrink: 0 }} />

      <div className="flex-1 p-5">
        <div className="flex items-start gap-4">
          {/* Icon */}
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
            style={{ background: `${accentColor}18` }}
          >
            {fokozat.icon}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3
                  style={{
                    fontFamily: 'Cinzel, serif',
                    fontSize: '0.95rem',
                    fontWeight: 600,
                    letterSpacing: '0.02em',
                    color: 'var(--text-primary)',
                    marginBottom: '2px',
                  }}
                >
                  {fokozat.rovidcim} — {fokozat.cim}
                </h3>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace' }}>
                  {fokozat.idotartam}
                </p>
              </div>
              <div
                style={{
                  fontSize: '0.8125rem',
                  fontWeight: 700,
                  color: accentColor,
                  fontFamily: 'JetBrains Mono, monospace',
                  marginLeft: '12px',
                  flexShrink: 0,
                }}
              >
                {pct}%
              </div>
            </div>

            <div className="flex gap-3 mb-4">
              <MiniBar done={szellemDone} total={szellemTotal} label="Szellem" color={accentColor} />
              <MiniBar done={lelekDone} total={lelekTotal} label="Lélek" color={accentColor} />
              <MiniBar done={testDone} total={testTotal} label="Test" color={accentColor} />
            </div>

            <Link
              href={`/${locale}/modules/magia/fokozat/${fokozat.id}`}
              style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--violet-glow)' }}
            >
              Megnyitás →
            </Link>
          </div>
        </div>
      </div>

      {/* Decorative Roman numeral */}
      <div
        style={{
          position: 'absolute',
          right: '16px',
          top: '50%',
          transform: 'translateY(-50%)',
          fontFamily: 'Cinzel, serif',
          fontSize: '2.5rem',
          fontWeight: 700,
          color: 'var(--text-primary)',
          opacity: 0.06,
          pointerEvents: 'none',
          userSelect: 'none',
          lineHeight: 1,
        }}
      >
        {roman}
      </div>
    </div>
  );
}
