'use client';

import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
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

export function FokozatTabs({ fokozat, userId, progress, journal, locale }: FokozatTabsProps) {
  const [journalEntries, setJournalEntries] = useState(journal);

  function getProgress(section: string, key: string) {
    return progress.find((p) => p.section === section && p.exercise_key === key);
  }

  return (
    <Tabs defaultValue="szellem" className="w-full">
      <TabsList className="bg-[#1e1e2e] border border-[#2d2d3f] w-full mb-6">
        <TabsTrigger value="szellem" className="flex-1 data-[state=active]:bg-violet-600 data-[state=active]:text-white">
          I. Szellemiskolázás
        </TabsTrigger>
        <TabsTrigger value="lelek" className="flex-1 data-[state=active]:bg-violet-600 data-[state=active]:text-white">
          II. Lélekiskolázás
        </TabsTrigger>
        <TabsTrigger value="test" className="flex-1 data-[state=active]:bg-violet-600 data-[state=active]:text-white">
          III. Testiskolázás
        </TabsTrigger>
      </TabsList>

      {(['szellem', 'lelek', 'test'] as const).map((section) => {
        const data = fokozat[section];
        return (
          <TabsContent key={section} value={section} className="space-y-4">
            <div className="bg-[#1e1e2e] rounded-xl p-5 border border-[#2d2d3f]">
              <h2 className="font-heading font-semibold text-violet-300 mb-3">{data.cim}</h2>
              <p className="text-slate-300 text-sm leading-relaxed whitespace-pre-line">{data.leiras}</p>
            </div>
            <div className="space-y-3">
              {data.gyakorlatok.map((gy) => (
                <ExerciseItem
                  key={gy.key}
                  exercise={gy}
                  section={section}
                  fokozatId={fokozat.id}
                  userId={userId}
                  progressRow={getProgress(section, gy.key)}
                />
              ))}
            </div>
            <JournalSection
              fokozatId={fokozat.id}
              userId={userId}
              entries={journalEntries}
              onEntriesChange={setJournalEntries}
            />
          </TabsContent>
        );
      })}
    </Tabs>
  );
}
