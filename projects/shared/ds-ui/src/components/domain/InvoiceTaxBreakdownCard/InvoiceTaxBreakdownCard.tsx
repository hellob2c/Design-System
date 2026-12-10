import React from 'react';
import styles from './InvoiceTaxBreakdownCard.module.css';

export function InvoiceTaxBreakdownCard() {
  return (
    <div className={styles.card}>
      <div className={styles.row}><span>Subtotal (14 items)</span><span>$1,420.00</span></div>
      <div className={styles.row}><span>EU VAT (19%)</span><span>$269.80</span></div>
      <div className={styles.row}><span>Stripe Processing (2.9%)</span><span>$41.18</span></div>
      <div className={styles.divider} />
      <div className={styles.totalRow}><span>Total Due</span><span>$1,730.98</span></div>
    </div>
  );
}
