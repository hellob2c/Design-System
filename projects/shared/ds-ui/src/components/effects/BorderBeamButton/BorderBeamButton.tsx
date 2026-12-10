'use client';

import React from 'react';
import styles from './BorderBeamButton.module.css';

export interface BorderBeamButtonProps {
  label?: string;
  className?: string;
}

export function BorderBeamButton({ label = 'Explore Documentation', className = '' }: BorderBeamButtonProps) {
  return (
    <button type="button" className={`${styles.wrap} ${className}`}>
      <span className={styles.beam} />
      <span className={styles.inner}>{label} →</span>
    </button>
  );
}
