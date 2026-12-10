'use client';
import React from 'react';
import styles from './PdfAnnotationViewer.module.css';

export interface PdfAnnotationViewerProps {
  docName?: string;
  annotationsCount?: number;
}

export const PdfAnnotationViewer: React.FC<PdfAnnotationViewerProps> = ({
  docName = 'IS_1786_Mill_Certificate.pdf',
  annotationsCount = 3
}) => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <span className={styles.name}>{docName}</span>
        <span className={styles.badge}>{annotationsCount} Notes</span>
      </div>
      <div className={styles.pageMock}>
        <div className={styles.highlight}>Tensile Proof: 585 MPa</div>
      </div>
    </div>
  );
};
