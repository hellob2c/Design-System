import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './DenseTable.module.css';

export interface DenseTableProps {
  headers: string[];
  rows: (string | number)[][];
  className?: string;
}

export function DenseTable({ headers = [], rows = [], className }: DenseTableProps) {
  return (
    <div className={cn(styles.wrap, className)}>
      <table className={styles.table}>
        <thead>
          <tr>
            {headers.map((h, i) => (
              <th key={i}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, ri) => (
            <tr key={ri}>
              {r.map((cell, ci) => (
                <td key={ci}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
