'use client';

import React, { useState } from 'react';
import styles from './LogFilterRegexBar.module.css';

export interface LogFilterRegexBarProps {
  className?: string;
}

export function LogFilterRegexBar({ className = '' }: LogFilterRegexBarProps) {
  const [level, setLevel] = useState('ALL');
  const [filter, setFilter] = useState('status=500');

  return (
    <div className={`${styles.bar} ${className}`}>
      <div className={styles.levels}>
        {['ALL', 'INFO', 'WARN', 'ERROR'].map((lvl) => (
          <button
            key={lvl}
            type="button"
            className={level === lvl ? styles.btnActive : styles.btn}
            onClick={() => setLevel(lvl)}
          >
            {lvl}
          </button>
        ))}
      </div>
      <input
        className={styles.input}
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        placeholder="Filter logs by regex or key=val..."
      />
    </div>
  );
}
