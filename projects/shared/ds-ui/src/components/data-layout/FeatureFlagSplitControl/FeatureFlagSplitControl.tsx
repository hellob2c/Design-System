'use client';

import React, { useState } from 'react';
import styles from './FeatureFlagSplitControl.module.css';

export interface FeatureFlagSplitControlProps {
  flagKey?: string;
  initialRollout?: number;
}

export function FeatureFlagSplitControl({
  flagKey = 'enable-nextgen-checkout',
  initialRollout = 25
}: FeatureFlagSplitControlProps) {
  const [rollout, setRollout] = useState(initialRollout);

  return (
    <div className={styles.card}>
      <div className={styles.top}>
        <div className={styles.keyBox}>
          <span className={styles.flagIcon}>🚩</span>
          <code className={styles.key}>{flagKey}</code>
        </div>
        <span className={styles.pct}>{rollout}% users</span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={rollout}
        onChange={(e) => setRollout(Number(e.target.value))}
        className={styles.slider}
      />
      <div className={styles.subtext}>
        {rollout === 0 ? 'Disabled for all users' : rollout === 100 ? 'Live globally for 100% of traffic' : `Traffic partitioned: ${rollout}% treatment / ${100 - rollout}% control`}
      </div>
    </div>
  );
}
