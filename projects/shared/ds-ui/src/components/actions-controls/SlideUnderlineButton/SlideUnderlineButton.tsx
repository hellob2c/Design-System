'use client';

import React from 'react';
import styles from './SlideUnderlineButton.module.css';

export interface SlideUnderlineButtonProps {
  label?: string;
  className?: string;
}

export function SlideUnderlineButton({ label = 'Read Case Study', className = '' }: SlideUnderlineButtonProps) {
  return (
    <button type="button" className={`${styles.btn} ${className}`}>
      <span>{label}</span>
      <span className={styles.arrow}>→</span>
      <span className={styles.line} />
    </button>
  );
}
