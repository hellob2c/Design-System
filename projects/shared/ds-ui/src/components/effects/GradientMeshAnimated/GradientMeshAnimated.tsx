'use client';

import React from 'react';
import styles from './GradientMeshAnimated.module.css';

export interface GradientMeshAnimatedProps {
  className?: string;
}

export function GradientMeshAnimated({ className = '' }: GradientMeshAnimatedProps) {
  return (
    <div className={`${styles.wrap} ${className}`}>
      <div className={styles.blob1} />
      <div className={styles.blob2} />
      <span className={styles.text}>Morphing Fluid Mesh</span>
    </div>
  );
}
