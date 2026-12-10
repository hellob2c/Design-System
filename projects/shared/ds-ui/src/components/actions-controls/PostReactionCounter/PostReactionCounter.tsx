'use client';

import React, { useState } from 'react';
import styles from './PostReactionCounter.module.css';

export interface PostReactionCounterProps {
  className?: string;
}

export function PostReactionCounter({ className = '' }: PostReactionCounterProps) {
  const [reactions, setReactions] = useState([
    { emoji: '🔥', count: 24, active: true },
    { emoji: '🚀', count: 42, active: false },
    { emoji: '🧠', count: 18, active: false }
  ]);

  const toggle = (idx: number) => {
    setReactions(prev => prev.map((r, i) => {
      if (i === idx) {
        return { ...r, active: !r.active, count: r.active ? r.count - 1 : r.count + 1 };
      }
      return r;
    }));
  };

  return (
    <div className={`${styles.wrap} ${className}`}>
      {reactions.map((r, idx) => (
        <button
          key={r.emoji}
          type="button"
          className={`${styles.pill} ${r.active ? styles.pillActive : ''}`}
          onClick={() => toggle(idx)}
        >
          <span>{r.emoji}</span>
          <span className={styles.cnt}>{r.count}</span>
        </button>
      ))}
      <button type="button" className={styles.addBtn} title="Add reaction">+</button>
    </div>
  );
}
