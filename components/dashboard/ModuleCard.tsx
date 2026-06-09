import Link from 'next/link';

interface ModuleCardProps {
  icon: string;
  title: string;
  subtitle: string;
  href: string;
  progress: number;
  progressLabel: string;
  accentColor: string;
}

export function ModuleCard({
  icon,
  title,
  subtitle,
  href,
  progress,
  progressLabel,
  accentColor,
}: ModuleCardProps) {
  const pct = Math.min(100, progress);

  return (
    <div
      className="module-card q-card flex flex-col gap-4 p-6 relative overflow-hidden"
      style={{
        background: `linear-gradient(145deg, var(--bg-surface) 0%, var(--bg-elevated) 100%)`,
      }}
    >
      {/* Subtle radial glow in corner */}
      <div
        style={{
          position: 'absolute', top: 0, right: 0,
          width: '200px', height: '200px',
          background: `radial-gradient(circle at top right, ${accentColor}10 0%, transparent 65%)`,
          pointerEvents: 'none',
        }}
      />

      <div className="flex items-start justify-between relative">
        <div>
          <div
            className="module-icon text-3xl mb-3"
            style={{ display: 'inline-block' }}
          >
            {icon}
          </div>
          <h2
            style={{
              fontFamily: 'Cinzel, serif',
              fontSize: '1.05rem',
              letterSpacing: '0.05em',
              fontWeight: 600,
              color: accentColor,
              marginBottom: '4px',
            }}
          >
            {title.toUpperCase()}
          </h2>
          <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>{subtitle}</p>
        </div>

        {/* Progress ring */}
        <svg width="52" height="52" viewBox="0 0 52 52" style={{ flexShrink: 0 }}>
          <circle
            cx="26" cy="26" r="22"
            fill="none"
            stroke="var(--bg-overlay)"
            strokeWidth="3"
          />
          <circle
            cx="26" cy="26" r="22"
            fill="none"
            stroke={accentColor}
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={`${2 * Math.PI * 22}`}
            strokeDashoffset={`${2 * Math.PI * 22 * (1 - pct / 100)}`}
            transform="rotate(-90 26 26)"
            className="progress-ring-circle"
          />
          <text
            x="26" y="26"
            textAnchor="middle"
            dominantBaseline="central"
            style={{ fontSize: '0.75rem', fontWeight: 700, fill: accentColor, fontFamily: 'JetBrains Mono, monospace' }}
          >
            {pct}%
          </text>
        </svg>
      </div>

      {/* Progress bar */}
      <div className="relative">
        <div
          className="w-full rounded-full"
          style={{ height: '3px', background: 'var(--bg-overlay)' }}
        >
          <div
            className="h-full rounded-full"
            style={{
              width: `${pct}%`,
              background: accentColor,
              boxShadow: pct > 0 ? `0 0 6px ${accentColor}` : 'none',
              transition: 'width 0.3s ease',
            }}
          />
        </div>
        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '6px' }}>{progressLabel}</p>
      </div>

      <Link
        href={href}
        className="mt-auto inline-flex items-center gap-1.5"
        style={{ fontSize: '0.875rem', fontWeight: 500, color: accentColor }}
      >
        Folytatás →
      </Link>
    </div>
  );
}
