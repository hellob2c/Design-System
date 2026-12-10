'use client';

import React from 'react';
import styles from './TypingIndicatorPulse.module.css';

export interface TypingIndicatorPulseProps {
  className?: string;
}

export function TypingIndicatorPulse({ className = '' }: TypingIndicatorPulseProps) {
  return (
    <div className={`${styles.bubble} ${className}`}>
      <span className={`${styles.dot} ${styles.d1}`} />
      <span className={`${styles.dot} ${styles.d2}`} />
      <span className={`${styles.dot} ${styles.d3}`} />
    </div>
  );
}
