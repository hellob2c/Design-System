'use client';

import React, { useState } from 'react';
import styles from './ElasticSlideTabs.module.css';

export interface ElasticSlideTabsProps {
  className?: string;
}

export function ElasticSlideTabs({ className = '' }: ElasticSlideTabsProps) {
  const [selected, setSelected] = useState('Monthly');
  const opts = ['Monthly', 'Annual (-20%)'];

  return (
    <div className={`${styles.wrap} ${className}`}>
      {opts.map((opt) => (
        <button
          key={opt}
          type="button"
          className={`${styles.btn} ${selected === opt ? styles.btnActive : ''}`}
          onClick={() => setSelected(opt)}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}
