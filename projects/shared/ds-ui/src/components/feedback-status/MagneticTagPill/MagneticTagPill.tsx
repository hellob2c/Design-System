'use client';

import React, { useState } from 'react';
import styles from './MagneticTagPill.module.css';

export interface MagneticTagPillProps {
  label?: string;
  className?: string;
}

export function MagneticTagPill({ label = '#NextJS16', className = '' }: MagneticTagPillProps) {
  const [delta, setDelta] = useState({ x: 0, y: 0 });

  const move = (e: React.MouseEvent<HTMLSpanElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    setDelta({ x: x * 0.3, y: y * 0.3 });
  };

  return (
    <span
      className={`${styles.pill} ${className}`}
      onMouseMove={move}
      onMouseLeave={() => setDelta({ x: 0, y: 0 })}
      style={{ transform: `translate3d(${delta.x}px, ${delta.y}px, 0)` }}
    >
      {label}
    </span>
  );
}
