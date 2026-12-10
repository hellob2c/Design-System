'use client';

import React, { useState } from 'react';
import styles from './LiveUserReactionBar.module.css';

export interface LiveUserReactionBarProps {
  className?: string;
}

export function LiveUserReactionBar({ className = '' }: LiveUserReactionBarProps) {
  const [counts, setCounts] = useState<Record<string, number>>({ '🔥': 14, '🚀': 28, '🎉': 9 });

  const inc = (emoji: string) => {
    setCounts(prev => ({ ...prev, [emoji]: (prev[emoji] || 0) + 1 }));
  };

  return (
    <div className={`${styles.bar} ${className}`}>
      {Object.entries(counts).map(([em, count]) => (
        <button key={em} type="button" className={styles.btn} onClick={() => inc(em)}>
          <span>{em}</span>
          <span className={styles.count}>{count}</span>
        </button>
      ))}
    </div>
  );
}
