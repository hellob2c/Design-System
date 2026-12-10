import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './InvoiceSummary.module.css';

export interface InvoiceSummaryProps {
  invoiceNumber: string;
  date: string;
  status?: string;
  amount: string;
  className?: string;
}

export function InvoiceSummary({ invoiceNumber, date, status = 'PAID', amount, className }: InvoiceSummaryProps) {
  return (
    <div className={cn(styles.card, className)}>
      <div className={styles.top}>
        <span className={styles.num}>{invoiceNumber}</span>
        <span className={styles.status}>{status}</span>
      </div>
      <div className={styles.bottom}>
        <span className={styles.date}>{date}</span>
        <span className={styles.amt}>{amount}</span>
      </div>
    </div>
  );
}
