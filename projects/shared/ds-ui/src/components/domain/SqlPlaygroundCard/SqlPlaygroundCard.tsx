'use client';

import React, { useState } from 'react';
import styles from './SqlPlaygroundCard.module.css';

export interface SqlPlaygroundCardProps {
  defaultQuery?: string;
}

export function SqlPlaygroundCard({
  defaultQuery = "SELECT id, name, tier, mrr FROM customers WHERE status = 'active' ORDER BY mrr DESC LIMIT 5;"
}: SqlPlaygroundCardProps) {
  const [query, setQuery] = useState(defaultQuery);
  const [running, setRunning] = useState(false);
  const [resultCount, setResultCount] = useState(5);

  const runQuery = () => {
    setRunning(true);
    setTimeout(() => {
      setRunning(false);
      setResultCount(Math.floor(Math.random() * 10) + 3);
    }, 450);
  };

  return (
    <div className={styles.card}>
      <div className={styles.top}>
        <div className={styles.dbBadge}>
          <span className={styles.pulse} />
          <span>Postgres Replica [read-only]</span>
        </div>
        <button className={styles.runBtn} onClick={runQuery} disabled={running}>
          {running ? 'Executing...' : '▶ Run Query'}
        </button>
      </div>
      <textarea
        className={styles.editor}
        rows={3}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <div className={styles.footer}>
        <span>Engine: Neon Serverless v16</span>
        <span>{resultCount} rows returned (4.8ms)</span>
      </div>
    </div>
  );
}
