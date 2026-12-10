import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './SimplePagination.module.css';

export interface SimplePaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (p: number) => void;
  className?: string;
}

export function SimplePagination({ currentPage, totalPages, onPageChange, className }: SimplePaginationProps) {
  return (
    <div className={cn(styles.wrapper, className)}>
      <button
        type="button"
        disabled={currentPage <= 1}
        onClick={() => onPageChange(currentPage - 1)}
        className={styles.btn}
      >
        Previous
      </button>
      <span className={styles.text}>Page {currentPage} of {totalPages}</span>
      <button
        type="button"
        disabled={currentPage >= totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        className={styles.btn}
      >
        Next
      </button>
    </div>
  );
}
