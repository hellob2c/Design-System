'use client';

import React from 'react';
import styles from './NoiseTextureCard.module.css';

export interface NoiseTextureCardProps {
  className?: string;
}

export function NoiseTextureCard({ className = '' }: NoiseTextureCardProps) {
  return (
    <div className={`${styles.card} ${className}`}>
      <div className={styles.noiseOverlay} />
      <div className={styles.content}>
        <span className={styles.tag}>ANALOG TEXTURE</span>
        <div className={styles.title}>Film Grain Aesthetic</div>
        <p className={styles.text}>Procedural micro-noise creating tactile depth.</p>
      </div>
    </div>
  );
}
