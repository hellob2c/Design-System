'use client';

import React from 'react';
import styles from './GlowBorderCard.module.css';

export interface GlowBorderCardProps {
  className?: string;
}

export function GlowBorderCard({ className = '' }: GlowBorderCardProps) {
  return (
    <div className={`${styles.container} ${className}`}>
      <div className={styles.glowAura} />
      <div className={styles.inner}>
        <div className={styles.label}>SYNTHETIC SECURITY</div>
        <h4 className={styles.h}>Zero-Trust Gateways</h4>
        <p className={styles.p}>Continuous perimeter authentication across edge points.</p>
      </div>
    </div>
  );
}
