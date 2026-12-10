'use client';

import React from 'react';
import styles from './InfinityLoopPulse.module.css';

export interface InfinityLoopPulseProps {
  className?: string;
}

export function InfinityLoopPulse({ className = '' }: InfinityLoopPulseProps) {
  return (
    <div className={`${styles.wrap} ${className}`}>
      <span className={styles.loopTrack}>∞</span>
      <span className={styles.label}>Synchronizing State</span>
    </div>
  );
}
