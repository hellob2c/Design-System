'use client';

import React from 'react';
import styles from './ShimmerButton.module.css';

export interface ShimmerButtonProps {
  children?: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

export function ShimmerButton({ children = 'Start Free Trial ✦', onClick, className = '' }: ShimmerButtonProps) {
  return (
    <button type="button" className={`${styles.button} ${className}`} onClick={onClick}>
      <span className={styles.shimmerSweep} />
      <span className={styles.content}>{children}</span>
    </button>
  );
}
