'use client';

import React from 'react';
import styles from './InfiniteParticleOrb.module.css';

export interface InfiniteParticleOrbProps {
  className?: string;
}

export function InfiniteParticleOrb({ className = '' }: InfiniteParticleOrbProps) {
  return (
    <div className={`${styles.wrap} ${className}`}>
      <div className={styles.orbCore} />
      <div className={styles.halo1} />
      <div className={styles.halo2} />
    </div>
  );
}
