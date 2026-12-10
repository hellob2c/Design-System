'use client';

import React from 'react';
import styles from './CartCheckoutProgressor.module.css';

export interface CartCheckoutProgressorProps {
  className?: string;
}

export function CartCheckoutProgressor({ className = '' }: CartCheckoutProgressorProps) {
  const steps = ['Cart', 'Shipping', 'Payment', 'Review'];
  const current = 2; // Payment active

  return (
    <div className={`${styles.wrap} ${className}`}>
      {steps.map((st, i) => (
        <div key={st} className={styles.step}>
          <div className={i < current ? styles.circleDone : i === current ? styles.circleActive : styles.circleWait}>
            {i < current ? '✓' : i + 1}
          </div>
          <span className={i === current ? styles.labelActive : styles.label}>{st}</span>
          {i < steps.length - 1 && <div className={styles.line} />}
        </div>
      ))}
    </div>
  );
}
