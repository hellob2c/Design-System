'use client';

import React, { useState } from 'react';
import styles from './TiltThumbnailHover.module.css';

export interface TiltThumbnailHoverProps {
  className?: string;
}

export function TiltThumbnailHover({ className = '' }: TiltThumbnailHoverProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={`${styles.card} ${hovered ? styles.cardTilt : ''} ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className={styles.playIcon}>▶</div>
      <div className={styles.title}>Architecture Keynote 2026</div>
    </div>
  );
}
