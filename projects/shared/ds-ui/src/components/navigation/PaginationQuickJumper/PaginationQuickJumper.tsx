'use client';

import React, { useState } from 'react';
import styles from './PaginationQuickJumper.module.css';

export function PaginationQuickJumper() {
  const [page, setPage] = useState(14);
  const total = 120;

  return (
    <div className={styles.box}>
      <button className={styles.btn} onClick={() => setPage(p => Math.max(1, p - 1))}>◀</button>
      <span className={styles.info}>Page {page} of {total}</span>
      <button className={styles.btn} onClick={() => setPage(p => Math.min(total, p + 1))}>▶</button>
      <div className={styles.jump}>
        <span>Go to:</span>
        <input
          type="number"
          min={1}
          max={total}
          value={page}
          onChange={(e) => setPage(Number(e.target.value))}
          className={styles.input}
        />
      </div>
    </div>
  );
}
