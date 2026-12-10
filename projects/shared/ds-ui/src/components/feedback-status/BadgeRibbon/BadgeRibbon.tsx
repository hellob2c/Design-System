import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './BadgeRibbon.module.css';

export interface BadgeRibbonProps {
  text: string;
  variant?: 'primary' | 'accent' | 'dark' | 'success';
  children: React.ReactNode;
  className?: string;
}

export function BadgeRibbon({
  text,
  variant = 'primary',
  children,
  className,
}: BadgeRibbonProps) {
  return (
    <div className={cn(styles.wrapper, className)}>
      <div className={cn(styles.ribbon, styles[variant])}>
        <span>{text}</span>
      </div>
      {children}
    </div>
  );
}
