'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';

interface SpeechInputProps {
  onResult: (text: string) => void;
}

export function SpeechInput({ onResult }: SpeechInputProps) {
  const [listening, setListening] = useState(false);

  function startListening() {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) {
      alert('A böngésző nem támogatja a hangfelismerést.');
      return;
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const recognition = new SR() as any;
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    setListening(true);

    recognition.onresult = (event: { results: { [0]: { [0]: { transcript: string } } } }) => {
      const text = event.results[0][0].transcript;
      onResult(text);
      setListening(false);
    };

    recognition.onerror = () => setListening(false);
    recognition.onend = () => setListening(false);

    recognition.start();
  }

  return (
    <Button
      type="button"
      onClick={startListening}
      disabled={listening}
      variant="outline"
      className="border-amber-500/40 text-amber-400 hover:bg-amber-500/10"
    >
      {listening ? '🎤 Figyelek...' : '🎤 Diktálás'}
    </Button>
  );
}
