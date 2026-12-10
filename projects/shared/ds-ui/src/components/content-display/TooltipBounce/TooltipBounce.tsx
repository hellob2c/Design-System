'use client';

import React, { useState } from 'react';
import styles from './TooltipBounce.module.css';

export interface TooltipBounceProps {
  className?: string;
}

export function TooltipBounce({ className = '' }: TooltipBounceProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={`${styles.wrap} ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <button type="button" className={styles.btn}>Hover Me</button>
      {hovered && (
        <div className={styles.popover}>
          <span>⚡ Zero Config Edge</span>
          <div className={styles.arrow} />
        </div>
      )}
    </div>
  );
}
