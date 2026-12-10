'use client';

import React from 'react';
import styles from './BeamsBackground.module.css';

export interface BeamsBackgroundProps {
  className?: string;
}

export function BeamsBackground({ className = '' }: BeamsBackgroundProps) {
  return (
    <div className={`${styles.box} ${className}`}>
      <div className={styles.beamA} />
      <div className={styles.beamB} />
      <span className={styles.title}>Intersecting Laser Beams</span>
    </div>
  );
}
