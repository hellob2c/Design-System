'use client';
import React, { useState } from 'react';
import styles from './InlineEditTable.module.css';

export interface InlineEditTableProps {
  initialRows?: { id: string; coilId: string; weight: string; grade: string }[];
}

export const InlineEditTable: React.FC<InlineEditTableProps> = ({
  initialRows = [
    { id: '1', coilId: 'C-9021', weight: '24.2 MT', grade: 'IS 2062' },
    { id: '2', coilId: 'C-9022', weight: '28.6 MT', grade: 'Fe 550D' }
  ]
}) => {
  const [rows, setRows] = useState(initialRows);
  const [editingId, setEditingId] = useState<string | null>(null);

  const updateWeight = (id: string, newWeight: string) => {
    setRows(rows.map(r => r.id === id ? { ...r, weight: newWeight } : r));
  };

  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Coil ID</th>
            <th>Weight (Click to edit)</th>
            <th>Grade</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(r => (
            <tr key={r.id}>
              <td className={styles.bold}>{r.coilId}</td>
              <td>
                {editingId === r.id ? (
                  <input
                    type="text"
                    className={styles.inlineInput}
                    defaultValue={r.weight}
                    onBlur={(e) => {
                      updateWeight(r.id, e.target.value);
                      setEditingId(null);
                    }}
                    autoFocus
                  />
                ) : (
                  <span className={styles.editableCell} onClick={() => setEditingId(r.id)}>
                    {r.weight} ✎
                  </span>
                )}
              </td>
              <td>{r.grade}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
