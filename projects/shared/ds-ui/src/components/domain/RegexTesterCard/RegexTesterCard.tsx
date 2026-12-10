'use client';

import React, { useState } from 'react';
import styles from './RegexTesterCard.module.css';

export interface RegexTesterCardProps {
  defaultPattern?: string;
  defaultText?: string;
}

export function RegexTesterCard({
  defaultPattern = '^([a-zA-Z0-9_.-]+)@([a-zA-Z0-9-]+\\.[a-zA-Z0-9-.]+)$',
  defaultText = 'dev-ops_lead@antigravity.corp'
}: RegexTesterCardProps) {
  const [pattern, setPattern] = useState(defaultPattern);
  const [text, setText] = useState(defaultText);

  let isMatch = false;
  let matchGroup = '';
  try {
    const reg = new RegExp(pattern);
    isMatch = reg.test(text);
    const m = text.match(reg);
    if (m && m[1]) matchGroup = `Captured: "${m[1]}"`;
  } catch {
    isMatch = false;
  }

  return (
    <div className={styles.card}>
      <div className={styles.top}>
        <span className={styles.title}>RegEx Validator</span>
        <span className={isMatch ? styles.badgeSuccess : styles.badgeFail}>
          {isMatch ? '✓ Matches' : '✕ No Match'}
        </span>
      </div>
      <div className={styles.field}>
        <label>Pattern (RegEx)</label>
        <input value={pattern} onChange={(e) => setPattern(e.target.value)} />
      </div>
      <div className={styles.field}>
        <label>Test Sample</label>
        <input value={text} onChange={(e) => setText(e.target.value)} />
      </div>
      {matchGroup && <div className={styles.captured}>{matchGroup}</div>}
    </div>
  );
}
