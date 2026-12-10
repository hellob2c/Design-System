import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './PdfPreview.module.css';

export interface PdfPreviewProps {
  fileName: string;
  fileSize?: string;
  downloadUrl?: string;
  className?: string;
}

export function PdfPreview({
  fileName,
  fileSize = '2.4 MB',
  downloadUrl = '#',
  className,
}: PdfPreviewProps) {
  return (
    <div className={cn(styles.card, className)}>
      <div className={styles.pdfIcon}>PDF</div>
      <div className={styles.details}>
        <span className={styles.name}>{fileName}</span>
        <span className={styles.size}>{fileSize}</span>
      </div>
      <a href={downloadUrl} download className={styles.downloadBtn}>
        Download
      </a>
    </div>
  );
}
