'use client';

import React from 'react';
import styles from './BreadcrumbSlidePill.module.css';

export interface BreadcrumbSlidePillProps {
  className?: string;
}

export function BreadcrumbSlidePill({ className = '' }: BreadcrumbSlidePillProps) {
  return (
    <div className={`${styles.wrap} ${className}`}>
      <span className={styles.crumb}>Projects</span>
      <span className={styles.sep}>/</span>
      <div className={styles.expandableCrumb}>
        <span>Clusters</span>
        <span className={styles.extra}>&nbsp;(3 nodes)</span>
      </div>
      <span className={styles.sep}>/</span>
      <span className={styles.active}>Pod 01</span>
    </div>
  );
}
