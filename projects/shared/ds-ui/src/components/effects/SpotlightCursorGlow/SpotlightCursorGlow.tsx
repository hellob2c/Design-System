'use client';

import React, { useState } from 'react';
import styles from './SpotlightCursorGlow.module.css';

export interface SpotlightCursorGlowProps {
  className?: string;
}

export function SpotlightCursorGlow({ className = '' }: SpotlightCursorGlowProps) {
  const [pos, setPos] = useState({ x: 50, y: 50 });

  const move = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100
    });
  };

  return (
    <div className={`${styles.wrap} ${className}`} onMouseMove={move}>
      <div
        className={styles.lamp}
        style={{
          background: `radial-gradient(circle at ${pos.x}% ${pos.y}%, rgba(99, 102, 241, 0.35), transparent 60%)`
        }}
      />
      <span className={styles.title}>Radial Lamp Ambient Field</span>
    </div>
  );
}
