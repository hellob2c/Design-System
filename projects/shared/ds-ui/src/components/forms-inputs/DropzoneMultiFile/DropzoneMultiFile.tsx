'use client';
import React from 'react';
import styles from './DropzoneMultiFile.module.css';

export interface DropzoneMultiFileProps {
  title?: string;
}

export const DropzoneMultiFile: React.FC<DropzoneMultiFileProps> = ({
  title = 'Drag multiple material test certs here'
}) => {
  return (
    <div className={styles.dropArea}>
      <span className={styles.icon}>📁</span>
      <span className={styles.text}>{title}</span>
      <span className={styles.hint}>PDF, CSV or XLSX up to 50MB</span>
    </div>
  );
};
