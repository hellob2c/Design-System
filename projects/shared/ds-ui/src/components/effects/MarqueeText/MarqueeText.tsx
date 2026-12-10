import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './MarqueeText.module.css';

export interface MarqueeTextProps {
  children: React.ReactNode;
  speedSec?: number;
  pauseOnHover?: boolean;
  className?: string;
}

export function MarqueeText({
  children,
  speedSec = 20,
  pauseOnHover = true,
  className,
}: MarqueeTextProps) {
  return (
    <div className={cn(styles.marqueeWrap, pauseOnHover && styles.pauseHover, className)}>
      <div className={styles.track} style={{ animationDuration: `${speedSec}s` }}>
        <div className={styles.content}>{children}</div>
        <div className={styles.content} aria-hidden="true">{children}</div>
      </div>
    </div>
  );
}
