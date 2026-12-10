import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './PaymentBadge.module.css';

export interface PaymentBadgeProps {
  method: string;
  lastFour?: string;
  className?: string;
}

export function PaymentBadge({ method = 'RTGS / NEFT', lastFour, className }: PaymentBadgeProps) {
  return (
    <div className={cn(styles.badge, className)}>
      <span className={styles.icon}>🏦</span>
      <span className={styles.text}>{method}</span>
      {lastFour && <span className={styles.sub}>•••• {lastFour}</span>}
    </div>
  );
}
