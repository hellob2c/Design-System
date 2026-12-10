'use client';
import React, { useState, useRef } from 'react';
import { cn } from '../../../utils/cn';
import styles from './FileDropZone.module.css';

export interface FileDropZoneProps {
  accept?: string;
  multiple?: boolean;
  maxSizeMb?: number;
  onFilesAccepted: (files: File[]) => void;
  className?: string;
}

export function FileDropZone({
  accept = '*/*',
  multiple = false,
  maxSizeMb = 10,
  onFilesAccepted,
  className,
}: FileDropZoneProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files?.length) {
      const validFiles = Array.from(e.dataTransfer.files).filter(
        (f) => f.size <= maxSizeMb * 1024 * 1024
      );
      onFilesAccepted(validFiles);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.length) {
      onFilesAccepted(Array.from(e.target.files));
    }
  };

  return (
    <div
      className={cn(styles.dropzone, isDragOver && styles.dragOver, className)}
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragOver(true);
      }}
      onDragLeave={() => setIsDragOver(false)}
      onDrop={handleDrop}
      onClick={() => inputRef.current?.click()}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        onChange={handleChange}
        style={{ display: 'none' }}
      />
      <div className={styles.iconCircle}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="17 8 12 3 7 8" />
          <line x1="12" y1="3" x2="12" y2="15" />
        </svg>
      </div>
      <div className={styles.textWrap}>
        <span className={styles.mainText}>Click to upload or drag & drop</span>
        <span className={styles.subText}>Max file size: {maxSizeMb} MB</span>
      </div>
    </div>
  );
}
