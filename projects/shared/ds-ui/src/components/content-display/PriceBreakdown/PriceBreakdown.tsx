import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './PriceBreakdown.module.css';

export interface PriceBreakdownItem {
  label: string;
  amount: string;
}

export interface PriceBreakdownProps {
  items: PriceBreakdownItem[];
  total: string;
  className?: string;
}

export function PriceBreakdown({ items = [], total, className }: PriceBreakdownProps) {
  return (
    <div className={cn(styles.box, className)}>
      {items.map((it, i) => (
        <div key={i} className={styles.row}>
          <span className={styles.label}>{it.label}</span>
          <span className={styles.amt}>{it.amount}</span>
        </div>
      ))}
      <div className={cn(styles.row, styles.totalRow)}>
        <span className={styles.totalLabel}>Total Payable</span>
        <span className={styles.totalAmt}>{total}</span>
      </div>
    </div>
  );
}
