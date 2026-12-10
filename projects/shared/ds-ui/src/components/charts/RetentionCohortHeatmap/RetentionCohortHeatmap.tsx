import React from 'react';
import styles from './RetentionCohortHeatmap.module.css';

export interface RetentionCohortHeatmapProps {
  cohorts?: { week: string; size: number; retention: number[] }[];
}

export function RetentionCohortHeatmap({
  cohorts = [
    { week: 'W1 (Oct 01)', size: 1420, retention: [100, 78, 64, 58, 52] },
    { week: 'W2 (Oct 08)', size: 1680, retention: [100, 81, 68, 62, 57] },
    { week: 'W3 (Oct 15)', size: 1540, retention: [100, 84, 71, 65, 60] }
  ]
}: RetentionCohortHeatmapProps) {
  return (
    <div className={styles.tableBox}>
      <div className={styles.header}>Retention Cohort Matrix (%)</div>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Cohort</th>
            <th>Users</th>
            <th>W0</th>
            <th>W1</th>
            <th>W2</th>
            <th>W3</th>
            <th>W4</th>
          </tr>
        </thead>
        <tbody>
          {cohorts.map((c) => (
            <tr key={c.week}>
              <td className={styles.weekName}>{c.week}</td>
              <td className={styles.size}>{c.size.toLocaleString()}</td>
              {c.retention.map((pct, idx) => (
                <td
                  key={idx}
                  className={styles.cell}
                  style={{ background: `rgba(59, 130, 246, ${pct / 120})`, color: pct > 70 ? '#fff' : '#cbd5e1' }}
                >
                  {pct}%
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
