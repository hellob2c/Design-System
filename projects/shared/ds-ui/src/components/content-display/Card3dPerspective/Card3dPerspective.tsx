'use client';

import React, { useState } from 'react';
import styles from './Card3dPerspective.module.css';

export interface Card3dPerspectiveProps {
  className?: string;
}

export function Card3dPerspective({ className = '' }: Card3dPerspectiveProps) {
  const [rot, setRot] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setRot({ x: -y * 0.08, y: x * 0.08 });
  };

  const handleMouseLeave = () => setRot({ x: 0, y: 0 });

  return (
    <div
      className={`${styles.wrap} ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className={styles.card}
        style={{ transform: `rotateX(${rot.x}deg) rotateY(${rot.y}deg)` }}
      >
        <div className={styles.badge}>PRO PERSPECTIVE</div>
        <h4 className={styles.h}>Interactive 3D Motion</h4>
        <p className={styles.p}>Spring physics tilting dynamically as your pointer shifts.</p>
      </div>
    </div>
  );
}
