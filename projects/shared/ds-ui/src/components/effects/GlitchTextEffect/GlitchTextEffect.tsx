'use client';

import React from 'react';
import styles from './GlitchTextEffect.module.css';

export interface GlitchTextEffectProps {
  text?: string;
  className?: string;
}

export function GlitchTextEffect({ text = 'CYBERPUNK // 2077', className = '' }: GlitchTextEffectProps) {
  return (
    <div className={`${styles.glitch} ${className}`} data-text={text}>
      <span>{text}</span>
    </div>
  );
}
