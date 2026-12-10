'use client';
import React, { useState, useEffect } from 'react';
import { cn } from '../../../utils/cn';
import styles from './CountdownTimer.module.css';

export interface CountdownTimerProps {
  initialSeconds: number;
  onExpire?: () => void;
  className?: string;
}

export function CountdownTimer({ initialSeconds, onExpire, className }: CountdownTimerProps) {
  const [seconds, setSeconds] = useState(initialSeconds);

  useEffect(() => {
    if (seconds <= 0) {
      onExpire?.();
      return;
    }
    const timer = setInterval(() => {
      setSeconds((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [seconds, onExpire]);

  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  const pad = (n: number) => n.toString().padStart(2, '0');

  return (
    <div className={cn(styles.wrapper, className)}>
      <div className={styles.unit}>
        <span className={styles.num}>{pad(hrs)}</span>
        <span className={styles.lbl}>Hrs</span>
      </div>
      <span className={styles.sep}>:</span>
      <div className={styles.unit}>
        <span className={styles.num}>{pad(mins)}</span>
        <span className={styles.lbl}>Min</span>
      </div>
      <span className={styles.sep}>:</span>
      <div className={styles.unit}>
        <span className={styles.num}>{pad(secs)}</span>
        <span className={styles.lbl}>Sec</span>
      </div>
    </div>
  );
}
