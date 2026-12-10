'use client';

import React, { useState } from 'react';
import styles from './TipJarDonationPrompt.module.css';

export interface TipJarDonationPromptProps {
  creatorName?: string;
  presetAmounts?: number[];
  onTip?: (amount: number) => void;
  className?: string;
}

export function TipJarDonationPrompt({
  creatorName = 'Community Mod Team',
  presetAmounts = [2, 5, 10, 25],
  onTip,
  className = '',
}: TipJarDonationPromptProps) {
  const [selectedAmt, setSelectedAmt] = useState<number>(presetAmounts[1] || 5);
  const [customAmt, setCustomAmt] = useState('');
  const [sent, setSent] = useState(false);

  const handleSend = () => {
    const finalAmt = customAmt ? parseFloat(customAmt) : selectedAmt;
    if (finalAmt > 0) {
      setSent(true);
      onTip?.(finalAmt);
      setTimeout(() => setSent(false), 3000);
    }
  };

  return (
    <div className={`${styles.card} ${className}`}>
      <div className={styles.header}>
        <span className={styles.jarIcon}>🍯</span>
        <div>
          <h4 className={styles.title}>Tip Jar</h4>
          <span className={styles.subtitle}>Support {creatorName}</span>
        </div>
      </div>

      <div className={styles.amountsRow}>
        {presetAmounts.map((amt) => (
          <button
            key={amt}
            className={`${styles.amtBtn} ${selectedAmt === amt && !customAmt ? styles.amtSelected : ''}`}
            onClick={() => {
              setSelectedAmt(amt);
              setCustomAmt('');
            }}
          >
            ${amt}
          </button>
        ))}
      </div>

      <input
        type="number"
        className={styles.customInput}
        placeholder="Or custom amount ($)"
        value={customAmt}
        onChange={(e) => {
          setCustomAmt(e.target.value);
          setSelectedAmt(0);
        }}
        min="1"
      />

      <button className={`${styles.sendBtn} ${sent ? styles.sentBtn : ''}`} onClick={handleSend}>
        {sent ? '🎉 Tip Sent! Thank you!' : `Send Tip ($${customAmt || selectedAmt})`}
      </button>
    </div>
  );
}
