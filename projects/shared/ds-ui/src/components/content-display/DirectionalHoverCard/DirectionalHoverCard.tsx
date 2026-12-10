'use client';

import React, { useState } from 'react';
import styles from './DirectionalHoverCard.module.css';

export interface DirectionalHoverCardProps {
  className?: string;
}

export function DirectionalHoverCard({ className = '' }: DirectionalHoverCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={`${styles.card} ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className={styles.base}>
        <div className={styles.icon}>🎯</div>
        <div className={styles.label}>Hover Me</div>
      </div>
      <div className={`${styles.overlay} ${hovered ? styles.overlayIn : ''}`}>
        <div className={styles.overTitle}>Directional Entry</div>
        <div className={styles.overSub}>Smooth kinetic translation</div>
      </div>
    </div>
  );
}
