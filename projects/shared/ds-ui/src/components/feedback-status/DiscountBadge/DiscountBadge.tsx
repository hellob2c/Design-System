import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './DiscountBadge.module.css';

export interface DiscountBadgeProps {
  discount: string;
  className?: string;
}

export function DiscountBadge({ discount, className }: DiscountBadgeProps) {
  return (
    <span className={cn(styles.badge, className)}>
      {discount} OFF
    </span>
  );
}
