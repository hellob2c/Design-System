'use client';

import React from 'react';
import styles from './QuantumDotsLoader.module.css';

export interface QuantumDotsLoaderProps {
  className?: string;
}

export function QuantumDotsLoader({ className = '' }: QuantumDotsLoaderProps) {
  const dots = [0, 1, 2, 3, 4, 5, 6, 7, 8];

  return (
    <div className={`${styles.grid} ${className}`}>
      {dots.map((d) => (
        <span
          key={d}
          className={styles.dot}
          style={{ animationDelay: `${(d % 3 + Math.floor(d / 3)) * 0.15}s` }}
        />
      ))}
    </div>
  );
}
