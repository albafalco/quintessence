'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import type { Gyakorlat } from '@/lib/magia-data';
import { Notebook } from 'lucide-react';

interface ProgressRow {
  id: string;
  completed: boolean;
  notes: string | null;
}

interface ExerciseItemProps {
  exercise: Gyakorlat;
  section: string;
  fokozatId: number;
  userId: string;
  progressRow?: ProgressRow;
}

export function ExerciseItem({ exercise, section, fokozatId, userId, progressRow }: ExerciseItemProps) {
  const [completed, setCompleted] = useState(progressRow?.completed ?? false);
  const [notes, setNotes] = useState(progressRow?.notes ?? '');
  const [showNotes, setShowNotes] = useState(false);
  const [saving, setSaving] = useState(false);

  async function toggleCompleted() {
    if (saving) return;
    const next = !completed;
    setSaving(true);
    setCompleted(next);
    const supabase = createClient();
    await supabase.from('magia_progress').upsert({
      user_id: userId,
      fokozat: fokozatId,
      section,
      exercise_key: exercise.key,
      completed: next,
      completed_at: next ? new Date().toISOString() : null,
      notes,
    }, { onConflict: 'user_id,fokozat,section,exercise_key' });
    setSaving(false);
  }

  async function saveNotes() {
    setSaving(true);
    const supabase = createClient();
    await supabase.from('magia_progress').upsert({
      user_id: userId,
      fokozat: fokozatId,
      section,
      exercise_key: exercise.key,
      completed,
      notes,
    }, { onConflict: 'user_id,fokozat,section,exercise_key' });
    setSaving(false);
    setShowNotes(false);
  }

  return (
    <div
      style={{
        background: completed ? 'rgba(124, 58, 237, 0.04)' : 'var(--bg-surface)',
        border: `1px solid ${completed ? 'rgba(124, 58, 237, 0.3)' : 'rgba(124, 58, 237, 0.1)'}`,
        borderRadius: '10px',
        padding: '14px 16px',
        transition: 'border-color 0.2s, background 0.2s',
      }}
    >
      <div className="flex items-start gap-3">
        {/* Custom SVG checkbox */}
        <button
          onClick={toggleCompleted}
          disabled={saving}
          style={{
            width: '20px',
            height: '20px',
            borderRadius: '5px',
            border: `2px solid ${completed ? 'var(--violet-core)' : 'rgba(124, 58, 237, 0.4)'}`,
            background: completed ? 'var(--violet-core)' : 'transparent',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            marginTop: '2px',
            cursor: 'pointer',
            transition: 'background 0.2s, border-color 0.2s',
          }}
        >
          {completed && (
            <svg
              width="11" height="9" viewBox="0 0 11 9" fill="none"
              style={{ animation: 'fadeIn 0.2s ease' }}
            >
              <path d="M1 4L4.5 7.5L10 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </button>

        <div className="flex-1 min-w-0">
          <h3
            style={{
              fontSize: '0.9375rem',
              fontWeight: 500,
              color: completed ? 'var(--text-muted)' : 'var(--text-primary)',
              textDecoration: completed ? 'line-through' : 'none',
              marginBottom: '4px',
            }}
          >
            {exercise.cim}
          </h3>
          <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            {exercise.leiras}
          </p>
          <button
            onClick={() => setShowNotes(!showNotes)}
            className="flex items-center gap-1.5 mt-2"
            style={{ fontSize: '0.75rem', color: 'var(--violet-glow)', background: 'none', border: 'none', cursor: 'pointer' }}
          >
            <Notebook size={13} strokeWidth={1.5} />
            {showNotes ? 'Elrejtés' : 'Megjegyzések'}
          </button>

          {showNotes && (
            <div className="mt-3 space-y-2">
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ide írhatod a megjegyzéseid..."
                rows={3}
                style={{
                  width: '100%',
                  background: 'var(--bg-base)',
                  border: '1px solid rgba(124, 58, 237, 0.2)',
                  borderRadius: '8px',
                  padding: '8px 12px',
                  color: 'var(--text-primary)',
                  fontSize: '0.8125rem',
                  resize: 'vertical',
                  outline: 'none',
                  fontFamily: 'var(--font-sans)',
                }}
              />
              <button
                onClick={saveNotes}
                disabled={saving}
                className="btn-primary"
                style={{ padding: '6px 16px', fontSize: '0.8125rem' }}
              >
                {saving ? '...' : 'Mentés'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
