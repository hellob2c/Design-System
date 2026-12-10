'use client';

import React, { useState } from 'react';
import styles from './PostCommentThreadNode.module.css';

export interface PostCommentThreadNodeProps {
  className?: string;
}

export function PostCommentThreadNode({ className = '' }: PostCommentThreadNodeProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className={`${styles.node} ${className}`}>
      <div className={styles.head}>
        <span className={styles.author}>Liam Chen</span>
        <span className={styles.badge}>MOD</span>
        <span className={styles.time}>12m ago</span>
        <button type="button" className={styles.collapse} onClick={() => setCollapsed(!collapsed)}>
          {collapsed ? '[+] Expand' : '[-]'}
        </button>
      </div>
      {!collapsed && (
        <p className={styles.text}>
          We observed a 3x drop in memory pressure after migrating from polling to server-sent event streams.
        </p>
      )}
    </div>
  );
}
