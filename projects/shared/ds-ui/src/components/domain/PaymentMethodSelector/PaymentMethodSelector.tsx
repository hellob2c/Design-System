'use client';

import React, { useState } from 'react';
import styles from './PaymentMethodSelector.module.css';

export function PaymentMethodSelector() {
  const [selected, setSelected] = useState('card');
  const methods = [
    { id: 'card', name: 'Credit Card', icon: '💳' },
    { id: 'apple', name: 'Apple Pay', icon: '🍎' },
    { id: 'usdc', name: 'USDC Crypto', icon: '🪙' }
  ];

  return (
    <div className={styles.container}>
      {methods.map((m) => (
        <div
          key={m.id}
          className={selected === m.id ? styles.activeCard : styles.card}
          onClick={() => setSelected(m.id)}
        >
          <span className={styles.icon}>{m.icon}</span>
          <span className={styles.name}>{m.name}</span>
        </div>
      ))}
    </div>
  );
}
