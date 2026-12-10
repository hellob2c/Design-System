'use client';

import React from 'react';
import styles from './AnimatedSparklineFill.module.css';

export interface AnimatedSparklineFillProps {
  className?: string;
}

export function AnimatedSparklineFill({ className = '' }: AnimatedSparklineFillProps) {
  return (
    <div className={`${styles.card} ${className}`}>
      <div className={styles.meta}>
        <span className={styles.title}>Throughput Trend</span>
        <span className={styles.delta}>+28.4%</span>
      </div>
      <svg className={styles.chart} viewBox="0 0 100 30">
        <path
          className={styles.line}
          d="M 0,25 Q 25,5 50,18 T 100,5"
        />
      </svg>
    </div>
  );
}
