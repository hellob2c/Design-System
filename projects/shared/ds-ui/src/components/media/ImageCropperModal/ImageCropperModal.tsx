'use client';
import React, { useState } from 'react';
import styles from './ImageCropperModal.module.css';

export interface ImageCropperModalProps {
  aspectRatio?: string;
  onCrop?: () => void;
}

export const ImageCropperModal: React.FC<ImageCropperModalProps> = ({
  aspectRatio = '16:9',
  onCrop
}) => {
  const [ratio, setRatio] = useState(aspectRatio);

  return (
    <div className={styles.wrapper}>
      <div className={styles.cropArea}>
        <div className={styles.frame}>
          <span className={styles.ratioBadge}>{ratio} Crop Locked</span>
        </div>
      </div>
      <div className={styles.toolbar}>
        <div className={styles.ratios}>
          {['1:1', '16:9', 'Free'].map(r => (
            <button
              key={r}
              type="button"
              className={[styles.ratioBtn, ratio === r ? styles.active : ''].join(' ')}
              onClick={() => setRatio(r)}
            >
              {r}
            </button>
          ))}
        </div>
        <button type="button" className={styles.cropBtn} onClick={onCrop}>
          Apply Crop
        </button>
      </div>
    </div>
  );
};
