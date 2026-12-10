import React from 'react';
import styles from './LiveMetricsSparkGrid.module.css';

export interface LiveMetricsSparkGridProps {
  metrics?: { label: string; val: string; trend: number[] }[];
}

export function LiveMetricsSparkGrid({
  metrics = [
    { label: 'Ingress QPS', val: '14,820', trend: [10, 14, 12, 19, 17, 24, 28] },
    { label: 'P99 Latency', val: '18.4ms', trend: [24, 22, 19, 18, 17, 18, 18] },
    { label: 'Edge Cache Hit', val: '98.4%', trend: [94, 95, 96, 98, 97, 98, 99] }
  ]
}: LiveMetricsSparkGridProps) {
  return (
    <div className={styles.grid}>
      {metrics.map((m) => (
        <div key={m.label} className={styles.card}>
          <div className={styles.label}>{m.label}</div>
          <div className={styles.val}>{m.val}</div>
          <div className={styles.sparkRow}>
            {m.trend.map((pt, i) => (
              <span key={i} className={styles.bar} style={{ height: `${(pt / 100) * 20 + 4}px` }} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
