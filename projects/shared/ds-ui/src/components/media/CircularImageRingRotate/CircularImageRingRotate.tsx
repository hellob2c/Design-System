'use client';

import React from 'react';
import styles from './CircularImageRingRotate.module.css';

export interface CircularImageRingRotateProps {
  className?: string;
}

export function CircularImageRingRotate({ className = '' }: CircularImageRingRotateProps) {
  return (
    <div className={`${styles.wrap} ${className}`}>
      <div className={styles.ring}>
        <span className={`${styles.avatar} ${styles.a1}`}>👩‍💻</span>
        <span className={`${styles.avatar} ${styles.a2}`}>👨‍🚀</span>
        <span className={`${styles.avatar} ${styles.a3}`}>🧑‍🔬</span>
      </div>
    </div>
  );
}
