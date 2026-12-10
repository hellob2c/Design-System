'use client';

import React, { useState } from 'react';
import styles from './ParticleExplosionBadge.module.css';

export interface ParticleExplosionBadgeProps {
  className?: string;
}

export function ParticleExplosionBadge({ className = '' }: ParticleExplosionBadgeProps) {
  const [burst, setBurst] = useState(false);

  const trigger = () => {
    setBurst(true);
    setTimeout(() => setBurst(false), 600);
  };

  return (
    <div className={`${styles.wrap} ${className}`} onClick={trigger}>
      {burst && (
        <div className={styles.sparks}>
          <span className={`${styles.p} ${styles.p1}`}>✦</span>
          <span className={`${styles.p} ${styles.p2}`}>★</span>
          <span className={`${styles.p} ${styles.p3}`}>✦</span>
          <span className={`${styles.p} ${styles.p4}`}>★</span>
        </div>
      )}
      <button type="button" className={styles.badge}>
        🏆 Level 10 Achieved!
      </button>
    </div>
  );
}
