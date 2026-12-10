'use client';

import React, { useState } from 'react';
import styles from './ExpandingSearchButton.module.css';

export interface ExpandingSearchButtonProps {
  className?: string;
}

export function ExpandingSearchButton({ className = '' }: ExpandingSearchButtonProps) {
  const [open, setOpen] = useState(false);
  const [val, setVal] = useState('');

  return (
    <div className={`${styles.wrap} ${open ? styles.open : ''} ${className}`}>
      <button type="button" className={styles.iconBtn} onClick={() => setOpen(!open)}>
        🔍
      </button>
      <input
        className={styles.input}
        value={val}
        onChange={(e) => setVal(e.target.value)}
        placeholder="Search components..."
      />
      {open && (
        <button type="button" className={styles.closeBtn} onClick={() => setOpen(false)}>
          ✕
        </button>
      )}
    </div>
  );
}
