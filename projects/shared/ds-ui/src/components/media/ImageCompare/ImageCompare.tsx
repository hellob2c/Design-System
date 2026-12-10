'use client';

import React, { useState, useRef, type MouseEvent, type TouchEvent } from 'react';
import Image from 'next/image';
import styles from './ImageCompare.module.css';

export interface ImageCompareProps {
  beforeImage: string;
  afterImage: string;
  beforeAlt?: string;
  afterAlt?: string;
  className?: string;
}

export function ImageCompare({
  beforeImage,
  afterImage,
  beforeAlt = 'Before',
  afterAlt = 'After',
  className,
}: ImageCompareProps) {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
    setSliderPos(percent);
  };

  const onMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (e.buttons === 1) handleMove(e.clientX);
  };

  const onTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    if (e.touches[0]) handleMove(e.touches[0].clientX);
  };

  return (
    <div
      ref={containerRef}
      className={`${styles.container} ${className || ''}`}
      onMouseMove={onMouseMove}
      onTouchMove={onTouchMove}
      onClick={(e) => handleMove(e.clientX)}
    >
      <Image
        src={afterImage}
        alt={afterAlt}
        fill
        className={styles.image}
      />
      <div
        className={styles.afterWrapper}
        style={{ width: `${sliderPos}%` }}
      >
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>
          <Image
            src={beforeImage}
            alt={beforeAlt}
            fill
            className={styles.image}
            style={{ width: '100%', minWidth: '100%' }}
          />
        </div>
      </div>
      <div className={styles.handle} style={{ left: `${sliderPos}%` }}>
        <div className={styles.handleCircle}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="8 7 3 12 8 17" />
            <polyline points="16 7 21 12 16 17" />
          </svg>
        </div>
      </div>
    </div>
  );
}

