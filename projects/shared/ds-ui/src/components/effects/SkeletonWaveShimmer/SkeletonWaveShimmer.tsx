'use client';

import React from 'react';
import styles from './SkeletonWaveShimmer.module.css';

export interface SkeletonWaveShimmerProps {
  className?: string;
}

export function SkeletonWaveShimmer({ className = '' }: SkeletonWaveShimmerProps) {
  return (
    <div className={`${styles.card} ${className}`}>
      <div className={styles.avatar} />
      <div className={styles.lines}>
        <div className={styles.lineLong} />
        <div className={styles.lineShort} />
      </div>
    </div>
  );
}
