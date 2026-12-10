'use client';

import React, { useState } from 'react';
import styles from './RippleEffectButton.module.css';

export interface RippleEffectButtonProps {
  label?: string;
  className?: string;
}

export function RippleEffectButton({ label = 'Click for Ripple', className = '' }: RippleEffectButtonProps) {
  const [ripples, setRipples] = useState<{ x: number; y: number; id: number }[]>([]);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now();
    setRipples((prev) => [...prev, { x, y, id }]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 600);
  };

  return (
    <button type="button" className={`${styles.btn} ${className}`} onClick={handleClick}>
      {label}
      {ripples.map((r) => (
        <span
          key={r.id}
          className={styles.ripple}
          style={{ left: r.x, top: r.y }}
        />
      ))}
    </button>
  );
}
