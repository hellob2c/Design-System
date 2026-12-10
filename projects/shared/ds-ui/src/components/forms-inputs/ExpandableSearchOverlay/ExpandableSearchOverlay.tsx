'use client';

import React, { useState } from 'react';
import styles from './ExpandableSearchOverlay.module.css';

export interface ExpandableSearchOverlayProps {
  className?: string;
}

export function ExpandableSearchOverlay({ className = '' }: ExpandableSearchOverlayProps) {
  const [active, setActive] = useState(false);

  return (
    <div className={`${styles.box} ${className}`}>
      {active ? (
        <div className={styles.overlay}>
          <input
            autoFocus
            className={styles.input}
            placeholder="Type query & press enter..."
          />
          <button type="button" className={styles.close} onClick={() => setActive(false)}>✕</button>
        </div>
      ) : (
        <button type="button" className={styles.openBtn} onClick={() => setActive(true)}>
          🔍 Search Workspace...
        </button>
      )}
    </div>
  );
}
