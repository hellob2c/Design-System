import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './FileCard.module.css';

export interface FileCardProps {
  name: string;
  ext?: string;
  size?: string;
  onRemove?: () => void;
  className?: string;
}

export function FileCard({ name, ext = 'PDF', size = '2.4 MB', onRemove, className }: FileCardProps) {
  return (
    <div className={cn(styles.card, className)}>
      <div className={styles.extBadge}>{ext}</div>
      <div className={styles.info}>
        <span className={styles.name}>{name}</span>
        <span className={styles.size}>{size}</span>
      </div>
      {onRemove && (
        <button type="button" className={styles.removeBtn} onClick={onRemove} aria-label="Remove file">✕</button>
      )}
    </div>
  );
}
