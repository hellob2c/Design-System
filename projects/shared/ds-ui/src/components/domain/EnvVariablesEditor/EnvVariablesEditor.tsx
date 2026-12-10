'use client';

import React, { useState } from 'react';
import styles from './EnvVariablesEditor.module.css';

export interface EnvVariablesEditorProps {
  initialVars?: { key: string; value: string }[];
}

export function EnvVariablesEditor({
  initialVars = [
    { key: 'DATABASE_URL', value: 'postgres://admin:****@db.cloud:5432/core' },
    { key: 'NODE_ENV', value: 'production' },
    { key: 'RATE_LIMIT_RPM', value: '1200' }
  ]
}: EnvVariablesEditorProps) {
  const [vars, setVars] = useState(initialVars);
  const [newKey, setNewKey] = useState('');
  const [newVal, setNewVal] = useState('');

  const add = () => {
    if (newKey) {
      setVars([...vars, { key: newKey.toUpperCase(), value: newVal }]);
      setNewKey('');
      setNewVal('');
    }
  };

  return (
    <div className={styles.box}>
      <div className={styles.title}>Environment Variables (.env)</div>
      <div className={styles.list}>
        {vars.map((v, i) => (
          <div key={i} className={styles.row}>
            <span className={styles.k}>{v.key}=</span>
            <span className={styles.v}>{v.value}</span>
          </div>
        ))}
      </div>
      <div className={styles.addForm}>
        <input placeholder="KEY" value={newKey} onChange={e => setNewKey(e.target.value)} />
        <input placeholder="value" value={newVal} onChange={e => setNewVal(e.target.value)} />
        <button onClick={add}>+ Add</button>
      </div>
    </div>
  );
}
