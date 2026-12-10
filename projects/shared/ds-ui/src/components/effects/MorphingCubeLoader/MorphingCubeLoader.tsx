'use client';

import React from 'react';
import styles from './MorphingCubeLoader.module.css';

export interface MorphingCubeLoaderProps {
  className?: string;
}

export function MorphingCubeLoader({ className = '' }: MorphingCubeLoaderProps) {
  return (
    <div className={`${styles.wrap} ${className}`}>
      <div className={styles.cube} />
    </div>
  );
}
