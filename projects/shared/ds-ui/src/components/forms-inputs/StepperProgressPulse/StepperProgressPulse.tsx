'use client';

import React from 'react';
import styles from './StepperProgressPulse.module.css';

export interface StepperProgressPulseProps {
  className?: string;
}

export function StepperProgressPulse({ className = '' }: StepperProgressPulseProps) {
  return (
    <div className={`${styles.wrap} ${className}`}>
      <div className={`${styles.node} ${styles.done}`}>✓</div>
      <div className={styles.lineDone} />
      <div className={`${styles.node} ${styles.active}`}>2</div>
      <div className={styles.lineWait} />
      <div className={`${styles.node} ${styles.wait}`}>3</div>
    </div>
  );
}
