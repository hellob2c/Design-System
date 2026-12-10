'use client';

import React, { useState, useEffect } from 'react';
import styles from './FlipClockCountdown.module.css';

export interface FlipClockCountdownProps {
  className?: string;
}

export function FlipClockCountdown({ className = '' }: FlipClockCountdownProps) {
  const [sec, setSec] = useState(59);

  useEffect(() => {
    const t = setInterval(() => {
      setSec(s => (s > 0 ? s - 1 : 59));
    }, 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className={`${styles.clock} ${className}`}>
      <div className={styles.card}>
        <span className={styles.num}>04</span>
        <span className={styles.label}>MIN</span>
      </div>
      <span className={styles.colon}>:</span>
      <div className={styles.card}>
        <span className={styles.num}>{String(sec).padStart(2, '0')}</span>
        <span className={styles.label}>SEC</span>
      </div>
    </div>
  );
}
