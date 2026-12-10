'use client';
import React, { useState } from 'react';
import { cn } from '../../../utils/cn';
import styles from './ClearableSearch.module.css';

export interface ClearableSearchProps {
  placeholder?: string;
  onSearch?: (query: string) => void;
  className?: string;
}

export function ClearableSearch({ placeholder = 'Search rebar grades...', onSearch, className }: ClearableSearchProps) {
  const [val, setVal] = useState('');
  return (
    <div className={cn(styles.wrapper, className)}>
      <svg className={styles.icon} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
      <input
        type="text"
        className={styles.input}
        placeholder={placeholder}
        value={val}
        onChange={(e) => {
          setVal(e.target.value);
          onSearch?.(e.target.value);
        }}
      />
      {val && (
        <button
          type="button"
          className={styles.clearBtn}
          onClick={() => {
            setVal('');
            onSearch?.('');
          }}
          aria-label="Clear search"
        >
          ✕
        </button>
      )}
    </div>
  );
}
