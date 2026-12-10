'use client';

import React from 'react';
import styles from './GraphqlResolverProfiler.module.css';

export interface GraphqlResolverProfilerProps {
  className?: string;
}

export function GraphqlResolverProfiler({ className = '' }: GraphqlResolverProfilerProps) {
  const spans = [
    { name: 'Query.viewer', ms: 12, pct: 100 },
    { name: 'User.organizations (DataLoader cached)', ms: 2, pct: 16 },
    { name: 'User.billingHistory (DB Index Scan)', ms: 34, pct: 68 }
  ];

  return (
    <div className={`${styles.box} ${className}`}>
      <div className={styles.top}>
        <span className={styles.title}>GraphQL Resolver Timeline</span>
        <span className={styles.total}>Total: 48ms</span>
      </div>
      <div className={styles.spans}>
        {spans.map((s) => (
          <div key={s.name} className={styles.spanRow}>
            <div className={styles.meta}>
              <span className={styles.name}>{s.name}</span>
              <span className={styles.ms}>{s.ms}ms</span>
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
