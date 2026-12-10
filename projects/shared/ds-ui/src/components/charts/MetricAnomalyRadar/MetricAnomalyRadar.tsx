'use client';

import React from 'react';
import styles from './MetricAnomalyRadar.module.css';

export interface MetricAnomalyRadarProps {
  className?: string;
}

export function MetricAnomalyRadar({ className = '' }: MetricAnomalyRadarProps) {
  const anomalies = [
    { metric: 'Auth Token Revocations', zScore: '+3.8σ', severity: 'Critical', time: '2m ago' },
    { metric: 'Ingress Payloads > 10MB', zScore: '+2.4σ', severity: 'Warning', time: '14m ago' },
    { metric: 'DNS Lookup Fallbacks', zScore: '+1.9σ', severity: 'Elevated', time: '41m ago' }
  ];

  return (
    <div className={`${styles.card} ${className}`}>
      <div className={styles.header}>
        <span className={styles.title}>Outlier & Anomaly Radar</span>
        <span className={styles.badge}>Live Z-Score</span>
      </div>
      <div className={styles.list}>
        {anomalies.map((a) => (
          <div key={a.metric} className={styles.item}>
            <div className={styles.info}>
              <span className={styles.name}>{a.metric}</span>
              <span className={styles.time}>{a.time}</span>
            </div>
            <div className={styles.scoreWrap}>
              <span className={a.severity === 'Critical' ? styles.zCrit : styles.zWarn}>{a.zScore}</span>
              <span className={styles.sev}>{a.severity}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
