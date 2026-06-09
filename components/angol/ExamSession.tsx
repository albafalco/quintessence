'use client';

import { useState } from 'react';
import { SpeechInput } from './SpeechInput';
import { TTSButton } from './TTSButton';
import { createClient } from '@/lib/supabase/client';
import type { Szakasz } from '@/lib/angol-lecke1';

interface ExamResultRow { score: number; passed: boolean; taken_at: string; }

interface ExamSessionProps {
  szakasz: Szakasz;
  userId: string;
  lessonId: number;
  examResults: ExamResultRow[];
  locale: string;
}

function normalize(s: string) {
  return s.trim().toLowerCase();
}

function checkAnswer(input: string, correct: string): boolean {
  const n = normalize(input);
  const alternatives = correct.split(',').map((a) => normalize(a.trim()));
  if (alternatives.some((a) => a === n)) return true;
  // Levenshtein ≤1 tolerance
  for (const alt of alternatives) {
    if (Math.abs(alt.length - n.length) <= 1) {
      let diff = 0;
      const len = Math.max(alt.length, n.length);
      for (let i = 0; i < len; i++) {
        if (alt[i] !== n[i]) diff++;
      }
      if (diff <= 1) return true;
    }
  }
  return false;
}

const EXAM_COUNT = 20;

export function ExamSession({ szakasz, userId, lessonId, examResults, locale }: ExamSessionProps) {
  const [mode, setMode] = useState<'idle' | 'exam' | 'result'>('idle');
  const [questions, setQuestions] = useState<typeof szakasz.mondatok>([]);
  const [current, setCurrent] = useState(0);
  const [answer, setAnswer] = useState('');
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [saving, setSaving] = useState(false);
  const [finalScore, setFinalScore] = useState<{ correct: number; total: number; passed: boolean } | null>(null);

  const lastResult = examResults[0];

  function startExam() {
    const shuffled = [...szakasz.mondatok].sort(() => Math.random() - 0.5);
    setQuestions(shuffled.slice(0, Math.min(EXAM_COUNT, shuffled.length)));
    setCurrent(0);
    setAnswer('');
    setAnswers([]);
    setFinalScore(null);
    setMode('exam');
  }

  async function submitAnswer() {
    const q = questions[current];
    const correct = checkAnswer(answer, q.en);
    const newAnswers = [...answers, correct];
    setAnswers(newAnswers);

    if (current + 1 >= questions.length) {
      // Finished
      const correctCount = newAnswers.filter(Boolean).length;
      const total = questions.length;
      const score = (correctCount / total) * 100;
      const passed = score >= 80;

      setSaving(true);
      const supabase = createClient();
      await supabase.from('angol_exam_results').insert({
        user_id: userId,
        lesson_id: lessonId,
        section_id: szakasz.id,
        score,
        passed,
      });

      if (passed) {
        // Unlock next section
        const nextSectionId = szakasz.id + 1;
        await supabase.from('angol_section_unlocks').upsert({
          user_id: userId,
          lesson_id: lessonId,
          section_id: nextSectionId,
        }, { onConflict: 'user_id,lesson_id,section_id' });
      }

      setFinalScore({ correct: correctCount, total, passed });
      setSaving(false);
      setMode('result');
    } else {
      setCurrent((c) => c + 1);
      setAnswer('');
    }
  }

  if (mode === 'idle') {
    return (
      <div className="bg-[#1e1e2e] rounded-2xl p-6 border border-[#2d2d3f]">
        <h2 className="font-heading font-semibold text-white mb-2">🎓 Vizsga</h2>
        <p className="text-sm text-slate-400 mb-4">
          {szakasz.mondatok.length < EXAM_COUNT ? szakasz.mondatok.length : EXAM_COUNT} véletlenszerű feladat · Min. 80% szükséges a következő szakasz feloldásához
        </p>
        {lastResult && (
          <p className={`text-sm mb-4 ${lastResult.passed ? 'text-green-400' : 'text-red-400'}`}>
            Legutóbbi eredmény: {lastResult.score.toFixed(0)}% — {lastResult.passed ? '✅ Átment' : '❌ Nem sikerült'}
          </p>
        )}
        <button
          onClick={startExam}
          className="px-6 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-black font-semibold text-sm"
        >
          Vizsga indítása
        </button>
      </div>
    );
  }

  if (mode === 'result' && finalScore) {
    const pct = Math.round((finalScore.correct / finalScore.total) * 100);
    return (
      <div className="bg-[#1e1e2e] rounded-2xl p-8 border border-[#2d2d3f] text-center">
        <h2 className="font-heading font-bold text-2xl text-white mb-4">VIZSGA EREDMÉNY</h2>
        <div className="text-5xl font-bold mb-2" style={{ color: finalScore.passed ? '#4ade80' : '#f87171' }}>
          {finalScore.correct}/{finalScore.total}
        </div>
        <div className="text-3xl font-bold mb-4" style={{ color: finalScore.passed ? '#4ade80' : '#f87171' }}>
          {pct}%
        </div>
        <p className={`text-lg font-semibold mb-2 ${finalScore.passed ? 'text-green-400' : 'text-red-400'}`}>
          {finalScore.passed ? '✅ SIKERESEN TELJESÍTVE' : '❌ NEM SIKERÜLT'}
        </p>
        {!finalScore.passed && (
          <p className="text-sm text-slate-400 mb-6">Min. 80% szükséges</p>
        )}
        <div className="flex gap-3 justify-center mt-6">
          <button onClick={startExam} className="px-5 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-medium">
            Újra próbálom
          </button>
          <a href={`/${locale}/modules/angol`} className="px-5 py-2 rounded-xl border border-[#2d2d3f] text-slate-400 hover:bg-[#2d2d3f] text-sm font-medium">
            Vissza
          </a>
        </div>
      </div>
    );
  }

  if (mode === 'exam') {
    const q = questions[current];
    const progress = Math.round(((current) / questions.length) * 100);

    return (
      <div className="bg-[#1e1e2e] rounded-2xl p-6 border border-[#2d2d3f]">
        <div className="flex items-center justify-between mb-2">
          <h2 className="font-heading font-semibold text-white">VIZSGA</h2>
          <span className="text-sm text-slate-400">Kérdés {current + 1} / {questions.length}</span>
        </div>
        <div className="h-2 bg-[#2d2d3f] rounded-full mb-6">
          <div className="h-2 rounded-full bg-amber-500 transition-all" style={{ width: `${progress}%` }} />
        </div>

        <div className="mb-6">
          <p className="text-xs text-slate-400 mb-2">Magyar:</p>
          <p className="text-xl font-heading font-bold text-white mb-1">{q.hu}</p>
          <p className="text-xs text-slate-500">Angol fordítás:</p>
        </div>

        <div className="space-y-3 mb-4">
          <input
            type="text"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !saving && submitAnswer()}
            placeholder="Írd be az angol fordítást..."
            className="w-full bg-[#0f0f1a] border border-[#2d2d3f] rounded-xl px-4 py-3 text-white outline-none focus:border-violet-600"
            autoFocus
          />
          <div className="flex gap-3">
            <SpeechInput onResult={(text) => setAnswer(text)} />
            <button
              onClick={submitAnswer}
              disabled={saving || !answer.trim()}
              className="flex-1 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 disabled:opacity-40 text-white font-medium text-sm"
            >
              {saving ? '...' : 'Ellenőrzés'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
