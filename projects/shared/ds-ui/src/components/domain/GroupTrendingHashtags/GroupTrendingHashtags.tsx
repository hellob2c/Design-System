'use client';

import React from 'react';
import styles from './GroupTrendingHashtags.module.css';

export interface GroupTrendingHashtagsProps {
  className?: string;
}

export function GroupTrendingHashtags({ className = '' }: GroupTrendingHashtagsProps) {
  const trends = [
    { tag: '#ReactConf2026', count: '14.2k posts' },
    { tag: '#RustRewrite', count: '8.9k posts' },
    { tag: '#Turbopack', count: '6.4k posts' }
  ];

  return (
    <div className={`${styles.box} ${className}`}>
      <span className={styles.header}>COMMUNITY TRENDS</span>
      <div className={styles.list}>
        {trends.map((t) => (
          <div key={t.tag} className={styles.row}>
            <span className={styles.tag}>{t.tag}</span>
            <span className={styles.count}>{t.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
