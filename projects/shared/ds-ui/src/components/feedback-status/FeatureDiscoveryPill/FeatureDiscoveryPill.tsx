'use client';

import React from 'react';
import styles from './FeatureDiscoveryPill.module.css';

export interface FeatureDiscoveryPillProps {
  className?: string;
}

export function FeatureDiscoveryPill({ className = '' }: FeatureDiscoveryPillProps) {
  return (
    <div className={`${styles.wrap} ${className}`}>
      <span className={styles.pill}>
        <span className={styles.sparkle}>✦</span>
        <span>NEW: Turbopack 16.4 Bundler Active</span>
      </span>
    </div>
  );
}
