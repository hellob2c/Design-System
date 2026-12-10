'use client';

import React from 'react';
import styles from './DotPatternGrid.module.css';

export interface DotPatternGridProps {
  className?: string;
}

export function DotPatternGrid({ className = '' }: DotPatternGridProps) {
  return (
    <div className={`${styles.box} ${className}`}>
      <div className={styles.dotsPattern} />
      <div className={styles.inner}>
        <span>Dot Matrix Lattice</span>
      </div>
    </div>
  );
}
