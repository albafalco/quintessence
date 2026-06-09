'use client';

import { useState } from 'react';
import { TTSButton } from './TTSButton';
import { createClient } from '@/lib/supabase/client';
import { Volume2, CircleCheck, CircleX, Shuffle, RotateCcw } from 'lucide-react';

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
  const pct = Math.round((current / order.length) * 100);

  function shuffle() {
    setOrder([...order].sort(() => Math.random() - 0.5));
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

  function prev() { setCurrent((c) => Math.max(0, c - 1)); setFlipped(false); }
  function next() { setCurrent((c) => Math.min(order.length - 1, c + 1)); setFlipped(false); }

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
    <div className="flex flex-col items-center gap-6 w-full">
      {/* Counter + progress */}
      <div className="w-full max-w-lg">
        <div className="flex justify-between mb-2" style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace' }}>
          <span>{current + 1} / {order.length}</span>
          <span>{pct}%</span>
        </div>
        <div style={{ height: '3px', background: 'var(--bg-overlay)', borderRadius: '2px' }}>
          <div
            style={{
              height: '3px',
              borderRadius: '2px',
              width: `${pct}%`,
              background: 'var(--violet-core)',
              boxShadow: pct > 0 ? '0 0 6px var(--violet-core)' : 'none',
              transition: 'width 0.3s ease',
            }}
          />
        </div>
      </div>

      {/* 3D Flashcard */}
      <div
        className="flashcard-scene"
        style={{ cursor: 'pointer' }}
        onClick={() => setFlipped((f) => !f)}
      >
        <div className={`flashcard-card ${flipped ? 'flipped' : ''}`}>
          {/* Front — Magyar */}
          <div className="flashcard-face flashcard-front">
            <p style={{ fontSize: '0.65rem', letterSpacing: '0.15em', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 500 }}>
              Magyar
            </p>
            <p style={{ fontSize: '1.5rem', fontWeight: 400, color: 'var(--text-secondary)', textAlign: 'center' }}>
              {card.hu}
            </p>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '8px' }}>
              Kattints a fordításhoz
            </p>
          </div>

          {/* Back — Angol */}
          <div className="flashcard-face flashcard-back" style={{ position: 'relative' }}>
            <p style={{ fontSize: '0.65rem', letterSpacing: '0.15em', color: 'var(--violet-glow)', textTransform: 'uppercase', fontWeight: 500 }}>
              Angol
            </p>
            <p style={{ fontSize: '1.75rem', fontWeight: 600, color: 'var(--text-primary)', textAlign: 'center' }}>
              {card.en}
            </p>
            {/* TTS button top-right */}
            <div
              style={{ position: 'absolute', top: '12px', right: '12px' }}
              onClick={(e) => e.stopPropagation()}
            >
              <TTSButton text={card.en} />
            </div>
          </div>
        </div>
      </div>

      {/* Nav buttons */}
      <div className="flex items-center gap-4">
        <button
          onClick={(e) => { e.stopPropagation(); prev(); }}
          disabled={current === 0}
          style={{
            padding: '7px 14px',
            borderRadius: '8px',
            border: '1px solid rgba(124, 58, 237, 0.25)',
            color: current === 0 ? 'var(--text-muted)' : 'var(--text-secondary)',
            background: 'transparent',
            cursor: current === 0 ? 'not-allowed' : 'pointer',
            fontSize: '0.875rem',
            opacity: current === 0 ? 0.4 : 1,
          }}
        >
          ◀
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); next(); }}
          disabled={current === order.length - 1}
          style={{
            padding: '7px 14px',
            borderRadius: '8px',
            border: '1px solid rgba(124, 58, 237, 0.25)',
            color: current === order.length - 1 ? 'var(--text-muted)' : 'var(--text-secondary)',
            background: 'transparent',
            cursor: current === order.length - 1 ? 'not-allowed' : 'pointer',
            fontSize: '0.875rem',
            opacity: current === order.length - 1 ? 0.4 : 1,
          }}
        >
          ▶
        </button>
      </div>

      {/* Mark correct/incorrect */}
      {flipped && (
        <div className="flex gap-3">
          <button
            onClick={() => mark(true)}
            className="flex items-center gap-2"
            style={{
              padding: '9px 20px',
              borderRadius: '8px',
              background: 'rgba(52, 211, 153, 0.1)',
              border: '1px solid rgba(52, 211, 153, 0.3)',
              color: 'var(--success)',
              fontSize: '0.875rem',
              fontWeight: 500,
              cursor: 'pointer',
            }}
          >
            <CircleCheck size={16} strokeWidth={2} />
            Helyes
          </button>
          <button
            onClick={() => mark(false)}
            className="flex items-center gap-2"
            style={{
              padding: '9px 20px',
              borderRadius: '8px',
              background: 'rgba(248, 113, 113, 0.1)',
              border: '1px solid rgba(248, 113, 113, 0.3)',
              color: 'var(--error)',
              fontSize: '0.875rem',
              fontWeight: 500,
              cursor: 'pointer',
            }}
          >
            <CircleX size={16} strokeWidth={2} />
            Helytelen
          </button>
        </div>
      )}

      {/* Shuffle / reset */}
      <button
        onClick={shuffled ? reset : shuffle}
        className="flex items-center gap-2"
        style={{
          padding: '8px 16px',
          borderRadius: '8px',
          border: '1px solid rgba(124, 58, 237, 0.2)',
          color: 'var(--text-muted)',
          background: 'transparent',
          fontSize: '0.8125rem',
          cursor: 'pointer',
        }}
      >
        {shuffled ? <RotateCcw size={14} strokeWidth={1.5} /> : <Shuffle size={14} strokeWidth={1.5} />}
        {shuffled ? 'Eredeti sorrend' : 'Keverés'}
      </button>

      {/* Progress stats */}
      {prog && (
        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace' }}>
          ✓ {prog.correct_count} helyes · ✗ {prog.incorrect_count} helytelen
        </p>
      )}
    </div>
  );
}
