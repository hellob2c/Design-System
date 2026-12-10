'use client';

import React from 'react';
import Image from 'next/image';
import { cn } from '../../../utils/cn';
import styles from './MediaGallery.module.css';

export interface GalleryImage {
  id: string;
  src: string;
  alt?: string;
}

export interface MediaGalleryProps {
  images: GalleryImage[];
  onImageClick?: (image: GalleryImage) => void;
  className?: string;
}

export function MediaGallery({ images = [], onImageClick, className }: MediaGalleryProps) {
  return (
    <div className={cn(styles.grid, className)}>
      {images.map((img: any, idx) => {
        const imgSrc = typeof img === 'string' ? img : (img?.src || '/images/jindal-steel-logo-dark.svg');
        const imgKey = typeof img === 'string' ? `mg-${idx}` : (img?.id || `mg-${idx}`);
        const imgAlt = typeof img === 'string' ? 'Gallery photo' : (img?.alt || 'Gallery photo');
        return (
          <div
            key={imgKey}
            className={styles.item}
            onClick={() => onImageClick?.(img)}
          >
            {imgSrc ? (
              <Image
                src={imgSrc}
                alt={imgAlt}
                fill
                className={styles.image}
              />
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
