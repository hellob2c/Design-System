import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './Spinner.module.css';

export type SpinnerSize = 'sm' | 'md' | 'lg';

export interface SpinnerProps {
  size?: SpinnerSize;
  color?: 'brand' | 'white';
  className?: string;
}

const sizeClasses: Record<SpinnerSize, string> = {
  sm: styles.sizeSm,
  md: styles.sizeMd,
  lg: styles.sizeLg,
};

export function Spinner({
  size = 'md',
  color = 'brand',
  className,
}: SpinnerProps) {
  return (
    <span
      className={cn(
        styles.spinner,
        sizeClasses[size],
        color === 'white' && styles.colorWhite,
        className
      )}
      role="status"
      aria-label="Loading"
    />
  );
}

