'use client';
import React from 'react';
import styles from './SankeyDiagram.module.css';

export interface SankeyDiagramProps {
  title?: string;
}

export const SankeyDiagram: React.FC<SankeyDiagramProps> = ({
  title = 'Blast Furnace Material Flow'
}) => {
  return (
    <div className={styles.wrapper}>
      {title && <span className={styles.title}>{title}</span>}
      <div className={styles.flowRow}>
        <div className={styles.node}>Iron Ore (100t)</div>
        <div className={styles.connector}>➔</div>
        <div className={styles.midGroup}>
          <div className={styles.branch}>Hot Metal (82t)</div>
          <div className={styles.branch}>Slag (18t)</div>
        </div>
        <div className={styles.connector}>➔</div>
        <div className={styles.node}>Prime Coils (79t)</div>
      </div>
    </div>
  );
};
