'use client';
import React from 'react';
import styles from './PivotTable.module.css';

export interface PivotTableProps {
  title?: string;
}

export const PivotTable: React.FC<PivotTableProps> = ({
  title = 'Q4 Plant Output Matrix (in 1,000 MT)'
}) => {
  return (
    <div className={styles.wrapper}>
      {title && <div className={styles.title}>{title}</div>}
      <div className={styles.tableResponsive}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.groupHeader}>Product / Mill</th>
              <th>Angul</th>
              <th>Raigarh</th>
              <th>Barbil</th>
              <th className={styles.totalHeader}>Total MT</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className={styles.rowLabel}>Hot Rolled Coils</td>
              <td>142.8</td>
              <td>118.4</td>
              <td>—</td>
              <td className={styles.totalCell}>261.2</td>
            </tr>
            <tr>
              <td className={styles.rowLabel}>TMT Rebars 550D</td>
              <td>94.2</td>
              <td>82.1</td>
              <td>48.5</td>
              <td className={styles.totalCell}>224.8</td>
            </tr>
            <tr>
              <td className={styles.rowLabel}>Steel Plates</td>
              <td>58.6</td>
              <td>64.3</td>
              <td>—</td>
              <td className={styles.totalCell}>122.9</td>
            </tr>
            <tr className={styles.grandRow}>
              <td>Grand Total</td>
              <td>295.6</td>
              <td>264.8</td>
              <td>48.5</td>
              <td className={styles.grandCell}>608.9 MT</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};
