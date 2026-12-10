'use client';

import React, { useState } from 'react';
import styles from './BottomNavSheetSpring.module.css';

export interface BottomNavSheetSpringProps {
  className?: string;
}

export function BottomNavSheetSpring({ className = '' }: BottomNavSheetSpringProps) {
  const [active, setActive] = useState(1);
  const items = [
    { label: 'Feed', icon: '📰' },
    { label: 'Search', icon: '🔍' },
    { label: 'Profile', icon: '👤' }
  ];

  return (
    <div className={`${styles.bar} ${className}`}>
      {items.map((it, i) => (
        <button
          key={it.label}
          type="button"
          className={`${styles.tab} ${active === i ? styles.tabActive : ''}`}
          onClick={() => setActive(i)}
        >
          <span className={styles.icon}>{it.icon}</span>
          <span className={styles.label}>{it.label}</span>
        </button>
      ))}
    </div>
  );
}
