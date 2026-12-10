'use client';

import React from 'react';
import styles from './OrbitSpinner.module.css';

export interface OrbitSpinnerProps {
  className?: string;
}

export function OrbitSpinner({ className = '' }: OrbitSpinnerProps) {
  return (
    <div className={`${styles.wrap} ${className}`}>
      <div className={styles.orbitOuter}>
        <div className={styles.electronOuter} />
      </div>
      <div className={styles.orbitInner}>
        <div className={styles.electronInner} />
      </div>
      <div className={styles.core} />
    </div>
  );
}
