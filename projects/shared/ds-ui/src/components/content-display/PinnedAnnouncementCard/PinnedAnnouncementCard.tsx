'use client';

import React from 'react';
import styles from './PinnedAnnouncementCard.module.css';

export interface PinnedAnnouncementCardProps {
  className?: string;
}

export function PinnedAnnouncementCard({ className = '' }: PinnedAnnouncementCardProps) {
  return (
    <div className={`${styles.card} ${className}`}>
      <div className={styles.top}>
        <span className={styles.pin}>📌 PINNED BY MODERATOR</span>
        <span className={styles.time}>Yesterday at 18:30</span>
      </div>
      <h4 className={styles.title}>Welcome to the v2.0 Platform Launch</h4>
      <p className={styles.desc}>
        Please read our pinned architecture roadmap before submitting benchmark PRs. Community office hours are hosted every Thursday at 4 PM UTC.
      </p>
    </div>
  );
}
