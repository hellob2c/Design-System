'use client';
import React from 'react';
import styles from './GeoMapMarker.module.css';

export interface GeoMapMarkerProps {
  location?: string;
  coords?: string;
}

export const GeoMapMarker: React.FC<GeoMapMarkerProps> = ({
  location = 'Angul Integrated Steel Plant',
  coords = '20.8398° N, 85.1500° E'
}) => {
  return (
    <div className={styles.wrapper}>
      <span className={styles.pin}>📍</span>
      <div className={styles.details}>
        <span className={styles.loc}>{location}</span>
        <span className={styles.coords}>{coords}</span>
      </div>
    </div>
  );
};
