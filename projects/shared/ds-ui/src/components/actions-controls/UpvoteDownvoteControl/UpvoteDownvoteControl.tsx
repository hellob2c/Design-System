'use client';

import React, { useState } from 'react';
import styles from './UpvoteDownvoteControl.module.css';

export interface UpvoteDownvoteControlProps {
  initialScore?: number;
  className?: string;
}

export function UpvoteDownvoteControl({ initialScore = 84, className = '' }: UpvoteDownvoteControlProps) {
  const [vote, setVote] = useState<'up' | 'down' | null>('up');
  const score = initialScore + (vote === 'up' ? 1 : vote === 'down' ? -1 : 0);

  return (
    <div className={`${styles.wrap} ${className}`}>
      <button
        type="button"
        className={`${styles.btn} ${vote === 'up' ? styles.upActive : ''}`}
        onClick={() => setVote(vote === 'up' ? null : 'up')}
      >
        ▲
      </button>
      <span className={styles.score}>{score}</span>
      <button
        type="button"
        className={`${styles.btn} ${vote === 'down' ? styles.downActive : ''}`}
        onClick={() => setVote(vote === 'down' ? null : 'down')}
      >
        ▼
      </button>
    </div>
  );
}
