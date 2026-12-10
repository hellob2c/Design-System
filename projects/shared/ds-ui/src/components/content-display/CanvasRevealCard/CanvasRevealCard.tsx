'use client';

import React, { useState } from 'react';
import styles from './CanvasRevealCard.module.css';

export interface CanvasRevealCardProps {
  className?: string;
}

export function CanvasRevealCard({ className = '' }: CanvasRevealCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={`${styles.card} ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className={`${styles.dotGrid} ${hovered ? styles.dotGridActive : ''}`} />
      <div className={styles.content}>
        <div className={styles.symbol}>◈</div>
        <div className={styles.title}>Canvas Matrix Reveal</div>
        <p className={styles.desc}>Hover to illuminate the underlying cyber-mesh field.</p>
      </div>
    </div>
  );
}
