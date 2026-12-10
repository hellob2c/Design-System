import React from 'react';
import styles from './ConversionFunnelSankey.module.css';

export interface ConversionFunnelSankeyProps {
  stages?: { name: string; count: number; pct: number }[];
}

export function ConversionFunnelSankey({
  stages = [
    { name: 'Landing Visited', count: 48200, pct: 100 },
    { name: 'Sign Up Initiated', count: 18400, pct: 38.1 },
    { name: 'Workspace Created', count: 9100, pct: 18.8 },
    { name: 'Upgraded to Paid', count: 2480, pct: 5.1 }
  ]
}: ConversionFunnelSankeyProps) {
  return (
    <div className={styles.card}>
      <div className={styles.title}>Acquisition Funnel Velocity</div>
      <div className={styles.stages}>
        {stages.map((s, idx) => (
          <div key={s.name} className={styles.stageRow}>
            <div className={styles.stageInfo}>
              <span className={styles.name}>{idx + 1}. {s.name}</span>
              <span className={styles.count}>{s.count.toLocaleString()} ({s.pct}%)</span>
            </div>
            <div className={styles.track}>
              <div className={styles.fill} style={{ width: `${s.pct}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
