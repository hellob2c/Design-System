'use client';

import React, { useState } from 'react';
import styles from './ScrambleTextReveal.module.css';

export interface ScrambleTextRevealProps {
  finalText?: string;
  className?: string;
}

export function ScrambleTextReveal({ finalText = 'SECURITY PROTOCOL ENGAGED', className = '' }: ScrambleTextRevealProps) {
  const [displayText, setDisplayText] = useState(finalText);
  const chars = '!<>-_\\/[]{}—=+*^?#________';

  const scramble = () => {
    let iteration = 0;
    const interval = setInterval(() => {
      setDisplayText(
        finalText
          .split('')
          .map((letter, index) => {
            if (index < iteration) return finalText[index];
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join('')
      );
      if (iteration >= finalText.length) clearInterval(interval);
      iteration += 1 / 2;
    }, 30);
  };

  return (
    <div className={`${styles.box} ${className}`}>
      <span className={styles.text}>{displayText}</span>
      <button type="button" className={styles.btn} onClick={scramble}>
        ⚡ Re-scramble
      </button>
    </div>
  );
}
