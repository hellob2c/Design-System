'use client';

import React from 'react';
import styles from './LiveStreamIndicator.module.css';

export interface LiveStreamIndicatorProps {
  className?: string;
}

export function LiveStreamIndicator({ className = '' }: LiveStreamIndicatorProps) {
  return (
    <div className={`${styles.badge} ${className}`}>
      <span className={styles.dotWrap}>
        <span className={styles.pingRing} />
        <span className={styles.dot} />
      </span>
      <span className={styles.text}>LIVE NOW</span>
      <span className={styles.viewers}>1,482 Watching</span>
    </div>
  );
}
