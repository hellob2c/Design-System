import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './AttachmentPreviewCard.module.css';

export interface AttachmentPreviewCardProps {
  fileName: string;
  fileExt: string;
  size: string;
  className?: string;
}

export function AttachmentPreviewCard({ fileName, fileExt, size, className }: AttachmentPreviewCardProps) {
  return (
    <div className={cn(styles.card, className)}>
      <div className={styles.badge}>{fileExt}</div>
      <div className={styles.info}>
        <strong className={styles.name}>{fileName}</strong>
        <span className={styles.size}>{size}</span>
      </div>
    </div>
  );
}
