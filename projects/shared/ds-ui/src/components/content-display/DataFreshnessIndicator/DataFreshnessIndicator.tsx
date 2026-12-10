'use client';

import React, { useState } from 'react';
import styles from './DataFreshnessIndicator.module.css';

export interface DataFreshnessIndicatorProps {
  className?: string;
}

export function DataFreshnessIndicator({ className = '' }: DataFreshnessIndicatorProps) {
  const [secondsAgo, setSecondsAgo] = useState(14);
  const [refreshing, setRefreshing] = useState(false);

  const refresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setSecondsAgo(0);
      setRefreshing(false);
    }, 400);
  };

  return (
    <div className={`${styles.box} ${className}`}>
      <div className={styles.left}>
        <span className={styles.pulseDot} />
        <span className={styles.label}>
          {secondsAgo === 0 ? 'Fresh snapshot just now' : `Synced ${secondsAgo}s ago from read replica`}
        </span>
      </div>
      <button type="button" className={styles.btn} onClick={refresh} disabled={refreshing}>
        {refreshing ? 'Syncing...' : '↻ Refresh'}
      </button>
    </div>
  );
}
