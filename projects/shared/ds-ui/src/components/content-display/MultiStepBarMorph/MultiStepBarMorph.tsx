'use client';

import React from 'react';
import styles from './MultiStepBarMorph.module.css';

export interface MultiStepBarMorphProps {
  className?: string;
}

export function MultiStepBarMorph({ className = '' }: MultiStepBarMorphProps) {
  return (
    <div className={`${styles.wrap} ${className}`}>
      <div className={styles.top}>
        <span className={styles.lbl}>Provisioning Cluster</span>
        <span className={styles.pct}>66%</span>
      </div>
      <div className={styles.track}>
        <div className={styles.segActive} />
        <div className={styles.segActive} />
        <div className={styles.segWait} />
      </div>
    </div>
  );
}
