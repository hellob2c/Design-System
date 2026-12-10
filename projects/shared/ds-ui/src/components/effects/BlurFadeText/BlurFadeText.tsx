'use client';

import React, { useState } from 'react';
import styles from './BlurFadeText.module.css';

export interface BlurFadeTextProps {
  text?: string;
  className?: string;
}

export function BlurFadeText({ text = 'Precision Engineering for Global Scale', className = '' }: BlurFadeTextProps) {
  const [key, setKey] = useState(0);
  const words = text.split(' ');

  return (
    <div className={`${styles.wrap} ${className}`}>
      <div key={key} className={styles.wordsRow}>
        {words.map((w, idx) => (
          <span
            key={idx}
            className={styles.word}
            style={{ animationDelay: `${idx * 0.1}s` }}
          >
            {w}
          </span>
        ))}
      </div>
      <button type="button" className={styles.replay} onClick={() => setKey(k => k + 1)}>
        ↺ Replay
      </button>
    </div>
  );
}
