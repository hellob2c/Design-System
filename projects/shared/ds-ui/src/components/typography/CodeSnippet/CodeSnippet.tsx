'use client';

import React, { useState } from 'react';
import { cn } from '../../../utils/cn';
import styles from './CodeSnippet.module.css';

export interface CodeSnippetProps {
  code: string;
  className?: string;
}

export function CodeSnippet({ code, className }: CodeSnippetProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={cn(styles.wrapper, className)}>
      <code className={styles.code}>{code}</code>
      <button
        type="button"
        className={cn(styles.copyBtn, copied && styles.copied)}
        onClick={handleCopy}
      >
        {copied ? (
          <>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            <span>Copied</span>
          </>
        ) : (
          <>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
              <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
            </svg>
            <span>Copy</span>
          </>
        )}
      </button>
    </div>
  );
}

