import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './ComparisonTable.module.css';

export interface ComparisonRow {
  feature: string;
  tierA: string;
  tierB: string;
}

export interface ComparisonTableProps {
  colA: string;
  colB: string;
  highlightCol?: 'A' | 'B';
  rows: ComparisonRow[];
  className?: string;
}

export function ComparisonTable({
  colA = 'Jindal Panther Fe500D',
  colB = 'Jindal Panther Fe550D',
  highlightCol = 'B',
  rows = [
    { feature: 'Min 0.2% Proof Stress (MPa)', tierA: '500 MPa', tierB: '550 MPa' },
    { feature: 'Ultimate Tensile Strength', tierA: '565 MPa', tierB: '600 MPa' },
    { feature: 'Total Elongation (%)', tierA: '16.0%', tierB: '14.5%' },
    { feature: 'Seismic & Ductility Rating', tierA: 'Grade A', tierB: 'High Seismic Zone' },
  ],
  className,
}: ComparisonTableProps) {
  const safeRows = Array.isArray(rows) ? rows : [];
  return (
    <div className={cn(styles.tableWrapper, className)}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.th}>Feature Spec</th>
            <th className={cn(styles.th, highlightCol === 'A' && styles.highlightTh)}>{colA}</th>
            <th className={cn(styles.th, highlightCol === 'B' && styles.highlightTh)}>{colB}</th>
          </tr>
        </thead>
        <tbody>
          {safeRows.map((row, idx) => (
            <tr key={idx}>
              <td className={cn(styles.td, styles.featureName)}>{row.feature}</td>
              <td className={cn(styles.td, highlightCol === 'A' && styles.highlightTd)}>{row.tierA}</td>
              <td className={cn(styles.td, highlightCol === 'B' && styles.highlightTd)}>{row.tierB}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
