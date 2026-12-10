import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './Watermark.module.css';

export interface WatermarkProps {
  text: string;
  children: React.ReactNode;
  className?: string;
}

export function Watermark({ text, children, className }: WatermarkProps) {
  return (
    <div className={cn(styles.wrapper, className)}>
      <div className={styles.overlay} aria-hidden="true">
        {Array.from({ length: 6 }).map((_, i) => (
          <span key={i} className={styles.text}>
            {text}
          </span>
        ))}
      </div>
      <div className={styles.content}>{children}</div>
    </div>
  );
}
