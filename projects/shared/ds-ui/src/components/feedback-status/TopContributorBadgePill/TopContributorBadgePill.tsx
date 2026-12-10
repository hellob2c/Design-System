'use client';

import React from 'react';
import styles from './TopContributorBadgePill.module.css';

export interface TopContributorBadgePillProps {
  tier?: 'Gold Champion' | 'Silver Guide' | 'Bronze Helper';
  percentile?: string;
  className?: string;
}

export function TopContributorBadgePill({
  tier = 'Gold Champion',
  percentile = 'Top 1% Contributor',
  className = '',
}: TopContributorBadgePillProps) {
  const getColors = () => {
    switch (tier) {
      case 'Gold Champion': return styles.gold;
      case 'Silver Guide': return styles.silver;
      default: return styles.bronze;
    }
  };

  return (
    <div className={`${styles.pill} ${getColors()} ${className}`}>
      <span className={styles.icon}>
        {tier.includes('Gold') ? '👑' : tier.includes('Silver') ? '🥈' : '🥉'}
      </span>
      <div className={styles.texts}>
        <span className={styles.tierName}>{tier}</span>
        <span className={styles.pct}>{percentile}</span>
      </div>
    </div>
  );
}
