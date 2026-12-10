import React from 'react';
import Image from 'next/image';
import { cn } from '../../../utils/cn';
import styles from './ImageThumbnail.module.css';

export interface ImageThumbnailProps {
  src: string;
  alt: string;
  size?: number;
  rounded?: boolean;
  className?: string;
}

export function ImageThumbnail({ src = '/images/jindal-steel-logo-dark.svg', alt = 'Thumbnail', size = 64, rounded = false, className }: ImageThumbnailProps) {
  const imgSrc = src && src.trim() !== '' ? src : '/images/jindal-steel-logo-dark.svg';
  return (
    <div
      className={cn(styles.thumb, rounded && styles.rounded, className)}
      style={{ width: size, height: size }}
    >
      <Image src={imgSrc} alt={alt} fill className={styles.img} sizes={`${size}px`} />
    </div>
  );
}
