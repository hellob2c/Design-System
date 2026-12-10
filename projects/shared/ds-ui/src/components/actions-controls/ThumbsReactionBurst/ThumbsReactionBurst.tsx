'use client';

import React, { useState } from 'react';
import styles from './ThumbsReactionBurst.module.css';

export interface ThumbsReactionBurstProps {
  className?: string;
}

export function ThumbsReactionBurst({ className = '' }: ThumbsReactionBurstProps) {
  const [likes, setLikes] = useState(18);
  const [sparks, setSparks] = useState<number[]>([]);

  const clickLike = () => {
    setLikes(l => l + 1);
    setSparks(prev => [...prev, Date.now()]);
  };

  return (
    <div className={`${styles.wrap} ${className}`}>
      <button type="button" className={styles.btn} onClick={clickLike}>
        ❤️ {likes}
      </button>
      {sparks.map((id) => (
        <span key={id} className={styles.floatingHeart}>❤️</span>
      ))}
    </div>
  );
}
