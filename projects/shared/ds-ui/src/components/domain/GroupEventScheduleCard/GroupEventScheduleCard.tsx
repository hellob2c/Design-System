'use client';

import React, { useState } from 'react';
import styles from './GroupEventScheduleCard.module.css';

export interface GroupEventScheduleCardProps {
  className?: string;
}

export function GroupEventScheduleCard({ className = '' }: GroupEventScheduleCardProps) {
  const [rsvp, setRsvp] = useState(false);

  return (
    <div className={`${styles.card} ${className}`}>
      <div className={styles.dateCol}>
        <span className={styles.month}>NOV</span>
        <span className={styles.day}>24</span>
      </div>
      <div className={styles.details}>
        <div className={styles.title}>AMA: Building Multi-Agent Swarms</div>
        <div className={styles.meta}>Thursday • 5:00 PM UTC • Live Voice Stage</div>
      </div>
      <button
        type="button"
        className={`${styles.rsvpBtn} ${rsvp ? styles.rsvpActive : ''}`}
        onClick={() => setRsvp(!rsvp)}
      >
        {rsvp ? '✓ Attending' : 'RSVP'}
      </button>
    </div>
  );
}
