'use client';

import React from 'react';
import styles from './HologramScanlineLoader.module.css';

export interface HologramScanlineLoaderProps {
  className?: string;
}

export function HologramScanlineLoader({ className = '' }: HologramScanlineLoaderProps) {
  return (
    <div className={`${styles.screen} ${className}`}>
      <div className={styles.scanline} />
      <span className={styles.text}>SCANNING BIOMETRIC DATA...</span>
    </div>
  );
}
