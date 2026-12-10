import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './ShimmerText.module.css';

export interface ShimmerTextProps {
  text: string;
  className?: string;
}

export function ShimmerText({ text, className }: ShimmerTextProps) {
  return <span className={cn(styles.shimmer, className)}>{text}</span>;
}
