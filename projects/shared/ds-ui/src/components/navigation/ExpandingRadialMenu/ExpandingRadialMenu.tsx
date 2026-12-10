'use client';

import React, { useState } from 'react';
import styles from './ExpandingRadialMenu.module.css';

export interface ExpandingRadialMenuProps {
  className?: string;
}

export function ExpandingRadialMenu({ className = '' }: ExpandingRadialMenuProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`${styles.wrap} ${className}`}>
      <button
        type="button"
        className={`${styles.trigger} ${open ? styles.triggerOpen : ''}`}
        onClick={() => setOpen(!open)}
      >
        ✦
      </button>
      {open && (
        <div className={styles.satellites}>
          <button type="button" className={`${styles.sat} ${styles.sTop}`} title="Action 1">🚀</button>
          <button type="button" className={`${styles.sat} ${styles.sLeft}`} title="Action 2">🔍</button>
          <button type="button" className={`${styles.sat} ${styles.sRight}`} title="Action 3">⚙️</button>
        </div>
      )}
    </div>
  );
}
