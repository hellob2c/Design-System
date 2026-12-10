'use client';

import React, { useState } from 'react';
import styles from './CryptoStakingCalculator.module.css';

export interface CryptoStakingCalculatorProps {
  className?: string;
}

export function CryptoStakingCalculator({ className = '' }: CryptoStakingCalculatorProps) {
  const [amount, setAmount] = useState(10);
  const apr = 6.4;
  const reward = ((amount * apr) / 100).toFixed(2);

  return (
    <div className={`${styles.box} ${className}`}>
      <div className={styles.top}>
        <span className={styles.title}>Staking Yield Estimator</span>
        <span className={styles.apr}>6.4% APY</span>
      </div>
      <div className={styles.inputRow}>
        <span>Staked:</span>
        <input
          type="number"
          min={1}
          max={1000}
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          className={styles.numInput}
        />
        <span>ETH</span>
      </div>
      <div className={styles.reward}>
        <span>Est. Annual Payout:</span>
        <strong>+{reward} ETH (~${(Number(reward) * 3100).toFixed(0)})</strong>
      </div>
    </div>
  );
}
