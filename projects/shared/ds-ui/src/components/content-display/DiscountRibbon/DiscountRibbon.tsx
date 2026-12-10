import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './DiscountRibbon.module.css';

export interface DiscountRibbonProps {
  discount: string;
  children: React.ReactNode;
  className?: string;
}

export function DiscountRibbon({ discount, children, className }: DiscountRibbonProps) {
  return (
    <div className={cn(styles.wrap, className)}>
      <div className={styles.ribbon}>{discount} OFF</div>
      {children}
    </div>
  );
}
