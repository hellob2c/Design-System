'use client';

import React, { useState } from 'react';
import styles from './MagneticHoverButton.module.css';

export interface MagneticHoverButtonProps {
  label?: string;
  className?: string;
}

export function MagneticHoverButton({ label = 'Magnetic Pull', className = '' }: MagneticHoverButtonProps) {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    setPos({ x: x * 0.35, y: y * 0.35 });
  };

  const handleMouseLeave = () => setPos({ x: 0, y: 0 });

  return (
    <button
      type="button"
      className={`${styles.btn} ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform: `translate3d(${pos.x}px, ${pos.y}px, 0)` }}
    >
      🧲 {label}
    </button>
  );
}
