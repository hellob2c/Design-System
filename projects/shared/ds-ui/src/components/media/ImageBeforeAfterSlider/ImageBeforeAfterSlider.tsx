'use client';

import React, { useState } from 'react';
import styles from './ImageBeforeAfterSlider.module.css';

export function ImageBeforeAfterSlider() {
  const [sliderPos, setSliderPos] = useState(50);

  return (
    <div className={styles.container}>
      <div className={styles.preview}>
        <div className={styles.beforeHalf} style={{ width: `${sliderPos}%` }}>
          <span>BEFORE (Raw 1080p)</span>
        </div>
        <div className={styles.afterHalf}>
          <span>AFTER (4K AI Upscaled)</span>
        </div>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={sliderPos}
        onChange={(e) => setSliderPos(Number(e.target.value))}
        className={styles.range}
      />
    </div>
  );
}
