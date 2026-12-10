'use client';

import React, { useState } from 'react';
import styles from './GroupRulesAccordion.module.css';

export interface GroupRulesAccordionProps {
  className?: string;
}

export function GroupRulesAccordion({ className = '' }: GroupRulesAccordionProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const rules = [
    { num: 1, title: 'Constructive Tech Debates Only', desc: 'No personal attacks or bad-faith arguments. Back claims with benchmarks.' },
    { num: 2, title: 'No Unsolicited Commercial Spam', desc: 'Self-promotion belongs exclusively in the #showcase weekly thread.' },
    { num: 3, title: 'Respect Confidentiality & IP', desc: 'Never leak unreleased enterprise API keys or proprietary source files.' },
  ];

  return (
    <div className={`${styles.wrap} ${className}`}>
      <span className={styles.header}>COMMUNITY CODE OF CONDUCT</span>
      <div className={styles.list}>
        {rules.map((r, i) => {
          const isOpen = openIdx === i;
          return (
            <div key={r.num} className={styles.ruleItem}>
              <div className={styles.ruleHead} onClick={() => setOpenIdx(isOpen ? null : i)}>
                <span className={styles.numBadge}>#{r.num}</span>
                <span className={styles.rTitle}>{r.title}</span>
                <span className={styles.arrow}>{isOpen ? '▲' : '▼'}</span>
              </div>
              {isOpen && <p className={styles.rDesc}>{r.desc}</p>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
