'use client';
import React from 'react';
import styles from './WaterfallChart.module.css';

export interface WaterfallStep {
  label: string;
  amount: number;
  type: 'base' | 'add' | 'subtract' | 'total';
}

export interface WaterfallChartProps {
  title?: string;
  steps?: WaterfallStep[];
}

export const WaterfallChart: React.FC<WaterfallChartProps> = ({
  title = 'Q4 Plant Yield Reconciliation (MT)',
  steps = [
    { label: 'Raw Melt', amount: 500, type: 'base' },
    { label: 'Recovery', amount: 45, type: 'add' },
    { label: 'Slag Loss', amount: -65, type: 'subtract' },
    { label: 'Crop Ends', amount: -28, type: 'subtract' },
    { label: 'Net Prime', amount: 452, type: 'total' }
  ]
}) => {
  return (
    <div className={styles.wrapper}>
      {title && <span className={styles.title}>{title}</span>}
      <div className={styles.chartRow}>
        {steps.map((st, i) => (
          <div key={i} className={styles.col}>
            <span className={styles.amount}>
              {st.amount > 0 && st.type !== 'total' ? '+' : ''}{st.amount}
            </span>
            <div className={[styles.bar, styles[st.type]].join(' ')} style={{ height: Math.min(Math.abs(st.amount) * 0.18, 70) + 16 }} />
            <span className={styles.stepLabel}>{st.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
