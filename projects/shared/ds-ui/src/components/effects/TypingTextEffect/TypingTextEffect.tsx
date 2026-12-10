'use client';

import React, { useState, useEffect } from 'react';
import styles from './TypingTextEffect.module.css';

export interface TypingTextEffectProps {
  phrases?: string[];
  typingSpeed?: number;
  className?: string;
}

export function TypingTextEffect({
  phrases = ['Deploying microservices to edge...', 'Verifying SSL cryptographic handshakes...', 'All systems operational at 99.99%.'],
  typingSpeed = 70,
  className = ''
}: TypingTextEffectProps) {
  const [text, setText] = useState('');
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = phrases[phraseIdx];
    let timer: NodeJS.Timeout;

    if (!isDeleting && text === currentPhrase) {
      timer = setTimeout(() => setIsDeleting(true), 1500);
    } else if (isDeleting && text === '') {
      setIsDeleting(false);
      setPhraseIdx((p) => (p + 1) % phrases.length);
    } else {
      timer = setTimeout(() => {
        setText((t) =>
          isDeleting ? t.slice(0, -1) : currentPhrase.slice(0, t.length + 1)
        );
      }, isDeleting ? 30 : typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [text, isDeleting, phraseIdx, phrases, typingSpeed]);

  return (
    <div className={`${styles.box} ${className}`}>
      <span className={styles.terminalPrompt}>$&gt;</span>
      <span className={styles.text}>{text}</span>
      <span className={styles.caret} />
    </div>
  );
}
