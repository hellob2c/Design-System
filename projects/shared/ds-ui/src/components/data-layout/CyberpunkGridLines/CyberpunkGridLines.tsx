'use client';

import React from 'react';
import styles from './CyberpunkGridLines.module.css';

export interface CyberpunkGridLinesProps {
  className?: string;
}

export function CyberpunkGridLines({ className = '' }: CyberpunkGridLinesProps) {
  return (
    <div className={`${styles.wrap} ${className}`}>
      <div className={styles.gridPlane} />
      <span className={styles.text}>RETRO SYNTHWAVE GRID</span>
    </div>
  );
}
