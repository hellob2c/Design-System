'use client';
import React, { useState } from 'react';
import styles from './ColumnReorderTable.module.css';

export interface ColumnItem {
  key?: string;
  label?: string;
}

export interface ColumnReorderTableProps {
  title?: string;
  columns?: (string | ColumnItem)[];
  initialData?: Record<string, any>[];
}

export const ColumnReorderTable: React.FC<ColumnReorderTableProps> = ({
  title = 'Drag & Reorder Table Columns',
  columns,
  initialData
}) => {
  const defaultCols = ['Batch #', 'Heat Temp', 'Dispatch Port', 'Status'];
  const initialCols = columns
    ? columns.map((c, i) => (typeof c === 'string' ? c : (c.label || c.key || `Col ${i + 1}`)))
    : defaultCols;
  const [cols, setCols] = useState<string[]>(initialCols);

  const shiftLeft = (idx: number) => {
    if (idx === 0) return;
    const next = [...cols];
    const temp = next[idx];
    next[idx] = next[idx - 1];
    next[idx - 1] = temp;
    setCols(next);
  };

  return (
    <div className={styles.wrapper}>
      <span className={styles.title}>{title}</span>
      <div className={styles.headerRow}>
        {cols.map((col, i) => (
          <div key={`col-${col}-${i}`} className={styles.colHeader} onClick={() => shiftLeft(i)} title="Click to shift left">
            <span>{col}</span>
            <span className={styles.arrow}>{i > 0 ? '◀' : '•'}</span>
          </div>
        ))}
      </div>
      <div className={styles.dataRow}>
        <span>BT-4019</span>
        <span>1,240°C</span>
        <span>Paradip</span>
        <span className={styles.statusPill}>Passed</span>
      </div>
    </div>
  );
};
