'use client';

import React from 'react';
import styles from './AuroraBackground.module.css';

export interface AuroraBackgroundProps {
  className?: string;
}

export function AuroraBackground({ className = '' }: AuroraBackgroundProps) {
  return (
    <div className={`${styles.wrap} ${className}`}>
      <div className={styles.auroraA} />
      <div className={styles.auroraB} />
      <div className={styles.content}>
        <span className={styles.badge}>AURORA ENGINE</span>
        <div className={styles.title}>Northern Lights Waveform</div>
      </div>
    </div>
  );
}
