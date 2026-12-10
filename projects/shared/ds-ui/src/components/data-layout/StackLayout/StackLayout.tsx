import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './StackLayout.module.css';

export interface StackLayoutProps {
  direction?: 'row' | 'column';
  gap?: number | string;
  align?: 'flex-start' | 'center' | 'flex-end' | 'stretch';
  justify?: 'flex-start' | 'center' | 'flex-end' | 'space-between';
  children: React.ReactNode;
  className?: string;
}

export function StackLayout({
  direction = 'column',
  gap = '1rem',
  align,
  justify,
  children,
  className,
}: StackLayoutProps) {
  return (
    <div
      className={cn(styles.stack, className)}
      style={{
        flexDirection: direction,
        gap,
        alignItems: align,
        justifyContent: justify,
      }}
    >
      {children}
    </div>
  );
}
