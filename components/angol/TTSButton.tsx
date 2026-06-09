'use client';

import { Button } from '@/components/ui/button';

export function TTSButton({ text }: { text: string }) {
  function speak() {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utt = new SpeechSynthesisUtterance(text);
    utt.lang = 'en-US';
    window.speechSynthesis.speak(utt);
  }

  return (
    <button
      onClick={speak}
      className="p-1.5 rounded-full text-amber-400 hover:bg-amber-400/10 transition-colors"
      title="Kiejtés meghallgatása"
    >
      🔊
    </button>
  );
}
