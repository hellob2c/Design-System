'use client';

import React, { useState } from 'react';
import styles from './DynamicPricingSlider.module.css';

export function DynamicPricingSlider() {
  const [seats, setSeats] = useState(25);
  const pricePerSeat = seats >= 50 ? 18 : seats >= 20 ? 22 : 28;
  const total = seats * pricePerSeat;

  return (
    <div className={styles.box}>
      <div className={styles.top}>
        <span className={styles.seats}>{seats} Team Members</span>
        <span className={styles.total}>${total} / mo</span>
      </div>
      <input
        type="range"
        min={5}
        max={100}
        value={seats}
        onChange={(e) => setSeats(Number(e.target.value))}
        className={styles.range}
      />
      <div className={styles.note}>
        <span>Effective rate: ${pricePerSeat}/seat</span>
        {seats >= 50 && <span className={styles.discount}>🔥 35% Volume Savings</span>}
      </div>
    </div>
  );
}
