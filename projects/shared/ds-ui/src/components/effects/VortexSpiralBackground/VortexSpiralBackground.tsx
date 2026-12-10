'use client';

import React from 'react';
import styles from './VortexSpiralBackground.module.css';

export interface VortexSpiralBackgroundProps {
  className?: string;
}

export function VortexSpiralBackground({ className = '' }: VortexSpiralBackgroundProps) {
  return (
    <div className={`${styles.wrap} ${className}`}>
      <div className={styles.spiral} />
      <span className={styles.label}>Singularity Vortex</span>
    </div>
  );
}
