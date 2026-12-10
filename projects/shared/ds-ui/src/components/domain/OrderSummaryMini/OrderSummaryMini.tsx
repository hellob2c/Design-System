import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './OrderSummaryMini.module.css';

export interface OrderSummaryMiniProps {
  orderId: string;
  itemsCount: number;
  totalTonnage: string;
  grandTotal: string;
  className?: string;
}

export function OrderSummaryMini({
  orderId,
  itemsCount,
  totalTonnage,
  grandTotal,
  className,
}: OrderSummaryMiniProps) {
  return (
    <div className={cn(styles.card, className)}>
      <div className={styles.head}>
        <span className={styles.id}>{orderId}</span>
        <span className={styles.badge}>{itemsCount} Bundles</span>
      </div>
      <div className={styles.body}>
        <div className={styles.col}>
          <span className={styles.lbl}>Weight</span>
          <span className={styles.val}>{totalTonnage}</span>
        </div>
        <div className={styles.col}>
          <span className={styles.lbl}>Amount</span>
          <span className={styles.amt}>{grandTotal}</span>
        </div>
      </div>
    </div>
  );
}
