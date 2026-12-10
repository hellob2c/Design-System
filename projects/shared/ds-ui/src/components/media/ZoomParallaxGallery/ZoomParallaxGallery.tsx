'use client';

import React from 'react';
import styles from './ZoomParallaxGallery.module.css';

export interface ZoomParallaxGalleryProps {
  className?: string;
}

export function ZoomParallaxGallery({ className = '' }: ZoomParallaxGalleryProps) {
  return (
    <div className={`${styles.gallery} ${className}`}>
      <div className={styles.item}>Photo 1</div>
      <div className={styles.item}>Photo 2</div>
      <div className={styles.item}>Photo 3</div>
    </div>
  );
}
