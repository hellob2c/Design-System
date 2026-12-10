'use client';

import React, { useState } from 'react';
import styles from './CouponCodeRedeemInput.module.css';

export function CouponCodeRedeemInput() {
  const [code, setCode] = useState('');
  const [applied, setApplied] = useState(false);

  const apply = () => {
    if (code.toUpperCase() === 'LAUNCH50') {
      setApplied(true);
    }
  };

  return (
    <div className={styles.box}>
      <div className={styles.inputRow}>
        <input
          placeholder="Enter promo code (e.g. LAUNCH50)"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className={styles.input}
        />
        <button className={styles.btn} onClick={apply}>Apply</button>
      </div>
      {applied && <div className={styles.badge}>✓ 50% discount voucher applied!</div>}
    </div>
  );
}
