'use client';
import React from 'react';
import styles from './HeatmapMatrix.module.css';

export interface HeatmapMatrixProps {
  title?: string;
  rows?: string[];
  data?: number[][];
}

export const HeatmapMatrix: React.FC<HeatmapMatrixProps> = ({
  title = 'Mill Stand Vibration Heatmap',
  rows = ['Stand 1', 'Stand 2', 'Stand 3'],
  data = [
    [1, 2, 3, 4, 2, 1],
    [2, 3, 4, 3, 2, 2],
    [1, 1, 2, 3, 4, 3]
  ]
}) => {
  return (
    <div className={styles.wrapper}>
      {title && <span className={styles.title}>{title}</span>}
      <div className={styles.matrix}>
        {data.map((row, rIdx) => (
          <div key={rIdx} className={styles.row}>
            <span className={styles.rowLabel}>{rows[rIdx]}</span>
            <div className={styles.cellRow}>
              {row.map((val, cIdx) => (
                <div key={cIdx} className={[styles.cell, styles['lvl' + val]].join(' ')} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
