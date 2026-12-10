'use client';

import React, { useState } from 'react';
import styles from './StackedCardsSwipe.module.css';

export interface StackedCardsSwipeProps {
  className?: string;
}

export function StackedCardsSwipe({ className = '' }: StackedCardsSwipeProps) {
  const [swiped, setSwiped] = useState(false);

  return (
    <div className={`${styles.deck} ${className}`} onClick={() => setSwiped(!swiped)}>
      <div className={styles.cardBack} />
      <div className={`${styles.cardTop} ${swiped ? styles.cardSwiped : ''}`}>
        <span>Candidate Profile: Elena Rostova</span>
      </div>
    </div>
  );
}
