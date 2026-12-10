'use client';

import React from 'react';
import styles from './FeatureAdoptionSankey.module.css';

export interface FeatureAdoptionSankeyProps {
  className?: string;
}

export function FeatureAdoptionSankey({ className = '' }: FeatureAdoptionSankeyProps) {
  const steps = [
    { label: 'Discovered Feature', count: '100%', val: 100 },
    { label: 'First Click / Try', count: '64.2%', val: 64.2 },
    { label: 'Completed Action', count: '41.8%', val: 41.8 },
    { label: 'Retained Week 4', count: '28.5%', val: 28.5 }
  ];

  return (
    <div className={`${styles.box} ${className}`}>
      <div className={styles.top}>
        <span className={styles.title}>Feature Stickiness Funnel</span>
        <span className={styles.badge}>Next-Gen AI Assist</span>
      </div>
      <div className={styles.flow}>
        {steps.map((st, i) => (
          <div key={st.label} className={styles.step}>
            <div className={styles.meta}>
              <span className={styles.name}>{i + 1}. {st.label}</span>
              <span className={styles.pct}>{st.count}</span>
            </div>
            <div className={styles.bar}>
              <div className={styles.fill} style={{ width: `${st.val}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
