'use client';

import React from 'react';
import styles from './InfiniteMarqueeTrack.module.css';

export interface InfiniteMarqueeTrackProps {
  className?: string;
}

export function InfiniteMarqueeTrack({ className = '' }: InfiniteMarqueeTrackProps) {
  const logos = ['Next.js 16', 'Turbopack', 'TailwindCSS', 'TypeScript', 'PostgreSQL', 'Redis'];

  return (
    <div className={`${styles.wrap} ${className}`}>
      <div className={styles.track}>
        {logos.concat(logos).map((l, i) => (
          <span key={i} className={styles.item}>⚡ {l}</span>
        ))}
      </div>
    </div>
  );
}
