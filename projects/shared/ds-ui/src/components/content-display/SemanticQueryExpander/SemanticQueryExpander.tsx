'use client';

import React, { useState } from 'react';
import styles from './SemanticQueryExpander.module.css';

export interface SemanticQueryExpanderProps {
  initialQuery?: string;
  className?: string;
}

export function SemanticQueryExpander({
  initialQuery = 'rate limiting distributed system',
  className = ''
}: SemanticQueryExpanderProps) {
  const [query, setQuery] = useState(initialQuery);
  const [selectedTokens, setSelectedTokens] = useState<string[]>(['token bucket', 'sliding window']);

  const suggestedSynonyms = ['leaky bucket', 'redis counter', 'concurrency guard', '429 backoff'];

  const toggle = (t: string) => {
    setSelectedTokens(prev => prev.includes(t) ? prev.filter(x => x !== t) : [...prev, t]);
  };

  return (
    <div className={`${styles.box} ${className}`}>
      <div className={styles.top}>
        <span className={styles.title}>Semantic Query Expander (HyDE)</span>
        <span className={styles.badge}>RAG Augmentation</span>
      </div>
      <input
        type="text"
        className={styles.input}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Enter base search phrase..."
      />
      <div className={styles.chipsRow}>
        <span className={styles.label}>Suggested Synonyms:</span>
        {suggestedSynonyms.map((s) => {
          const isAdded = selectedTokens.includes(s);
          return (
            <button
              key={s}
              type="button"
              className={isAdded ? styles.chipActive : styles.chip}
              onClick={() => toggle(s)}
            >
              {isAdded ? '✓ ' : '+ '}{s}
            </button>
          );
        })}
      </div>
    </div>
  );
}
