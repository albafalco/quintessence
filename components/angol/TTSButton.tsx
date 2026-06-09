'use client';

import { Volume2 } from 'lucide-react';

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
      title="Kiejtés meghallgatása"
      style={{
        width: '36px',
        height: '36px',
        borderRadius: '8px',
        border: 'none',
        background: 'var(--bg-overlay)',
        color: 'var(--violet-glow)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        transition: 'box-shadow 0.15s, background 0.15s',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = '0 0 8px rgba(124, 58, 237, 0.4)';
        e.currentTarget.style.background = 'rgba(124, 58, 237, 0.15)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = 'none';
        e.currentTarget.style.background = 'var(--bg-overlay)';
      }}
    >
      <Volume2 size={16} strokeWidth={1.5} />
    </button>
  );
}
