'use client';

import React from 'react';
import styles from './PulsingRadarScanner.module.css';

export interface PulsingRadarScannerProps {
  className?: string;
}

export function PulsingRadarScanner({ className = '' }: PulsingRadarScannerProps) {
  return (
    <div className={`${styles.wrap} ${className}`}>
      <div className={styles.radarCircle}>
        <div className={styles.beamSweep} />
        <span className={`${styles.blip} ${styles.blip1}`} />
        <span className={`${styles.blip} ${styles.blip2}`} />
      </div>
      <span className={styles.status}>Radar Scanning Sector 4</span>
    </div>
  );
}
