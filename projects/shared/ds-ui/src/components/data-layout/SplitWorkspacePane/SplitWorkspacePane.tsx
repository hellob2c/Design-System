'use client';

import React, { useState } from 'react';
import styles from './SplitWorkspacePane.module.css';

export interface SplitWorkspacePaneProps {
  className?: string;
}

export function SplitWorkspacePane({ className = '' }: SplitWorkspacePaneProps) {
  const [ratio, setRatio] = useState(50);

  return (
    <div className={`${styles.wrap} ${className}`}>
      <div className={styles.pane} style={{ width: `${ratio}%` }}>
        <span>Source Code (Editor)</span>
      </div>
      <div className={styles.divider} />
      <div className={styles.pane} style={{ width: `${100 - ratio}%` }}>
        <span>Live Canvas / Preview</span>
      </div>
    </div>
  );
}
