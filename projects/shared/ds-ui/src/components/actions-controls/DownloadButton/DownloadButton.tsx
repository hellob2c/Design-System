import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './DownloadButton.module.css';

export interface DownloadButtonProps {
  filename: string;
  fileSize?: string;
  onDownload: () => void;
  className?: string;
}

export function DownloadButton({ filename, fileSize, onDownload, className }: DownloadButtonProps) {
  return (
    <button type="button" className={cn(styles.btn, className)} onClick={onDownload}>
      <span className={styles.icon}>📥</span>
      <div className={styles.textWrap}>
        <span className={styles.name}>{filename}</span>
        {fileSize && <span className={styles.size}>{fileSize}</span>}
      </div>
    </button>
  );
}
