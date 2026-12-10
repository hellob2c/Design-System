'use client';

import React, { useState } from 'react';
import styles from './MarkdownTableGenerator.module.css';

export interface MarkdownTableGeneratorProps {
  className?: string;
}

export function MarkdownTableGenerator({ className = '' }: MarkdownTableGeneratorProps) {
  const [copied, setCopied] = useState(false);

  const md = `| Feature | Free | Enterprise |\n| :--- | :--- | :--- |\n| SSO SAML | ✕ | ✓ Included |`;

  const copy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className={`${styles.box} ${className}`}>
      <div className={styles.top}>
        <span className={styles.title}>Markdown Table Generator</span>
        <button type="button" className={styles.btn} onClick={copy}>
          {copied ? 'Copied!' : 'Copy GFM'}
        </button>
      </div>
      <pre className={styles.code}>{md}</pre>
    </div>
  );
}
