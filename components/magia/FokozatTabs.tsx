'use client';

import { useState } from 'react';
import { ExerciseItem } from '@/components/magia/ExerciseItem';
import { JournalSection } from '@/components/magia/JournalSection';
import type { Fokozat } from '@/lib/magia-data';

interface ProgressRow {
  id: string;
  fokozat: number;
  section: string;
  exercise_key: string;
  completed: boolean;
  notes: string | null;
}

interface JournalRow {
  id: string;
  fokozat: number;
  entry_date: string;
  content: string;
  created_at: string;
}

interface FokozatTabsProps {
  fokozat: Fokozat;
  userId: string;
  progress: ProgressRow[];
  journal: JournalRow[];
  locale: string;
}

const TABS = [
  { value: 'szellem', label: 'I. Szellemiskolázás' },
  { value: 'lelek',   label: 'II. Lélekiskolázás' },
  { value: 'test',    label: 'III. Testiskolázás' },
] as const;

export function FokozatTabs({ fokozat, userId, progress, journal, locale }: FokozatTabsProps) {
  const [active, setActive] = useState<'szellem' | 'lelek' | 'test'>('szellem');
  const [journalEntries, setJournalEntries] = useState(journal);

  function getProgress(section: string, key: string) {
    return progress.find((p) => p.section === section && p.exercise_key === key);
  }

  const data = fokozat[active];

  return (
    <div className="w-full">
      {/* Custom underline tabs */}
      <div
        className="flex mb-6"
        style={{ borderBottom: '1px solid rgba(124, 58, 237, 0.15)' }}
      >
        {TABS.map(({ value, label }) => (
          <button
            key={value}
            onClick={() => setActive(value)}
            style={{
              flex: 1,
              padding: '10px 8px',
              fontSize: '0.875rem',
              fontWeight: active === value ? 500 : 400,
              color: active === value ? 'var(--text-primary)' : 'var(--text-muted)',
              background: 'transparent',
              border: 'none',
              borderBottom: active === value ? '2px solid var(--violet-core)' : '2px solid transparent',
              marginBottom: '-1px',
              cursor: 'pointer',
              transition: 'color 0.15s, border-color 0.15s',
            }}
            onMouseEnter={(e) => {
              if (active !== value) e.currentTarget.style.color = 'var(--text-secondary)';
            }}
            onMouseLeave={(e) => {
              if (active !== value) e.currentTarget.style.color = 'var(--text-muted)';
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Section description */}
      <div
        className="q-card p-5 mb-4"
      >
        <h2
          style={{
            fontFamily: 'Cinzel, serif',
            fontSize: '0.95rem',
            fontWeight: 600,
            color: 'var(--violet-glow)',
            marginBottom: '10px',
          }}
        >
          {data.cim}
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: 1.7, whiteSpace: 'pre-line' }}>
          {data.leiras}
        </p>
      </div>

      {/* Exercises */}
      <div className="space-y-3">
        {data.gyakorlatok.map((gy) => (
          <ExerciseItem
            key={gy.key}
            exercise={gy}
            section={active}
            fokozatId={fokozat.id}
            userId={userId}
            progressRow={getProgress(active, gy.key)}
          />
        ))}
      </div>

      <JournalSection
        fokozatId={fokozat.id}
        userId={userId}
        entries={journalEntries}
        onEntriesChange={setJournalEntries}
      />
    </div>
  );
}
