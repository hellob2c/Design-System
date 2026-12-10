'use client';

import React, { useState } from 'react';
import styles from './FloatingActionMenuAnimated.module.css';

export interface FloatingActionMenuAnimatedProps {
  className?: string;
}

export function FloatingActionMenuAnimated({ className = '' }: FloatingActionMenuAnimatedProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`${styles.container} ${className}`}>
      {open && (
        <div className={styles.actions}>
          <button type="button" className={styles.miniBtn} title="Share">🔗</button>
          <button type="button" className={styles.miniBtn} title="Bookmark">⭐</button>
          <button type="button" className={styles.miniBtn} title="Edit">✏️</button>
        </div>
      )}
      <button
        type="button"
        className={`${styles.mainBtn} ${open ? styles.mainBtnRotated : ''}`}
        onClick={() => setOpen(!open)}
      >
        +
      </button>
    </div>
  );
}
