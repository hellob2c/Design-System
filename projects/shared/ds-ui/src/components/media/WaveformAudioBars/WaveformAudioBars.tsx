'use client';

import React from 'react';
import styles from './WaveformAudioBars.module.css';

export interface WaveformAudioBarsProps {
  className?: string;
}

export function WaveformAudioBars({ className = '' }: WaveformAudioBarsProps) {
  const bars = [1, 2, 3, 4, 5, 6, 7];

  return (
    <div className={`${styles.box} ${className}`}>
      <div className={styles.barsRow}>
        {bars.map((b) => (
          <span
            key={b}
            className={styles.bar}
            style={{ animationDelay: `${b * 0.12}s` }}
          />
        ))}
      </div>
      <span className={styles.label}>Live Frequency Stream</span>
    </div>
  );
}
