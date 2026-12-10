'use client';

import React from 'react';
import styles from './QuickStartChecklist.module.css';

export interface QuickStartChecklistProps {
  className?: string;
}

export function QuickStartChecklist({ className = '' }: QuickStartChecklistProps) {
  return (
    <div className={`${styles.card} ${className}`}>
      <div className={styles.top}>
        <span className={styles.title}>Developer Quickstart</span>
        <span className={styles.step}>2 of 3 steps</span>
      </div>
      <div className={styles.steps}>
        <div className={styles.done}>✓ 1. Install CLI (`npm i -g agy-cli`)</div>
        <div className={styles.done}>✓ 2. Initialize project keys</div>
        <div className={styles.curr}>⏳ 3. Deploy your first edge function</div>
      </div>
    </div>
  );
}
