'use client';

import React, { useState } from 'react';
import styles from './SmartCreditCardForm.module.css';

export interface SmartCreditCardFormProps {
  className?: string;
}

export function SmartCreditCardForm({ className = '' }: SmartCreditCardFormProps) {
  const [num, setNum] = useState('4242 •••• •••• 4242');
  const [holder, setHolder] = useState('ALEX MORGAN');
  const [exp, setExp] = useState('12/28');

  return (
    <div className={`${styles.wrap} ${className}`}>
      <div className={styles.cardPreview}>
        <div className={styles.chipRow}>
          <span className={styles.chip} />
          <span className={styles.brand}>VISA</span>
        </div>
        <div className={styles.cardNum}>{num}</div>
        <div className={styles.metaRow}>
          <div>
            <div className={styles.metaLabel}>CARD HOLDER</div>
            <div className={styles.metaVal}>{holder}</div>
          </div>
          <div>
            <div className={styles.metaLabel}>EXPIRES</div>
            <div className={styles.metaVal}>{exp}</div>
          </div>
        </div>
      </div>
      <div className={styles.inputsRow}>
        <input
          className={styles.input}
          value={holder}
          onChange={(e) => setHolder(e.target.value.toUpperCase())}
          placeholder="Cardholder Name"
        />
        <input
          className={styles.inputShort}
          value={exp}
          onChange={(e) => setExp(e.target.value)}
          placeholder="MM/YY"
        />
      </div>
    </div>
  );
}
