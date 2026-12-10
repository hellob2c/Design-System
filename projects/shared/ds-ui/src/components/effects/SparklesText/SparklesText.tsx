'use client';

import React from 'react';
import styles from './SparklesText.module.css';

export interface SparklesTextProps {
  text?: string;
  className?: string;
}

export function SparklesText({ text = 'Next-Gen Experience', className = '' }: SparklesTextProps) {
  return (
    <div className={`${styles.container} ${className}`}>
      <span className={`${styles.sparkle} ${styles.sp1}`}>✦</span>
      <span className={`${styles.sparkle} ${styles.sp2}`}>★</span>
      <span className={`${styles.sparkle} ${styles.sp3}`}>✦</span>
      <span className={styles.text}>{text}</span>
    </div>
  );
}
