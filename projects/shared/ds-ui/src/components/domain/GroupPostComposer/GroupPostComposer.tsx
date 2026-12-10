'use client';

import React, { useState } from 'react';
import styles from './GroupPostComposer.module.css';

export interface GroupPostComposerProps {
  className?: string;
}

export function GroupPostComposer({ className = '' }: GroupPostComposerProps) {
  const [content, setContent] = useState('');
  const [posted, setPosted] = useState(false);

  const handlePost = () => {
    if (content.trim()) {
      setPosted(true);
      setTimeout(() => {
        setContent('');
        setPosted(false);
      }, 1200);
    }
  };

  return (
    <div className={`${styles.box} ${className}`}>
      <textarea
        className={styles.textarea}
        rows={2}
        placeholder="Start a technical discussion or share an artifact with the group..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <div className={styles.actionsBar}>
        <div className={styles.toolIcons}>
          <button type="button" className={styles.iconBtn} title="Attach Image">🖼️</button>
          <button type="button" className={styles.iconBtn} title="Insert Code Snippet">💻</button>
          <button type="button" className={styles.iconBtn} title="Create Poll">📊</button>
        </div>
        <button type="button" className={styles.publishBtn} onClick={handlePost}>
          {posted ? '✓ Published!' : 'Publish Post'}
        </button>
      </div>
    </div>
  );
}
