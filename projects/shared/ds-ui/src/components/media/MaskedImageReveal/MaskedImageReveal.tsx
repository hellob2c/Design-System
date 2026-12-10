'use client';

import React, { useState } from 'react';
import styles from './MaskedImageReveal.module.css';

export interface MaskedImageRevealProps {
  className?: string;
}

export function MaskedImageReveal({ className = '' }: MaskedImageRevealProps) {
  const [pos, setPos] = useState({ x: 50, y: 50 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100
    });
  };

  return (
    <div className={`${styles.box} ${className}`} onMouseMove={handleMove}>
      <div
        className={styles.colorLayer}
        style={{
          clipPath: `circle(35px at ${pos.x}% ${pos.y}%)`
        }}
      >
        <span>COLORFUL VIBRANT LAYER</span>
      </div>
      <div className={styles.monoLayer}>
        <span>MONOCHROME BASE LAYER</span>
      </div>
    </div>
  );
}
