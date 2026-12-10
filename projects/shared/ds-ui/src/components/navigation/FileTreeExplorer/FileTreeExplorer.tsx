'use client';
import React, { useState } from 'react';
import styles from './FileTreeExplorer.module.css';

export interface FileTreeExplorerProps {
  rootName?: string;
}

export const FileTreeExplorer: React.FC<FileTreeExplorerProps> = ({
  rootName = 'src/components'
}) => {
  const [open, setOpen] = useState(true);

  return (
    <div className={styles.wrapper}>
      <div className={styles.folderRow} onClick={() => setOpen(!open)}>
        <span>{open ? '📂' : '📁'}</span>
        <span className={styles.name}>{rootName}</span>
      </div>
      {open && (
        <div className={styles.childList}>
          <div className={styles.fileRow}><span>📄</span><span>WaterfallChart.tsx</span></div>
          <div className={styles.fileRow}><span>📄</span><span>WaterfallChart.module.css</span></div>
          <div className={styles.fileRow}><span>📄</span><span>index.ts</span></div>
        </div>
      )}
    </div>
  );
};
