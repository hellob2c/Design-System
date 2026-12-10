'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import { cn } from '../../../utils/cn';
import styles from './ImageComparisonPreview.module.css';

export interface ImageComparisonPreviewProps {
  beforeSrc: string;
  afterSrc: string;
  className?: string;
}

export function ImageComparisonPreview({
  beforeSrc = '/images/jindal-steel-logo-dark.svg',
  afterSrc = '/images/jindal-steel-logo-dark.svg',
  className,
}: ImageComparisonPreviewProps) {
  const [showAfter, setShowAfter] = useState(false);
  const activeSrc = (showAfter ? afterSrc : beforeSrc) || '/images/jindal-steel-logo-dark.svg';
  return (
    <div className={cn(styles.box, className)}>
      <Image src={activeSrc} alt="Preview" fill className={styles.img} />
      <button type="button" className={styles.toggle} onClick={() => setShowAfter(!showAfter)}>
        {showAfter ? 'Show Normal' : 'Show CRS Coated'}
      </button>
    </div>
  );
}
