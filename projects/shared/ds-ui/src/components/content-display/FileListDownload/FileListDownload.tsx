import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './FileListDownload.module.css';

export interface FileItem {
  name: string;
  size: string;
}

export interface FileListDownloadProps {
  files: FileItem[];
  className?: string;
}

export function FileListDownload({ files = [], className }: FileListDownloadProps) {
  return (
    <div className={cn(styles.list, className)}>
      {files.map((f, i) => (
        <div key={i} className={styles.row}>
          <span className={styles.name}>📄 {f.name}</span>
          <span className={styles.size}>{f.size}</span>
          <button type="button" className={styles.btn} onClick={() => alert(`Downloading ${f.name}`)}>
            Download
          </button>
        </div>
      ))}
    </div>
  );
}
