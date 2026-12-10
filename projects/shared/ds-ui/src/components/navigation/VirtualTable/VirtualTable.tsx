'use client';
import React from 'react';
import styles from './VirtualTable.module.css';

export interface VirtualTableProps {
  totalRows?: number;
}

export const VirtualTable: React.FC<VirtualTableProps> = ({
  totalRows = 10420
}) => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.metaRow}>
        <span className={styles.badge}>Virtualized</span>
        <span className={styles.count}>{totalRows.toLocaleString()} rows in memory</span>
      </div>
      <div className={styles.mockScroll}>
        <div className={styles.row}><span>#8841</span><span>Plate 25mm</span><span>Passed</span></div>
        <div className={styles.row}><span>#8842</span><span>Rebar 12mm</span><span>Testing</span></div>
        <div className={styles.row}><span>#8843</span><span>Coil HRC</span><span>Dispatched</span></div>
      </div>
    </div>
  );
};
