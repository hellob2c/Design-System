import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './StickyHeaderSection.module.css';

export interface StickyHeaderSectionProps {
  header: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export function StickyHeaderSection({ header, children, className }: StickyHeaderSectionProps) {
  return (
    <div className={cn(styles.wrapper, className)}>
      <div className={styles.stickyBar}>{header}</div>
      <div className={styles.content}>{children}</div>
    </div>
  );
}
