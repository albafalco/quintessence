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
    <div className="bg-[#1e1e2e] rounded-2xl p-6 border border-[#2d2d3f] flex flex-col gap-4">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-3xl mb-2">{icon}</div>
          <h2 className="text-lg font-heading font-bold text-white">{title}</h2>
          <p className="text-sm text-slate-400">{subtitle}</p>
        </div>
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center text-sm font-bold"
          style={{
            background: `conic-gradient(${accentColor} ${pct * 3.6}deg, #2d2d3f 0deg)`,
            color: accentColor,
          }}
        >
          {pct}%
        </div>
      </div>
      <div>
        <div className="w-full bg-[#2d2d3f] rounded-full h-1.5 mb-1">
          <div
            className="h-1.5 rounded-full transition-all"
            style={{ width: `${pct}%`, backgroundColor: accentColor }}
          />
        </div>
        <p className="text-xs text-slate-500">{progressLabel}</p>
      </div>
      <Link
        href={href}
        className="mt-auto inline-flex items-center gap-1 text-sm font-medium"
        style={{ color: accentColor }}
      >
        Folytatás →
      </Link>
    </div>
  );
}
