'use client';

import React, { useState, useEffect } from 'react';
import styles from './WordRotateText.module.css';

export interface WordRotateTextProps {
  words?: string[];
  duration?: number;
  className?: string;
}

export function WordRotateText({
  words = ['Engineering', 'Design Systems', 'Cloud Infrastructure', 'Artificial Intelligence'],
  duration = 2400,
  className = ''
}: WordRotateTextProps) {
  const [curr, setCurr] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setCurr(c => (c + 1) % words.length);
    }, duration);
    return () => clearInterval(t);
  }, [words.length, duration]);

  return (
    <div className={`${styles.wrap} ${className}`}>
      <span className={styles.label}>Empowering:</span>
      <div className={styles.viewport}>
        <div className={styles.slider} style={{ transform: `translateY(-${curr * 28}px)` }}>
          {words.map((w, i) => (
            <div key={i} className={styles.item}>{w}</div>
          ))}
        </div>
      </div>
    </div>
  );
}
