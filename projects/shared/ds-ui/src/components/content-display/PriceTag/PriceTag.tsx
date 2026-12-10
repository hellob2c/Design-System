import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './PriceTag.module.css';

export interface PriceTagProps {
  amount: string | number;
  currency?: string;
  period?: string;
  className?: string;
}

export function PriceTag({ amount, currency = '₹', period = '/ MT', className }: PriceTagProps) {
  return (
    <div className={cn(styles.wrapper, className)}>
      <span className={styles.curr}>{currency}</span>
      <span className={styles.amount}>{amount}</span>
      {period && <span className={styles.period}>{period}</span>}
    </div>
  );
}
