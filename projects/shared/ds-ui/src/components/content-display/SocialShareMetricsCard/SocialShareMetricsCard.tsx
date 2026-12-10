'use client';

import React from 'react';
import styles from './SocialShareMetricsCard.module.css';

export interface SocialShareMetricsCardProps {
  className?: string;
}

export function SocialShareMetricsCard({ className = '' }: SocialShareMetricsCardProps) {
  return (
    <div className={`${styles.card} ${className}`}>
      <div className={styles.title}>Virality & Social Referrals</div>
      <div className={styles.grid}>
        <div className={styles.item}>
          <span className={styles.icon}>𝕏</span>
          <span className={styles.val}>4.8k</span>
        </div>
        <div className={styles.item}>
          <span className={styles.icon}>in</span>
          <span className={styles.val}>1.9k</span>
        </div>
        <div className={styles.item}>
          <span className={styles.icon}>Y</span>
          <span className={styles.val}>840</span>
        </div>
      </div>
    </div>
  );
}
