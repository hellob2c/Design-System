'use client';

import React from 'react';
import styles from './CircularProgressGlow.module.css';

export interface CircularProgressGlowProps {
  percentage?: number;
  className?: string;
}

export function CircularProgressGlow({ percentage = 78, className = '' }: CircularProgressGlowProps) {
  const strokeDashoffset = 251.2 - (251.2 * percentage) / 100;

  return (
    <div className={`${styles.wrap} ${className}`}>
      <svg className={styles.svg} width="80" height="80" viewBox="0 0 100 100">
        <circle className={styles.bgCircle} cx="50" cy="50" r="40" />
        <circle
          className={styles.fgCircle}
          cx="50"
          cy="50"
          r="40"
          style={{ strokeDashoffset }}
        />
      </svg>
      <div className={styles.innerVal}>{percentage}%</div>
    </div>
  );
}
