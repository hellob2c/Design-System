'use client';

import React, { useState } from 'react';
import styles from './DynamicTagWeightSlider.module.css';

export interface DynamicTagWeightSliderProps {
  className?: string;
}

export function DynamicTagWeightSlider({ className = '' }: DynamicTagWeightSliderProps) {
  const [weights, setWeights] = useState([
    { tag: 'Full-text Title', w: 80 },
    { tag: 'Category Tag', w: 45 },
    { tag: 'Body Content', w: 20 }
  ]);

  const update = (idx: number, val: number) => {
    setWeights(prev => prev.map((item, i) => i === idx ? { ...item, w: val } : item));
  };

  return (
    <div className={`${styles.wrap} ${className}`}>
      <span className={styles.title}>Search Ranking Signal Weights</span>
      <div className={styles.list}>
        {weights.map((item, i) => (
          <div key={item.tag} className={styles.item}>
            <div className={styles.meta}>
              <span>{item.tag}</span>
              <strong>{item.w}%</strong>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={item.w}
              onChange={(e) => update(i, Number(e.target.value))}
              className={styles.range}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
