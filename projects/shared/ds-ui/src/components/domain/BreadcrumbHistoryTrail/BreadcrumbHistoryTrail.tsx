'use client';

import React from 'react';
import styles from './BreadcrumbHistoryTrail.module.css';

export interface BreadcrumbHistoryTrailProps {
  className?: string;
}

export function BreadcrumbHistoryTrail({ className = '' }: BreadcrumbHistoryTrailProps) {
  return (
    <div className={`${styles.trail} ${className}`}>
      <span className={styles.node}>Workspaces</span>
      <span className={styles.sep}>›</span>
      <span className={styles.node}>Production</span>
      <span className={styles.sep}>›</span>
      <span className={styles.current}>Edge Functions</span>
    </div>
  );
}
