'use client';

import React, { useState, useEffect } from 'react';
import styles from './NumberTicker.module.css';

export interface NumberTickerProps {
  target?: number;
  suffix?: string;
  className?: string;
}

export function NumberTicker({ target = 14820, suffix = '+ Active Users', className = '' }: NumberTickerProps) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1200;
    const stepTime = 20;
    const steps = duration / stepTime;
    const increment = target / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setVal(target);
        clearInterval(timer);
      } else {
        setVal(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [target]);

  return (
    <div className={`${styles.box} ${className}`}>
      <span className={styles.number}>{val.toLocaleString()}</span>
      <span className={styles.suffix}>{suffix}</span>
    </div>
  );
}
