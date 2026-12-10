'use client';

import React from 'react';
import styles from './TracingBeamCard.module.css';

export interface TracingBeamCardProps {
  className?: string;
}

export function TracingBeamCard({ className = '' }: TracingBeamCardProps) {
  return (
    <div className={`${styles.wrap} ${className}`}>
      <div className={styles.beamTrack} />
      <div className={styles.beamHead} />
      <div className={styles.body}>
        <div className={styles.header}>Tracing Beam Flow</div>
        <p className={styles.text}>A continuous stream of light traversing the vertical spine.</p>
      </div>
    </div>
  );
}
