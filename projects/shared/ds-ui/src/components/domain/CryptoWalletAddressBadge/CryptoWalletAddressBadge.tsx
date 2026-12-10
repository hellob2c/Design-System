'use client';

import React, { useState } from 'react';
import styles from './CryptoWalletAddressBadge.module.css';

export function CryptoWalletAddressBadge() {
  const [copied, setCopied] = useState(false);
  const addr = '0x71C...9E38';

  const copy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className={styles.badge} onClick={copy}>
      <span className={styles.icon}>🦊</span>
      <span className={styles.ens}>vitalik.eth</span>
      <code className={styles.addr}>({addr})</code>
      <span className={styles.copy}>{copied ? 'Copied!' : 'Copy'}</span>
    </div>
  );
}
