'use client';

import React from 'react';
import styles from './VideoPlayPulseButton.module.css';

export interface VideoPlayPulseButtonProps {
  className?: string;
}

export function VideoPlayPulseButton({ className = '' }: VideoPlayPulseButtonProps) {
  return (
    <div className={`${styles.wrap} ${className}`}>
      <span className={styles.wave1} />
      <span className={styles.wave2} />
      <button type="button" className={styles.btn}>▶</button>
    </div>
  );
}
