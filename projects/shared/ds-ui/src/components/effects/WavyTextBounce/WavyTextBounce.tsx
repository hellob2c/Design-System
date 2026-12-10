'use client';

import React from 'react';
import styles from './WavyTextBounce.module.css';

export interface WavyTextBounceProps {
  text?: string;
  className?: string;
}

export function WavyTextBounce({ text = 'INTERACTIVE MOTION', className = '' }: WavyTextBounceProps) {
  return (
    <div className={`${styles.container} ${className}`}>
      {text.split('').map((char, i) => (
        <span
          key={i}
          className={styles.char}
          style={{ animationDelay: `${i * 0.06}s` }}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </div>
  );
}
