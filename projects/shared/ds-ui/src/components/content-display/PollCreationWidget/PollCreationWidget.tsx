'use client';

import React, { useState } from 'react';
import styles from './PollCreationWidget.module.css';

export interface PollCreationWidgetProps {
  question?: string;
  className?: string;
}

export function PollCreationWidget({
  question = 'Which state manager are you adopting for React 19 apps?',
  className = ''
}: PollCreationWidgetProps) {
  const [selected, setSelected] = useState<number | null>(0);
  const options = [
    { label: 'Zustand 5.0 (Lightweight & Fast)', votes: 142 },
    { label: 'TanStack Store / React Query', votes: 98 },
    { label: 'Jotai / Recoil Atoms', votes: 34 }
  ];

  const total = options.reduce((a, b) => a + b.votes, 0);

  return (
    <div className={`${styles.card} ${className}`}>
      <span className={styles.badge}>COMMUNITY POLL</span>
      <h4 className={styles.q}>{question}</h4>
      <div className={styles.list}>
        {options.map((opt, i) => {
          const isVote = selected === i;
          const pct = Math.round((opt.votes / total) * 100);
          return (
            <div
              key={opt.label}
              className={`${styles.optRow} ${isVote ? styles.optActive : ''}`}
              onClick={() => setSelected(i)}
            >
              <div className={styles.fillBar} style={{ width: `${pct}%` }} />
              <div className={styles.optContent}>
                <span className={styles.optLabel}>{isVote ? '◉ ' : '○ '}{opt.label}</span>
                <span className={styles.pct}>{pct}%</span>
              </div>
            </div>
          );
        })}
      </div>
      <div className={styles.footer}>
        <span>{total} total votes</span>
        <span>• Closes in 2 days</span>
      </div>
    </div>
  );
}
