'use client';

import React, { useState } from 'react';
import styles from './FloatingDockAnimated.module.css';

export interface FloatingDockAnimatedProps {
  className?: string;
}

export function FloatingDockAnimated({ className = '' }: FloatingDockAnimatedProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const items = [
    { icon: '🏠', label: 'Home' },
    { icon: '📁', label: 'Projects' },
    { icon: '⚡', label: 'Edge' },
    { icon: '📊', label: 'Metrics' },
    { icon: '⚙️', label: 'Config' }
  ];

  return (
    <div className={`${styles.dock} ${className}`} onMouseLeave={() => setHoveredIdx(null)}>
      {items.map((it, i) => {
        const isHovered = hoveredIdx === i;
        const isNeighbor = hoveredIdx !== null && Math.abs(hoveredIdx - i) === 1;
        return (
          <button
            key={it.label}
            type="button"
            className={`${styles.item} ${isHovered ? styles.itemHovered : isNeighbor ? styles.itemNeighbor : ''}`}
            onMouseEnter={() => setHoveredIdx(i)}
            title={it.label}
          >
            {it.icon}
          </button>
        );
      })}
    </div>
  );
}
