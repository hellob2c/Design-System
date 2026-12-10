'use client';

import React from 'react';
import styles from './DNAHelixLoader.module.css';

export interface DNAHelixLoaderProps {
  className?: string;
}

export function DNAHelixLoader({ className = '' }: DNAHelixLoaderProps) {
  const bars = [0, 1, 2, 3, 4, 5];

  return (
    <div className={`${styles.wrap} ${className}`}>
      <div className={styles.helix}>
        {bars.map((i) => (
          <div
            key={i}
            className={styles.rung}
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>
      <span className={styles.text}>Synthesizing DNA</span>
    </div>
  );
}
