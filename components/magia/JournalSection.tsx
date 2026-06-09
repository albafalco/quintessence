'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';

interface JournalEntry {
  id: string;
  fokozat: number;
  entry_date: string;
  content: string;
  created_at: string;
}

interface JournalSectionProps {
  fokozatId: number;
  userId: string;
  entries: JournalEntry[];
  onEntriesChange: (entries: JournalEntry[]) => void;
}

export function JournalSection({ fokozatId, userId, entries, onEntriesChange }: JournalSectionProps) {
  const [adding, setAdding] = useState(false);
  const [content, setContent] = useState('');
  const [editId, setEditId] = useState<string | null>(null);
  const [editContent, setEditContent] = useState('');
  const [saving, setSaving] = useState(false);

  async function addEntry() {
    if (!content.trim()) return;
    setSaving(true);
    const supabase = createClient();
    const { data } = await supabase.from('magia_journal').insert({
      user_id: userId,
      fokozat: fokozatId,
      entry_date: new Date().toISOString().slice(0, 10),
      content,
    }).select().single();
    if (data) {
      onEntriesChange([data, ...entries]);
    }
    setContent('');
    setAdding(false);
    setSaving(false);
  }

  async function saveEdit(id: string) {
    if (!editContent.trim()) return;
    setSaving(true);
    const supabase = createClient();
    await supabase.from('magia_journal').update({ content: editContent }).eq('id', id);
    onEntriesChange(entries.map((e) => e.id === id ? { ...e, content: editContent } : e));
    setEditId(null);
    setSaving(false);
  }

  async function deleteEntry(id: string) {
    const supabase = createClient();
    await supabase.from('magia_journal').delete().eq('id', id);
    onEntriesChange(entries.filter((e) => e.id !== id));
  }

  return (
    <div className="mt-6">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-heading font-semibold text-amber-400">🌙 Mágikus Napló</h3>
        <Button
          size="sm"
          onClick={() => setAdding(true)}
          className="bg-amber-500/20 text-amber-400 hover:bg-amber-500/30 border border-amber-500/30 text-xs"
        >
          + Napló bejegyzés
        </Button>
      </div>

      {adding && (
        <div className="mb-4 space-y-2">
          <Textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Írd le tapasztalataid, élményeid..."
            className="bg-[#0f0f1a] border-[#2d2d3f] text-white min-h-[120px]"
            autoFocus
          />
          <div className="flex gap-2">
            <Button size="sm" onClick={addEntry} disabled={saving} className="bg-amber-500 hover:bg-amber-600 text-black text-xs">
              {saving ? '...' : 'Mentés'}
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setAdding(false)} className="text-slate-400 text-xs">
              Mégse
            </Button>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {entries.map((entry) => (
          <div key={entry.id} className="bg-[#1e1e2e] rounded-xl p-4 border border-amber-500/20">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-amber-400">{entry.entry_date}</span>
              <div className="flex gap-2">
                <button
                  onClick={() => { setEditId(entry.id); setEditContent(entry.content); }}
                  className="text-xs text-slate-400 hover:text-white"
                >
                  Szerk.
                </button>
                <button
                  onClick={() => deleteEntry(entry.id)}
                  className="text-xs text-red-400 hover:text-red-300"
                >
                  Törlés
                </button>
              </div>
            </div>
            {editId === entry.id ? (
              <div className="space-y-2">
                <Textarea
                  value={editContent}
                  onChange={(e) => setEditContent(e.target.value)}
                  className="bg-[#0f0f1a] border-[#2d2d3f] text-white min-h-[100px]"
                />
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => saveEdit(entry.id)} disabled={saving} className="bg-violet-600 text-white text-xs">
                    {saving ? '...' : 'Mentés'}
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => setEditId(null)} className="text-slate-400 text-xs">
                    Mégse
                  </Button>
                </div>
              </div>
            ) : (
              <p className="text-sm text-slate-300 whitespace-pre-line">{entry.content}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
