'use client';
import React, { useState } from 'react';
import styles from './ExcelExportButton.module.css';

export interface ExcelExportButtonProps {
  onExport?: (format: 'xlsx' | 'csv' | 'pdf') => void;
}

export const ExcelExportButton: React.FC<ExcelExportButtonProps> = ({ onExport }) => {
  const [downloading, setDownloading] = useState(false);

  const triggerDownload = (fmt: 'xlsx' | 'csv' | 'pdf') => {
    setDownloading(true);
    onExport?.(fmt);
    setTimeout(() => setDownloading(false), 1500);
  };

  return (
    <div className={styles.wrapper}>
      <button
        type="button"
        className={styles.btn}
        disabled={downloading}
        onClick={() => triggerDownload('xlsx')}
      >
        <span className={styles.icon}>📊</span>
        <span>{downloading ? 'Generating Excel...' : 'Export Telemetry (.xlsx)'}</span>
      </button>
    </div>
  );
};
