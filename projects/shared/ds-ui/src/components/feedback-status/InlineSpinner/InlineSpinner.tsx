import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './InlineSpinner.module.css';

export interface InlineSpinnerProps {
  text?: string;
  size?: number;
  className?: string;
}

export function InlineSpinner({ text = 'Loading...', size = 16, className }: InlineSpinnerProps) {
  return (
    <div className={cn(styles.wrapper, className)}>
      <svg
        className={styles.spinner}
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
      >
        <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
        <path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round" />
      </svg>
      {text && <span className={styles.text}>{text}</span>}
    </div>
  );
}
