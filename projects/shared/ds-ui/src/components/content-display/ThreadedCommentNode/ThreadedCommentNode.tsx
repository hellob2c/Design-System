'use client';

import React, { useState } from 'react';
import styles from './ThreadedCommentNode.module.css';

export interface ThreadedCommentNodeProps {
  className?: string;
}

export function ThreadedCommentNode({ className = '' }: ThreadedCommentNodeProps) {
  const [likes, setLikes] = useState(4);

  return (
    <div className={`${styles.node} ${className}`}>
      <div className={styles.header}>
        <span className={styles.avatar}>👩‍💻</span>
        <span className={styles.author}>Clara Oswald</span>
        <span className={styles.time}>20m ago</span>
      </div>
      <p className={styles.body}>
        Should we consider adding edge KV caching for this route? It dropped p99 latency by 40% in staging.
      </p>
      <div className={styles.actions}>
        <button type="button" className={styles.likeBtn} onClick={() => setLikes(l => l + 1)}>
          ❤️ {likes}
        </button>
        <button type="button" className={styles.replyBtn}>Reply</button>
      </div>
    </div>
  );
}
