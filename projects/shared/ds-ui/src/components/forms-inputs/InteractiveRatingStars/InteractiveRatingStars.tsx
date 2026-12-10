'use client';

import React, { useState } from 'react';
import styles from './InteractiveRatingStars.module.css';

export interface InteractiveRatingStarsProps {
  className?: string;
}

export function InteractiveRatingStars({ className = '' }: InteractiveRatingStarsProps) {
  const [rating, setRating] = useState(4);
  const stars = [1, 2, 3, 4, 5];

  return (
    <div className={`${styles.wrap} ${className}`}>
      {stars.map((s) => (
        <button
          key={s}
          type="button"
          className={`${styles.star} ${s <= rating ? styles.starFilled : ''}`}
          onClick={() => setRating(s)}
        >
          ★
        </button>
      ))}
    </div>
  );
}
