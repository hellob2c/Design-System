'use client';

import React from 'react';
import styles from './GradientBorderButton.module.css';

export interface GradientBorderButtonProps {
  label?: string;
  className?: string;
}

export function GradientBorderButton({ label = 'Join Community', className = '' }: GradientBorderButtonProps) {
  return (
    <button type="button" className={`${styles.btn} ${className}`}>
      <span className={styles.gradientBorder} />
      <span className={styles.text}>{label}</span>
    </button>
  );
}
