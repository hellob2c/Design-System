'use client';
import React, { useState } from 'react';
import styles from './DataGridTable.module.css';

export interface DataGridColumn {
  key: string;
  label: string;
}

export interface DataGridTableProps {
  columns?: DataGridColumn[];
  rows?: Record<string, string | number>[];
}

export const DataGridTable: React.FC<DataGridTableProps> = ({
  columns = [
    { key: 'heatNo', label: 'Heat #' },
    { key: 'grade', label: 'Steel Grade' },
    { key: 'weight', label: 'Weight (MT)' },
    { key: 'status', label: 'Quality Status' }
  ],
  rows = [
    { heatNo: 'HT-9014', grade: 'IS 2062 E250', weight: 42.5, status: 'Passed' },
    { heatNo: 'HT-9015', grade: 'SAIL Hard', weight: 38.1, status: 'Testing' },
    { heatNo: 'HT-9016', grade: 'TMT 550D', weight: 51.4, status: 'Passed' },
    { heatNo: 'HT-9017', grade: 'EN8 D', weight: 29.8, status: 'Hold' }
  ]
}) => {
  const [selectedRows, setSelectedRows] = useState<number[]>([0]);

  const toggleRow = (idx: number) => {
    setSelectedRows(prev =>
      prev.includes(idx) ? prev.filter(i => i !== idx) : [...prev, idx]
    );
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.tableHeader}>
        <span className={styles.selectionCount}>{selectedRows.length} rows selected</span>
        <div className={styles.actions}>
          <button type="button" className={styles.filterBtn}>Filter ▾</button>
          <button type="button" className={styles.exportBtn}>Export CSV</button>
        </div>
      </div>
      <div className={styles.tableResponsive}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th style={{ width: 30 }} />
              {columns.map(c => (
                <th key={c.key}>{c.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => {
              const isSel = selectedRows.includes(i);
              return (
                <tr key={i} className={isSel ? styles.rowSelected : ''} onClick={() => toggleRow(i)}>
                  <td>
                    <input type="checkbox" checked={isSel} readOnly />
                  </td>
                  {columns.map(c => (
                    <td key={c.key}>
                      {c.key === 'status' ? (
                        <span className={[styles.badge, styles[String(row[c.key]).toLowerCase()]].filter(Boolean).join(' ')}>
                          {row[c.key]}
                        </span>
                      ) : (
                        row[c.key]
                      )}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
