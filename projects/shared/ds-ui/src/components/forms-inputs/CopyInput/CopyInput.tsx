'use client';
import React, { useState } from 'react';
import { cn } from '../../../utils/cn';
import styles from './CopyInput.module.css';

export interface CopyInputProps {
  value: string;
  label?: string;
  className?: string;
}

export function CopyInput({ value, label, className }: CopyInputProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  };

  return (
    <div className={cn(styles.wrapper, className)}>
      {label && <label className={styles.label}>{label}</label>}
      <div className={styles.inputRow}>
        <input
          type="text"
          readOnly
          value={value}
          className={styles.input}
          onClick={(e) => (e.target as HTMLInputElement).select()}
        />
        <button
          type="button"
          className={cn(styles.copyBtn, copied && styles.copied)}
          onClick={handleCopy}
          aria-label={copied ? 'Copied to clipboard' : 'Copy value'}
        >
          {copied ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
              <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
            </svg>
          )}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
    </div>
  );
}
