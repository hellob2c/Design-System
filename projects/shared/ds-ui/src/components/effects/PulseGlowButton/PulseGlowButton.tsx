'use client';

import React from 'react';
import styles from './PulseGlowButton.module.css';

export interface PulseGlowButtonProps {
  label?: string;
  className?: string;
}

export function PulseGlowButton({ label = 'Instant Deploy 🚀', className = '' }: PulseGlowButtonProps) {
  return (
    <button type="button" className={`${styles.btn} ${className}`}>
      <span className={styles.glowRing} />
      <span>{label}</span>
    </button>
  );
}
