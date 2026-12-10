'use client';
import React, { useState } from 'react';
import { cn } from '../../../utils/cn';
import styles from './RatingFeedback.module.css';

export interface RatingFeedbackProps {
  onChange?: (rating: number) => void;
  className?: string;
}

export function RatingFeedback({ onChange, className }: RatingFeedbackProps) {
  const [stars, setStars] = useState(0);
  const [hover, setHover] = useState(0);
  return (
    <div className={cn(styles.wrapper, className)}>
      {[1, 2, 3, 4, 5].map((s) => (
        <button
          key={s}
          type="button"
          className={cn(styles.star, (hover || stars) >= s && styles.lit)}
          onMouseEnter={() => setHover(s)}
          onMouseLeave={() => setHover(0)}
          onClick={() => {
            setStars(s);
            onChange?.(s);
          }}
          aria-label={`Rate ${s} stars`}
        >
          ★
        </button>
      ))}
      <span className={styles.text}>{stars ? `${stars} / 5` : 'Rate Quality'}</span>
    </div>
  );
}
