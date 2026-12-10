'use client';

import React from 'react';
import styles from './AttentionPulseRibbon.module.css';

export interface AttentionPulseRibbonProps {
  className?: string;
}

export function AttentionPulseRibbon({ className = '' }: AttentionPulseRibbonProps) {
  return (
    <div className={`${styles.wrap} ${className}`}>
      <div className={styles.ribbon}>
        <span className={styles.glow} />
        <span>LIMITED: 50% OFF</span>
      </div>
    </div>
  );
}
