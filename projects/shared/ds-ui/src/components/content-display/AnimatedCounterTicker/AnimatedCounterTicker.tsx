'use client';

import React, { useState, useEffect } from 'react';
import styles from './AnimatedCounterTicker.module.css';

export interface AnimatedCounterTickerProps {
  className?: string;
}

export function AnimatedCounterTicker({ className = '' }: AnimatedCounterTickerProps) {
  const [count, setCount] = useState(992);

  useEffect(() => {
    const t = setInterval(() => {
      setCount(c => c + Math.floor(Math.random() * 5) + 1);
    }, 2000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className={`${styles.card} ${className}`}>
      <span className={styles.title}>Global RPS Throughput</span>
      <div className={styles.tickerVal}>
        <span className={styles.pulse}>⚡</span>
        <span className={styles.num}>{count.toLocaleString()}</span>
        <span className={styles.unit}>req/s</span>
      </div>
    </div>
  );
}
