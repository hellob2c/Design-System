'use client';

import React from 'react';
import styles from './BentoTiltCard.module.css';

export interface BentoTiltCardProps {
  className?: string;
}

export function BentoTiltCard({ className = '' }: BentoTiltCardProps) {
  return (
    <div className={`${styles.card} ${className}`}>
      <div className={styles.top}>
        <span className={styles.pill}>ANALYTICS ENGINE</span>
        <span className={styles.icon}>📈</span>
      </div>
      <div className={styles.title}>Unified Ingress Pipeline</div>
      <div className={styles.metric}>4.8M ops/sec</div>
    </div>
  );
}
