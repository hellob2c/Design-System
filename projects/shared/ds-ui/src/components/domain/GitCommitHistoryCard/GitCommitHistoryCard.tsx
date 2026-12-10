import React from 'react';
import styles from './GitCommitHistoryCard.module.css';

export interface GitCommitHistoryCardProps {
  commits?: { hash: string; msg: string; author: string; time: string; branch: string }[];
}

export function GitCommitHistoryCard({
  commits = [
    { hash: 'e92bc4a', msg: 'feat(auth): add passkey WebAuthn fallback', author: 'Elena R.', time: '12m ago', branch: 'main' },
    { hash: '43d8f10', msg: 'fix(core): mitigate re-render cascades in table', author: 'David K.', time: '1h ago', branch: 'main' },
    { hash: '7c01ab2', msg: 'chore: bump turbopack bundler v16.4 engine', author: 'Alex M.', time: '4h ago', branch: 'feat/turbo' }
  ]
}: GitCommitHistoryCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.top}>
        <span className={styles.title}>Git Commit Stream</span>
        <span className={styles.badge}>origin/main</span>
      </div>
      <div className={styles.list}>
        {commits.map((c) => (
          <div key={c.hash} className={styles.row}>
            <span className={styles.hash}>{c.hash}</span>
            <div className={styles.info}>
              <div className={styles.msg}>{c.msg}</div>
              <div className={styles.meta}>{c.author} • {c.time} on <span className={styles.branch}>{c.branch}</span></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
