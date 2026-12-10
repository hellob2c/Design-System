import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './FunnelChart.module.css';

export interface FunnelStep {
  label: string;
  value: number;
}

export interface FunnelChartProps {
  steps: FunnelStep[];
  className?: string;
}

export function FunnelChart({ steps = [], className }: FunnelChartProps) {
  const max = steps[0]?.value || 100;
  return (
    <div className={cn(styles.wrapper, className)}>
      {steps.map((st, i) => {
        const pct = Math.max(Math.round((st.value / max) * 100), 15);
        return (
          <div key={i} className={styles.step}>
            <div className={styles.bar} style={{ width: `${pct}%` }}>
              <span className={styles.label}>{st.label}</span>
              <span className={styles.val}>{st.value} MT</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
