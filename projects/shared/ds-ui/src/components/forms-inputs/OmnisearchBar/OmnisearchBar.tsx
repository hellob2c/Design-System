'use client';

import React, { useState } from 'react';
import styles from './OmnisearchBar.module.css';

export function OmnisearchBar() {
  const [val, setVal] = useState('');

  return (
    <div className={styles.box}>
      <span className={styles.icon}>🔍</span>
      <input
        value={val}
        onChange={(e) => setVal(e.target.value)}
        placeholder="Search documents, API routes, or commands..."
        className={styles.input}
      />
      <kbd className={styles.kbd}>⌘K</kbd>
    </div>
  );
}
