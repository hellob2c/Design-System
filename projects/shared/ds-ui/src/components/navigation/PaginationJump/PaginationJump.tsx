'use client';
import React, { useState } from 'react';
import { cn } from '../../../utils/cn';
import styles from './PaginationJump.module.css';

export interface PaginationJumpProps {
  totalPages?: number;
  currentPage?: number;
  onJump?: (page: number) => void;
  className?: string;
}

export function PaginationJump({ totalPages = 24, currentPage = 3, onJump, className }: PaginationJumpProps) {
  const [val, setVal] = useState(String(currentPage));
  return (
    <div className={cn(styles.wrapper, className)}>
      <span className={styles.text}>Page {currentPage} of {totalPages}</span>
      <span className={styles.sep}>|</span>
      <label className={styles.jumpLabel}>
        Go to:
        <input
          type="number"
          min="1"
          max={totalPages}
          className={styles.input}
          value={val}
          onChange={(e) => setVal(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') onJump?.(Number(val));
          }}
        />
      </label>
    </div>
  );
}
