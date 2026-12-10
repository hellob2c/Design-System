import React from 'react';
import styles from './ApiLatencyPercentiles.module.css';

export interface ApiLatencyPercentilesProps {
  percentiles?: { p: string; ms: number; max: number; status: 'good' | 'warn' | 'alert' }[];
}

export function ApiLatencyPercentiles({
  percentiles = [
    { p: 'p50', ms: 14, max: 200, status: 'good' },
    { p: 'p90', ms: 38, max: 200, status: 'good' },
    { p: 'p95', ms: 74, max: 200, status: 'warn' },
    { p: 'p99', ms: 142, max: 200, status: 'alert' }
  ]
}: ApiLatencyPercentilesProps) {
  return (
    <div className={styles.box}>
      <div className={styles.top}>
        <span className={styles.title}>API Latency Percentiles</span>
        <span className={styles.sub}>Edge Global Gateway</span>
      </div>
      <div className={styles.list}>
        {percentiles.map((item) => (
          <div key={item.p} className={styles.row}>
            <span className={styles.pLabel}>{item.p}</span>
            <div className={styles.barTrack}>
              <div
                className={styles.barFill}
                style={{
                  width: `${(item.ms / item.max) * 100}%`,
                  background: item.status === 'good' ? '#10b981' : item.status === 'warn' ? '#f59e0b' : '#ef4444'
                }}
              />
            </div>
            <span className={styles.msVal}>{item.ms}ms</span>
          </div>
        ))}
      </div>
    </div>
  );
}
