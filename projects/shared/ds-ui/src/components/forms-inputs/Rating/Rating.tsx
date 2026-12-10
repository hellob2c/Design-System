'use client';

import React, { useState } from 'react';
import { cn } from '../../../utils/cn';
import styles from './Rating.module.css';

export interface RatingProps {
  value?: number;
  max?: number;
  onChange?: (val: number) => void;
  readOnly?: boolean;
  className?: string;
}

export function Rating({
  value = 0,
  max = 5,
  onChange,
  readOnly = false,
  className,
}: RatingProps) {
  const [hoverVal, setHoverVal] = useState<number | null>(null);

  const activeValue = hoverVal !== null ? hoverVal : value;

  return (
    <div className={cn(styles.container, className)} role="radiogroup" aria-label="Rating">
      {Array.from({ length: max }, (_, index) => {
        const starNumber = index + 1;
        const isFilled = starNumber <= activeValue;

        return (
          <button
            key={starNumber}
            type="button"
            disabled={readOnly}
            className={cn(
              styles.star,
              isFilled && styles.starFilled,
              readOnly && styles.readonly
            )}
            onMouseEnter={() => !readOnly && setHoverVal(starNumber)}
            onMouseLeave={() => !readOnly && setHoverVal(null)}
            onClick={() => !readOnly && onChange?.(starNumber)}
            aria-label={`${starNumber} of ${max} stars`}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill={isFilled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
          </button>
        );
      })}
    </div>
  );
}

