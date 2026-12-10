'use client';

import React, { useState, useEffect } from 'react';
import styles from './RealtimeVitalsGauge.module.css';

export interface RealtimeVitalsGaugeProps {
  label?: string;
  initialValue?: number;
  unit?: string;
  className?: string;
}

export function RealtimeVitalsGauge({
  label = 'Edge CPU Load',
  initialValue = 48,
  unit = '%',
  className = ''
}: RealtimeVitalsGaugeProps) {
  const [val, setVal] = useState(initialValue);

  useEffect(() => {
    const timer = setInterval(() => {
      setVal(v => {
        const delta = (Math.random() * 8) - 4;
        return Math.max(10, Math.min(95, Math.round(v + delta)));
      });
    }, 1800);
    return () => clearInterval(timer);
  }, []);

  const angle = (val / 100) * 180 - 90;

  return (
    <div className={`${styles.gaugeBox} ${className}`}>
      <div className={styles.top}>
        <span className={styles.title}>{label}</span>
        <span className={val > 80 ? styles.badgeCrit : val > 60 ? styles.badgeWarn : styles.badgeOk}>
          {val > 80 ? 'HIGH' : val > 60 ? 'ELEVATED' : 'STABLE'}
        </span>
      </div>
      <div className={styles.dialWrap}>
        <div className={styles.dialArc} />
        <div className={styles.needle} style={{ transform: `rotate(${angle}deg)` }} />
        <div className={styles.centerPivot} />
      </div>
      <div className={styles.valueRow}>
        <span className={styles.number}>{val}</span>
        <span className={styles.unit}>{unit}</span>
      </div>
    </div>
  );
}
