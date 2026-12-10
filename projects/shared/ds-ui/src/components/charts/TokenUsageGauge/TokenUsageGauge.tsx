import React from 'react';
import styles from './TokenUsageGauge.module.css';

export interface TokenUsageGaugeProps {
  usedTokens?: number;
  totalTokens?: number;
  estimatedCost?: number;
}

export function TokenUsageGauge({
  usedTokens = 3845000,
  totalTokens = 5000000,
  estimatedCost = 28.45
}: TokenUsageGaugeProps) {
  const pct = Math.min(100, Math.round((usedTokens / totalTokens) * 100));

  return (
    <div className={styles.box}>
      <div className={styles.top}>
        <span className={styles.title}>LLM Token Quota</span>
        <span className={styles.pctBadge}>{pct}% Consumed</span>
      </div>
      <div className={styles.meter}>
        <div className={styles.fill} style={{ width: `${pct}%` }} />
      </div>
      <div className={styles.meta}>
        <span>{(usedTokens / 1000000).toFixed(2)}M / {(totalTokens / 1000000).toFixed(0)}M tokens</span>
        <span className={styles.cost}>Est. cost: ${estimatedCost.toFixed(2)}</span>
      </div>
    </div>
  );
}
