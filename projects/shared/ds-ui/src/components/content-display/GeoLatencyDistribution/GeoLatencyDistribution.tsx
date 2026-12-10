'use client';

import React from 'react';
import styles from './GeoLatencyDistribution.module.css';

export interface GeoLatencyDistributionProps {
  className?: string;
}

export function GeoLatencyDistribution({ className = '' }: GeoLatencyDistributionProps) {
  const regions = [
    { code: 'US-East', city: 'N. Virginia', ms: 14, good: true },
    { code: 'EU-West', city: 'Frankfurt', ms: 22, good: true },
    { code: 'AP-East', city: 'Tokyo', ms: 68, good: true },
    { code: 'SA-East', city: 'São Paulo', ms: 118, good: false }
  ];

  return (
    <div className={`${styles.wrap} ${className}`}>
      <div className={styles.top}>
        <span className={styles.title}>Global Edge Latency (DNS Anycast)</span>
        <span className={styles.avg}>Avg: 28ms</span>
      </div>
      <div className={styles.list}>
        {regions.map((r) => (
          <div key={r.code} className={styles.row}>
            <div className={styles.regMeta}>
              <span className={styles.code}>{r.code}</span>
              <span className={styles.city}>{r.city}</span>
            </div>
            <span className={r.good ? styles.msGood : styles.msHigh}>{r.ms}ms</span>
          </div>
        ))}
      </div>
    </div>
  );
}
