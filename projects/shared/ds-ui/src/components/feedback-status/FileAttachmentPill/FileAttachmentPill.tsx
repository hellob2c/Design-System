import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './FileAttachmentPill.module.css';

export interface FileAttachmentPillProps {
  name: string;
  size?: string;
  onDownload?: () => void;
  className?: string;
}

export function FileAttachmentPill({ name, size = '1.2 MB', onDownload, className }: FileAttachmentPillProps) {
  return (
    <div className={cn(styles.pill, className)}>
      <span className={styles.icon}>📎</span>
      <span className={styles.name}>{name}</span>
      <span className={styles.size}>({size})</span>
      {onDownload && (
        <button type="button" className={styles.dl} onClick={onDownload} aria-label="Download">↓</button>
      )}
    </div>
  );
}
