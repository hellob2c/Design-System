'use client';

import React from 'react';
import styles from './GradualSpacingText.module.css';

export interface GradualSpacingTextProps {
  text?: string;
  className?: string;
}

export function GradualSpacingText({ text = 'E X P A N S I O N', className = '' }: GradualSpacingTextProps) {
  return (
    <div className={`${styles.wrap} ${className}`}>
      <span className={styles.animatedText}>{text}</span>
    </div>
  );
}
