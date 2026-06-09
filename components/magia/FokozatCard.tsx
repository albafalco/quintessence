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

function ProgressBar({ done, total, label, color }: { done: number; total: number; label: string; color: string }) {
  const pct = total > 0 ? (done / total) * 100 : 0;
  return (
    <div className="flex-1">
      <div className="flex justify-between text-xs text-slate-400 mb-1">
        <span>{label}</span>
        <span>{done}/{total}</span>
      </div>
      <div className="h-1 bg-[#2d2d3f] rounded-full">
        <div className="h-1 rounded-full transition-all" style={{ width: `${pct}%`, backgroundColor: color }} />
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

  return (
    <div className="bg-[#1e1e2e] rounded-2xl p-5 border border-[#2d2d3f]">
      <div className="flex items-start gap-4">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
          style={{ backgroundColor: `${fokozat.szin}22` }}
        >
          {fokozat.icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="font-heading font-semibold text-white">{fokozat.rovidcim} — {fokozat.cim}</h3>
              <p className="text-xs text-slate-500">{fokozat.idotartam}</p>
            </div>
            <div
              className="text-sm font-bold ml-2 flex-shrink-0"
              style={{ color: fokozat.szin }}
            >
              {pct}%
            </div>
          </div>
          <div className="flex gap-3 mb-4">
            <ProgressBar done={szellemDone} total={szellemTotal} label="Szellem" color={fokozat.szin} />
            <ProgressBar done={lelekDone} total={lelekTotal} label="Lélek" color={fokozat.szin} />
            <ProgressBar done={testDone} total={testTotal} label="Test" color={fokozat.szin} />
          </div>
          <Link
            href={`/${locale}/modules/magia/fokozat/${fokozat.id}`}
            className="inline-flex items-center gap-1 text-sm font-medium text-violet-400 hover:text-violet-300"
          >
            Megnyitás →
          </Link>
        </div>
      </div>
    </div>
  );
}
