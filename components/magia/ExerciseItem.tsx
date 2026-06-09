'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import type { Gyakorlat } from '@/lib/magia-data';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';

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

  async function toggleCompleted(checked: boolean) {
    setSaving(true);
    const supabase = createClient();
    await supabase.from('magia_progress').upsert({
      user_id: userId,
      fokozat: fokozatId,
      section,
      exercise_key: exercise.key,
      completed: checked,
      completed_at: checked ? new Date().toISOString() : null,
      notes,
    }, { onConflict: 'user_id,fokozat,section,exercise_key' });
    setCompleted(checked);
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
    <div className={`bg-[#1e1e2e] rounded-xl p-4 border transition-colors ${completed ? 'border-violet-600/40' : 'border-[#2d2d3f]'}`}>
      <div className="flex items-start gap-3">
        <Checkbox
          checked={completed}
          onCheckedChange={toggleCompleted}
          disabled={saving}
          className="mt-1 border-violet-600 data-[state=checked]:bg-violet-600"
        />
        <div className="flex-1">
          <h3 className={`font-medium mb-1 ${completed ? 'text-slate-400 line-through' : 'text-white'}`}>
            {exercise.cim}
          </h3>
          <p className="text-sm text-slate-400 leading-relaxed">{exercise.leiras}</p>
          <button
            onClick={() => setShowNotes(!showNotes)}
            className="mt-2 text-xs text-violet-400 hover:text-violet-300"
          >
            {showNotes ? '▲ Megjegyzések elrejtése' : '▼ Megjegyzések'}
          </button>
          {showNotes && (
            <div className="mt-2 space-y-2">
              <Textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ide írhatod a megjegyzéseid..."
                className="bg-[#0f0f1a] border-[#2d2d3f] text-white text-sm min-h-[80px]"
              />
              <Button
                size="sm"
                onClick={saveNotes}
                disabled={saving}
                className="bg-violet-600 hover:bg-violet-700 text-white text-xs"
              >
                {saving ? '...' : 'Mentés'}
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
