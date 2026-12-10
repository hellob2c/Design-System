'use client';

import React, { useState } from 'react';
import styles from './ModelSelectorMatrix.module.css';

export interface ModelSelectorMatrixProps {
  onSelect?: (modelId: string) => void;
  className?: string;
}

export function ModelSelectorMatrix({ onSelect, className = '' }: ModelSelectorMatrixProps) {
  const [selected, setSelected] = useState('claude-3-5');

  const options = [
    { id: 'gpt-4o', name: 'OpenAI GPT-4o', tier: 'High Reasoning', latency: '420ms', cost: '$$$' },
    { id: 'claude-3-5', name: 'Claude 3.5 Sonnet', tier: 'Top Coding & Artifacts', latency: '380ms', cost: '$$$' },
    { id: 'gemini-1-5', name: 'Gemini 1.5 Flash', tier: 'High Speed & 1M Context', latency: '120ms', cost: '$' },
  ];

  const handlePick = (id: string) => {
    setSelected(id);
    onSelect?.(id);
  };

  return (
    <div className={`${styles.container} ${className}`}>
      <div className={styles.header}>
        <span className={styles.title}>Primary Foundation Model</span>
        <span className={styles.tag}>Live Routing</span>
      </div>
      <div className={styles.grid}>
        {options.map((opt) => {
          const isSelected = selected === opt.id;
          return (
            <div
              key={opt.id}
              className={`${styles.card} ${isSelected ? styles.cardActive : ''}`}
              onClick={() => handlePick(opt.id)}
            >
              <div className={styles.radioTop}>
                <div className={`${styles.radioCircle} ${isSelected ? styles.radioFilled : ''}`} />
                <span className={styles.name}>{opt.name}</span>
              </div>
              <div className={styles.tierName}>{opt.tier}</div>
              <div className={styles.metaRow}>
                <span>⚡ {opt.latency}</span>
                <span>{opt.cost}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
