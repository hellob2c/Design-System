'use client';

import React from 'react';
import styles from './CiCdPipelineMatrix.module.css';

export interface CiCdPipelineMatrixProps {
  className?: string;
}

export function CiCdPipelineMatrix({ className = '' }: CiCdPipelineMatrixProps) {
  const jobs = [
    { name: 'lint-typescript', time: '42s', ok: true },
    { name: 'unit-turbopack (node 20)', time: '1m 18s', ok: true },
    { name: 'e2e-playwright (chromium)', time: '2m 45s', ok: true },
  ];

  return (
    <div className={`${styles.box} ${className}`}>
      <div className={styles.header}>
        <span className={styles.title}>Pipeline: CI Build #819</span>
        <span className={styles.tag}>Commit: 84a1e9b</span>
      </div>
      <div className={styles.jobList}>
        {jobs.map((j) => (
          <div key={j.name} className={styles.jobRow}>
            <div className={styles.left}>
              <span className={styles.check}>✓</span>
              <span className={styles.name}>{j.name}</span>
            </div>
            <span className={styles.time}>{j.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
