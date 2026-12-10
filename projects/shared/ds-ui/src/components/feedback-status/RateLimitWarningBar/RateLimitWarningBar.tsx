'use client';

import React, { useState, useEffect } from 'react';
import styles from './RateLimitWarningBar.module.css';

export interface RateLimitWarningBarProps {
  remaining?: number;
  total?: number;
  resetSec?: number;
}

export function RateLimitWarningBar({
  remaining = 14,
  total = 1000,
  resetSec = 42
}: RateLimitWarningBarProps) {
  const [seconds, setSeconds] = useState(resetSec);

  useEffect(() => {
    if (seconds <= 0) return;
    const t = setInterval(() => setSeconds(s => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, [seconds]);

  return (
    <div className={styles.banner}>
      <div className={styles.icon}>⏳</div>
      <div className={styles.info}>
        <div className={styles.title}>API Rate Limit Low ({remaining} / {total} calls remaining)</div>
        <div className={styles.sub}>Automatic quota window replenishment in {seconds} seconds.</div>
      </div>
      <button className={styles.upgradeBtn}>Upgrade Tier</button>
    </div>
  );
}
