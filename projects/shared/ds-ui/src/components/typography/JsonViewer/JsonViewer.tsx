import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './JsonViewer.module.css';

export interface JsonViewerProps {
  data: Record<string, unknown> | unknown[];
  title?: string;
  className?: string;
}

export function JsonViewer({ data, title = 'JSON Payload', className }: JsonViewerProps) {
  return (
    <div className={cn(styles.box, className)}>
      <div className={styles.header}>
        <span>{title}</span>
      </div>
      <pre className={styles.pre}>
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
}
