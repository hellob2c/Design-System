'use client';

import React, { useState } from 'react';
import styles from './GlareHoverCard.module.css';

export interface GlareHoverCardProps {
  className?: string;
}

export function GlareHoverCard({ className = '' }: GlareHoverCardProps) {
  const [pos, setPos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPos({ x, y });
  };

  return (
    <div className={`${styles.card} ${className}`} onMouseMove={handleMouseMove}>
      <div
        className={styles.glare}
        style={{
          background: `radial-gradient(circle at ${pos.x}% ${pos.y}%, rgba(255,255,255,0.25), transparent 70%)`
        }}
      />
      <div className={styles.inner}>
        <span className={styles.tag}>HOLOGRAPHIC</span>
        <div className={styles.title}>Specular Glare Sheen</div>
        <div className={styles.sub}>Metallic rainbow reflection</div>
      </div>
    </div>
  );
}
