'use client';

import React, { useState } from 'react';
import styles from './CohortDrilldownMatrix.module.css';

export interface CohortDrilldownMatrixProps {
  className?: string;
}

export function CohortDrilldownMatrix({ className = '' }: CohortDrilldownMatrixProps) {
  const [activeCell, setActiveCell] = useState<string | null>('Sep-M2');

  const rows = [
    { cohort: 'July', users: '14,200', ret: [100, 72, 61, 54] },
    { cohort: 'August', users: '18,500', ret: [100, 78, 67, 59] },
    { cohort: 'September', users: '21,100', ret: [100, 84, 73, 66] }
  ];

  return (
    <div className={`${styles.wrap} ${className}`}>
      <div className={styles.top}>
        <span className={styles.title}>Cohort Retention Heatmap</span>
        <span className={styles.info}>Click cell to isolate segment</span>
      </div>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Cohort</th>
            <th>Size</th>
            <th>M0</th>
            <th>M1</th>
            <th>M2</th>
            <th>M3</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.cohort}>
              <td className={styles.cName}>{r.cohort}</td>
              <td className={styles.cSize}>{r.users}</td>
              {r.ret.map((pct, idx) => {
                const cellId = `${r.cohort}-M${idx}`;
                const isSelected = activeCell === cellId;
                return (
                  <td
                    key={idx}
                    className={`${styles.cell} ${isSelected ? styles.cellActive : ''}`}
                    style={{ background: `rgba(2, 132, 199, ${pct / 120})` }}
                    onClick={() => setActiveCell(cellId)}
                  >
                    {pct}%
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
