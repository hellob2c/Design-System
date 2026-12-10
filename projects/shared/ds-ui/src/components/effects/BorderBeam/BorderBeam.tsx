'use client';

import React from 'react';
import styles from './BorderBeam.module.css';

export interface BorderBeamProps {
  className?: string;
}

export function BorderBeam({ className = '' }: BorderBeamProps) {
  return (
    <div className={`${styles.box} ${className}`}>
      <span className={styles.beam} />
      <div className={styles.inner}>
        <span>Border Beam Highlight</span>
      </div>
    </div>
  );
}
