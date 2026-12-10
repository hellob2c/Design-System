'use client';

import React, { useState } from 'react';
import styles from './SidebarFolderExplorer.module.css';

export function SidebarFolderExplorer() {
  const [open, setOpen] = useState(true);

  return (
    <div className={styles.tree}>
      <div className={styles.folder} onClick={() => setOpen(!open)}>
        <span>{open ? '📂' : '📁'}</span>
        <span className={styles.folderName}>src/components/ui</span>
      </div>
      {open && (
        <div className={styles.children}>
          <div className={styles.file}>📄 InteractiveTerminal.tsx</div>
          <div className={styles.file}>📄 SqlPlaygroundCard.tsx</div>
          <div className={styles.file}>📄 TokenUsageGauge.tsx</div>
        </div>
      )}
    </div>
  );
}
