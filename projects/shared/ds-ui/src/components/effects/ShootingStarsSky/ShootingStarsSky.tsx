'use client';

import React from 'react';
import styles from './ShootingStarsSky.module.css';

export interface ShootingStarsSkyProps {
  className?: string;
}

export function ShootingStarsSky({ className = '' }: ShootingStarsSkyProps) {
  return (
    <div className={`${styles.sky} ${className}`}>
      <span className={`${styles.star} ${styles.s1}`} />
      <span className={`${styles.star} ${styles.s2}`} />
      <span className={`${styles.star} ${styles.s3}`} />
      <div className={styles.centerText}>Cosmic Night Sky</div>
    </div>
  );
}
