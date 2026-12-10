'use client';

import React from 'react';
import styles from './GradientConicSpinner.module.css';

export interface GradientConicSpinnerProps {
  className?: string;
}

export function GradientConicSpinner({ className = '' }: GradientConicSpinnerProps) {
  return (
    <div className={`${styles.wrap} ${className}`}>
      <div className={styles.spinner} />
      <span className={styles.label}>Processing</span>
    </div>
  );
}
