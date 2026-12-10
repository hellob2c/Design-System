'use client';

import React, { useState } from 'react';
import styles from './LiveParticipantCounter.module.css';

export interface LiveParticipantCounterProps {
  initialListeners?: number;
  initialSpeakers?: number;
  peakCount?: number;
  className?: string;
}

export function LiveParticipantCounter({
  initialListeners = 1420,
  initialSpeakers = 6,
  peakCount = 1890,
  className = '',
}: LiveParticipantCounterProps) {
  const [listeners, setListeners] = useState(initialListeners);
  const [speakers] = useState(initialSpeakers);
  const [showDetails, setShowDetails] = useState(false);

  const total = listeners + speakers;

  return (
    <div className={`${styles.card} ${className}`} onClick={() => setShowDetails(!showDetails)}>
      <div className={styles.mainRow}>
        <div className={styles.beacon}>
          <span className={styles.beaconDot} />
          <span className={styles.liveTag}>LIVE</span>
        </div>
        <div className={styles.counter}>
          <span className={styles.number}>{total.toLocaleString()}</span>
          <span className={styles.label}>in room</span>
        </div>
        <button className={styles.toggleBtn}>
          {showDetails ? '▲' : '▼'}
        </button>
      </div>

      {showDetails && (
        <div className={styles.breakdown}>
          <div className={styles.stat}>
            <span className={styles.statVal}>🎙️ {speakers}</span>
            <span className={styles.statLabel}>Speakers</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statVal}>🎧 {listeners.toLocaleString()}</span>
            <span className={styles.statLabel}>Listeners</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statVal}>📈 {peakCount.toLocaleString()}</span>
            <span className={styles.statLabel}>Peak</span>
          </div>
        </div>
      )}
    </div>
  );
}
