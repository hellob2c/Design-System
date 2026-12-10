'use client';

import React from 'react';
import styles from './GroupBadgeShowcase.module.css';

export interface GroupBadgeShowcaseProps {
  className?: string;
}

export function GroupBadgeShowcase({ className = '' }: GroupBadgeShowcaseProps) {
  const badges = [
    { icon: '👑', label: 'Founding Member', color: '#f59e0b' },
    { icon: '⚡', label: 'Top Contributor', color: '#38bdf8' },
    { icon: '🛡️', label: 'Peer Reviewer', color: '#10b981' },
    { icon: '💎', label: 'Tier 3 Sponsor', color: '#a855f7' }
  ];

  return (
    <div className={`${styles.wrap} ${className}`}>
      <span className={styles.title}>COMMUNITY HONORS & RECOGNITION</span>
      <div className={styles.grid}>
        {badges.map((b) => (
          <div key={b.label} className={styles.badgeCard}>
            <span className={styles.icon}>{b.icon}</span>
            <span className={styles.label} style={{ color: b.color }}>{b.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
