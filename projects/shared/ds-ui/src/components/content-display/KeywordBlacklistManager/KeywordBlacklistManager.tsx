'use client';

import React, { useState } from 'react';
import styles from './KeywordBlacklistManager.module.css';

export interface KeywordBlacklistManagerProps {
  initialKeywords?: string[];
  onChange?: (keywords: string[]) => void;
  className?: string;
}

export function KeywordBlacklistManager({
  initialKeywords = ['t.me/', 'airdrop-claim', 'whatsapp +1', 'free-tokens', 'discord.gg/scam'],
  onChange,
  className = '',
}: KeywordBlacklistManagerProps) {
  const [keywords, setKeywords] = useState<string[]>(initialKeywords);
  const [inputVal, setInputVal] = useState('');

  const addKeyword = () => {
    const trimmed = inputVal.trim().toLowerCase();
    if (trimmed && !keywords.includes(trimmed)) {
      const next = [...keywords, trimmed];
      setKeywords(next);
      onChange?.(next);
      setInputVal('');
    }
  };

  const removeKeyword = (kw: string) => {
    const next = keywords.filter((k) => k !== kw);
    setKeywords(next);
    onChange?.(next);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addKeyword();
    }
  };

  return (
    <div className={`${styles.container} ${className}`}>
      <div className={styles.header}>
        <div>
          <h4 className={styles.title}>Keyword Blacklist Filter</h4>
          <p className={styles.subtitle}>Posts containing these phrases will be automatically quarantined</p>
        </div>
        <span className={styles.badge}>{keywords.length} active</span>
      </div>

      <div className={styles.chipGrid}>
        {keywords.map((kw) => (
          <span key={kw} className={styles.chip}>
            <span className={styles.chipText}>{kw}</span>
            <button
              className={styles.removeChipBtn}
              onClick={() => removeKeyword(kw)}
              title="Remove keyword"
            >
              ✕
            </button>
          </span>
        ))}
      </div>

      <div className={styles.inputRow}>
        <input
          type="text"
          className={styles.input}
          placeholder="Add blocked phrase or pattern (press Enter)..."
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button className={styles.addBtn} onClick={addKeyword} disabled={!inputVal.trim()}>
          Add Filter
        </button>
      </div>
    </div>
  );
}
