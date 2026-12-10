'use client';

import React, { useState } from 'react';
import styles from './GamifiedMilestoneTracker.module.css';

export interface GamifiedMilestoneTrackerProps {
  className?: string;
}

export function GamifiedMilestoneTracker({ className = '' }: GamifiedMilestoneTrackerProps) {
  const [completed, setCompleted] = useState<number[]>([0, 1]);

  const milestones = [
    'Create your first workspace',
    'Invite a teammate',
    'Deploy to production environment'
  ];

  const toggle = (idx: number) => {
    setCompleted(prev => prev.includes(idx) ? prev.filter(i => i !== idx) : [...prev, idx]);
  };

  const pct = Math.round((completed.length / milestones.length) * 100);

  return (
    <div className={`${styles.card} ${className}`}>
      <div className={styles.top}>
        <span className={styles.title}>🚀 Activation Milestones</span>
        <span className={styles.pct}>{pct}% Completed</span>
      </div>
      <div className={styles.list}>
        {milestones.map((m, i) => {
          const isDone = completed.includes(i);
          return (
            <div key={m} className={styles.item} onClick={() => toggle(i)}>
              <span className={isDone ? styles.boxDone : styles.boxWait}>
                {isDone ? '✓' : ''}
              </span>
              <span className={isDone ? styles.labelDone : styles.label}>{m}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
