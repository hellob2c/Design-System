'use client';

import React from 'react';
import styles from './MemberWarningPill.module.css';

export interface MemberWarningPillProps {
  currentStrikes?: number;
  maxStrikes?: number;
  lastInfractionReason?: string;
  className?: string;
}

export function MemberWarningPill({
  currentStrikes = 2,
  maxStrikes = 3,
  lastInfractionReason = 'Disrespectful language in general channel',
  className = '',
}: MemberWarningPillProps) {
  const isNearBan = currentStrikes >= maxStrikes - 1;

  return (
    <div className={`${styles.wrapper} ${className}`}>
      <div className={`${styles.pill} ${isNearBan ? styles.pillSevere : styles.pillCaution}`}>
        <span className={styles.icon}>⚠️</span>
        <span className={styles.strikeCount}>
          {currentStrikes} / {maxStrikes} Strikes
        </span>
        <span className={styles.statusLabel}>
          {currentStrikes >= maxStrikes ? 'Ban Imminent' : 'Under Observation'}
        </span>
      </div>
      {lastInfractionReason && (
        <span className={styles.reasonText}>Latest: "{lastInfractionReason}"</span>
      )}
    </div>
  );
}
