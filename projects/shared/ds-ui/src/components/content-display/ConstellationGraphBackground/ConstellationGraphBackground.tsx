'use client';

import React from 'react';
import styles from './ConstellationGraphBackground.module.css';

export interface ConstellationGraphBackgroundProps {
  className?: string;
}

export function ConstellationGraphBackground({ className = '' }: ConstellationGraphBackgroundProps) {
  return (
    <div className={`${styles.box} ${className}`}>
      <div className={`${styles.node} ${styles.n1}`} />
      <div className={`${styles.node} ${styles.n2}`} />
      <div className={`${styles.node} ${styles.n3}`} />
      <div className={styles.line1} />
      <div className={styles.line2} />
      <span className={styles.title}>Neural Mesh Lattice</span>
    </div>
  );
}
