'use client';

import React from 'react';
import styles from './GroupMediaGalleryGrid.module.css';

export interface GroupMediaGalleryGridProps {
  className?: string;
}

export function GroupMediaGalleryGrid({ className = '' }: GroupMediaGalleryGridProps) {
  const items = ['Architecture.png', 'Benchmark.svg', 'Flowchart.png', '+14 more'];

  return (
    <div className={`${styles.wrap} ${className}`}>
      <span className={styles.title}>SHARED ASSETS & ARTIFACTS</span>
      <div className={styles.grid}>
        {items.map((it, i) => (
          <div key={it} className={`${styles.thumb} ${i === 3 ? styles.more : ''}`}>
            <span>{it}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
