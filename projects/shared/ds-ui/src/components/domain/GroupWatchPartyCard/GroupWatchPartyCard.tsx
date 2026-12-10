'use client';

import React from 'react';
import styles from './GroupWatchPartyCard.module.css';

export interface GroupWatchPartyCardProps {
  className?: string;
}

export function GroupWatchPartyCard({ className = '' }: GroupWatchPartyCardProps) {
  return (
    <div className={`${styles.card} ${className}`}>
      <div className={styles.top}>
        <span className={styles.badge}>🎬 SYNCED WATCH PARTY</span>
        <span className={styles.users}>👥 18 in Sync</span>
      </div>
      <div className={styles.title}>Keynote: Next.js 16 Runtime Internals</div>
      <div className={styles.scrubber}>
        <div className={styles.progress} />
      </div>
    </div>
  );
}
