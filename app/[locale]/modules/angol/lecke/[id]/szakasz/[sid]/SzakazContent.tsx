'use client';

import { SZOLAP_1 } from '@/lib/angol-szolap';
import { LECKE_1_SZAKASZOK } from '@/lib/angol-lecke1';
import { FlashCard } from '@/components/angol/FlashCard';
import { PracticeSession } from '@/components/angol/PracticeSession';
import { ExamSession } from '@/components/angol/ExamSession';
import { SzolapMagyarazat } from '@/components/angol/SzolapMagyarazat';
import { NyelvtanI } from '@/components/angol/NyelvtanI';
import Link from 'next/link';

interface CardProgressRow {
  word_hu: string;
  word_en: string;
  correct_count: number;
  incorrect_count: number;
}

interface ExamResultRow {
  score: number;
  passed: boolean;
  taken_at: string;
}

interface SzakazContentProps {
  sectionId: number;
  lessonId: number;
  locale: string;
  userId: string;
  cardProgress: CardProgressRow[];
  examResults: ExamResultRow[];
}

const SECTION_NAMES: Record<number, string> = {
  0: 'Szólap',
  1: 'Szólap Magyarázat',
  2: 'Nyelvtan I.',
  5: 'Gyakorló A',
  6: 'Határozatlan Névelő',
  7: 'Határozott Névelő',
  8: 'Mutató Névmások',
  9: 'Birtokos Névmások',
  10: 'Egyéb Kapcsolások',
  11: 'Mondatrész Vegyes',
  12: 'Mondat Ez+Egyéb',
  13: 'Mondat Ez+ABC',
  14: 'Mondat Ő+Egyéb',
  15: 'Mondat Ő+ABC',
  16: 'Mondat ABC+Egyéb',
  17: 'Mondat ABC+ABC',
  18: 'Mondat Vegyes',
};

export function SzakazContent({
  sectionId, lessonId, locale, userId, cardProgress, examResults,
}: SzakazContentProps) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <Link href={`/${locale}/modules/angol`} className="text-slate-400 hover:text-white text-sm">← Vissza</Link>
        <span className="text-slate-600">/</span>
        <h1 className="text-xl font-heading font-bold text-white">
          {SECTION_NAMES[sectionId] ?? `Szakasz ${sectionId}`}
        </h1>
      </div>

      {sectionId === 0 && (
        <FlashCard
          cards={SZOLAP_1}
          userId={userId}
          lessonId={lessonId}
          cardProgress={cardProgress}
        />
      )}

      {sectionId === 1 && <SzolapMagyarazat />}

      {sectionId === 2 && <NyelvtanI />}

      {sectionId >= 5 && (() => {
        const szakasz = LECKE_1_SZAKASZOK.find((s) => s.id === sectionId);
        if (!szakasz) return <p className="text-red-400">Szakasz nem található.</p>;
        return (
          <div className="space-y-6">
            <PracticeSession
              szakasz={szakasz}
              userId={userId}
              lessonId={lessonId}
              cardProgress={cardProgress}
            />
            <ExamSession
              szakasz={szakasz}
              userId={userId}
              lessonId={lessonId}
              examResults={examResults}
              locale={locale}
            />
          </div>
        );
      })()}
    </div>
  );
}
