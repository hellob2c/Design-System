'use client';

import React, { useState } from 'react';
import styles from './ExpandableAlertBanner.module.css';

export interface ExpandableAlertBannerProps {
  className?: string;
}

export function ExpandableAlertBanner({ className = '' }: ExpandableAlertBannerProps) {
  const [closed, setClosed] = useState(false);
  if (closed) return null;

  return (
    <div className={`${styles.banner} ${className}`}>
      <span className={styles.icon}>⚠️</span>
      <div className={styles.text}>
        <strong>Cluster Maintenance:</strong> Edge gateway rolling restarts scheduled for 02:00 UTC.
      </div>
      <button type="button" className={styles.close} onClick={() => setClosed(true)}>✕</button>
    </div>
  );
}
