'use client';

import { useState } from 'react';
import { TTSButton } from './TTSButton';
import { createClient } from '@/lib/supabase/client';
import type { Szakasz } from '@/lib/angol-lecke1';

interface CardProgressRow { word_hu: string; correct_count: number; incorrect_count: number; }

interface PracticeSessionProps {
  szakasz: Szakasz;
  userId: string;
  lessonId: number;
  cardProgress: CardProgressRow[];
}

export function PracticeSession({ szakasz, userId, lessonId, cardProgress }: PracticeSessionProps) {
  const [current, setCurrent] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const card = szakasz.mondatok[current];
  const prog = cardProgress.find((p) => p.word_hu === card.hu);

  function prev() { setCurrent((c) => Math.max(0, c - 1)); setFlipped(false); }
  function next() { setCurrent((c) => Math.min(szakasz.mondatok.length - 1, c + 1)); setFlipped(false); }

  async function mark(correct: boolean) {
    const supabase = createClient();
    await supabase.from('angol_card_progress').upsert({
      user_id: userId,
      lesson_id: lessonId,
      word_hu: card.hu,
      word_en: card.en,
      correct_count: (prog?.correct_count ?? 0) + (correct ? 1 : 0),
      incorrect_count: (prog?.incorrect_count ?? 0) + (correct ? 0 : 1),
      last_seen: new Date().toISOString(),
    }, { onConflict: 'user_id,lesson_id,word_hu' });
    next();
  }

  return (
    <div>
      <h2 className="font-heading font-semibold text-white mb-4">📚 Gyakorlás — {szakasz.nev}</h2>
      <div className="flex items-center gap-4 text-sm text-slate-400 mb-4">
        <button onClick={prev} disabled={current === 0} className="px-3 py-1 rounded border border-[#2d2d3f] hover:bg-[#2d2d3f] disabled:opacity-30">◀</button>
        <span>Kártya {current + 1}/{szakasz.mondatok.length}</span>
        <button onClick={next} disabled={current === szakasz.mondatok.length - 1} className="px-3 py-1 rounded border border-[#2d2d3f] hover:bg-[#2d2d3f] disabled:opacity-30">▶</button>
      </div>

      <div
        className="bg-[#1e1e2e] border-2 rounded-2xl p-8 cursor-pointer select-none mb-4 transition-all"
        style={{ borderColor: flipped ? '#f59e0b60' : '#2d2d3f', minHeight: 160 }}
        onClick={() => setFlipped((f) => !f)}
      >
        {!flipped ? (
          <div className="flex flex-col items-center justify-center h-full gap-2">
            <p className="text-2xl font-heading font-bold text-white text-center">{card.hu}</p>
            <p className="text-xs text-slate-500 mt-4">Kattints a fordításhoz</p>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full gap-3">
            <p className="text-2xl font-heading font-bold text-amber-400 text-center">{card.en}</p>
            <TTSButton text={card.en} />
          </div>
        )}
      </div>

      {flipped && (
        <div className="flex gap-3 justify-center mb-4">
          <button onClick={() => mark(true)} className="px-6 py-2 rounded-xl bg-green-600/20 text-green-400 border border-green-600/40 hover:bg-green-600/30 text-sm font-medium">
            ✓ Helyes
          </button>
          <button onClick={() => mark(false)} className="px-6 py-2 rounded-xl bg-red-600/20 text-red-400 border border-red-600/40 hover:bg-red-600/30 text-sm font-medium">
            ✗ Helytelen
          </button>
        </div>
      )}
    </div>
  );
}
