'use client';

import React, { useState } from 'react';
import styles from './ScratchToRevealCard.module.css';

export interface ScratchToRevealCardProps {
  className?: string;
}

export function ScratchToRevealCard({ className = '' }: ScratchToRevealCardProps) {
  const [scratched, setScratched] = useState(false);

  return (
    <div className={`${styles.card} ${className}`} onClick={() => setScratched(true)}>
      <div className={styles.secret}>
        <span>DISCOUNT: </span>
        <strong>TURBO99</strong>
      </div>
      {!scratched && (
        <div className={styles.cover}>
          <span>🪙 Click to Scratch</span>
        </div>
      )}
    </div>
  );
}
