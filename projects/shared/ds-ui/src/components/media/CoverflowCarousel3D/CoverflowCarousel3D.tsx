'use client';

import React, { useState } from 'react';
import styles from './CoverflowCarousel3D.module.css';

export interface CoverflowCarousel3DProps {
  className?: string;
}

export function CoverflowCarousel3D({ className = '' }: CoverflowCarousel3DProps) {
  const [active, setActive] = useState(1);
  const cards = ['Album A', 'Album B', 'Album C'];

  return (
    <div className={`${styles.wrap} ${className}`}>
      {cards.map((c, i) => {
        const diff = i - active;
        return (
          <div
            key={c}
            className={`${styles.card} ${diff === 0 ? styles.active : ''}`}
            style={{
              transform: `translateX(${diff * 40}px) rotateY(${diff * -25}deg) scale(${diff === 0 ? 1 : 0.85})`,
              zIndex: 10 - Math.abs(diff)
            }}
            onClick={() => setActive(i)}
          >
            <span>{c}</span>
          </div>
        );
      })}
    </div>
  );
}
