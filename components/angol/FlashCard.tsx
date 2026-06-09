'use client';

import { useState, useCallback } from 'react';
import { TTSButton } from './TTSButton';
import { createClient } from '@/lib/supabase/client';

interface Card { hu: string; en: string; }
interface CardProgressRow { word_hu: string; correct_count: number; incorrect_count: number; }

interface FlashCardProps {
  cards: Card[];
  userId: string;
  lessonId: number;
  cardProgress: CardProgressRow[];
}

export function FlashCard({ cards, userId, lessonId, cardProgress }: FlashCardProps) {
  const [order, setOrder] = useState(() => cards.map((_, i) => i));
  const [current, setCurrent] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [shuffled, setShuffled] = useState(false);

  const idx = order[current];
  const card = cards[idx];
  const prog = cardProgress.find((p) => p.word_hu === card.hu);

  function shuffle() {
    const newOrder = [...order].sort(() => Math.random() - 0.5);
    setOrder(newOrder);
    setCurrent(0);
    setFlipped(false);
    setShuffled(true);
  }

  function reset() {
    setOrder(cards.map((_, i) => i));
    setCurrent(0);
    setFlipped(false);
    setShuffled(false);
  }

  function prev() {
    setCurrent((c) => Math.max(0, c - 1));
    setFlipped(false);
  }

  function next() {
    setCurrent((c) => Math.min(order.length - 1, c + 1));
    setFlipped(false);
  }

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
    <div className="flex flex-col items-center gap-6">
      <div className="flex items-center gap-4 text-sm text-slate-400">
        <button onClick={prev} disabled={current === 0} className="px-3 py-1 rounded border border-[#2d2d3f] hover:bg-[#2d2d3f] disabled:opacity-30">
          ◀
        </button>
        <span>Kártya {current + 1}/{order.length}</span>
        <button onClick={next} disabled={current === order.length - 1} className="px-3 py-1 rounded border border-[#2d2d3f] hover:bg-[#2d2d3f] disabled:opacity-30">
          ▶
        </button>
      </div>

      <div
        className="w-full max-w-sm cursor-pointer select-none"
        onClick={() => setFlipped((f) => !f)}
      >
        <div className="relative" style={{ minHeight: 180 }}>
          <div className={`bg-[#1e1e2e] border-2 rounded-2xl p-8 flex flex-col items-center justify-center transition-all ${flipped ? 'border-amber-500/60' : 'border-[#2d2d3f]'}`} style={{ minHeight: 180 }}>
            {!flipped ? (
              <>
                <p className="text-2xl font-heading font-bold text-white text-center">{card.hu}</p>
                <p className="mt-4 text-xs text-slate-500">Kattints a fordításhoz</p>
              </>
            ) : (
              <div className="flex flex-col items-center gap-3">
                <p className="text-2xl font-heading font-bold text-amber-400 text-center">{card.en}</p>
                <TTSButton text={card.en} />
              </div>
            )}
          </div>
        </div>
      </div>

      {flipped && (
        <div className="flex gap-3">
          <button onClick={() => mark(true)} className="px-6 py-2 rounded-xl bg-green-600/20 text-green-400 border border-green-600/40 hover:bg-green-600/30 text-sm font-medium">
            ✓ Helyes
          </button>
          <button onClick={() => mark(false)} className="px-6 py-2 rounded-xl bg-red-600/20 text-red-400 border border-red-600/40 hover:bg-red-600/30 text-sm font-medium">
            ✗ Helytelen
          </button>
        </div>
      )}

      <div className="flex gap-3">
        <button
          onClick={shuffled ? reset : shuffle}
          className="px-4 py-2 rounded-lg border border-[#2d2d3f] text-slate-400 hover:bg-[#2d2d3f] text-sm"
        >
          {shuffled ? '↺ Eredeti sorrend' : '🔀 Keverés'}
        </button>
      </div>

      {prog && (
        <p className="text-xs text-slate-500">
          ✓ {prog.correct_count} helyes · ✗ {prog.incorrect_count} helytelen
        </p>
      )}
    </div>
  );
}
