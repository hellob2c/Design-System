import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './SkeletonButton.module.css';

export interface SkeletonButtonProps {
  width?: number | string;
  height?: number;
  className?: string;
}

export function SkeletonButton({ width = 100, height = 36, className }: SkeletonButtonProps) {
  return (
    <div
      className={cn(styles.btn, className)}
      style={{ width, height }}
    />
  );
}
