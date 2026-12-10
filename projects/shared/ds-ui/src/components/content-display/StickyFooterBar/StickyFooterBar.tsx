import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './StickyFooterBar.module.css';

export interface StickyFooterBarProps {
  children: React.ReactNode;
  className?: string;
}

export function StickyFooterBar({ children, className }: StickyFooterBarProps) {
  return <div className={cn(styles.footer, className)}>{children}</div>;
}
