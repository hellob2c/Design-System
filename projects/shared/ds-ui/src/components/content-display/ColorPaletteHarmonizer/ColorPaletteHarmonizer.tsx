'use client';

import React, { useState } from 'react';
import styles from './ColorPaletteHarmonizer.module.css';

export interface ColorPaletteHarmonizerProps {
  className?: string;
}

export function ColorPaletteHarmonizer({ className = '' }: ColorPaletteHarmonizerProps) {
  const [base, setBase] = useState('#3b82f6');
  const palette = [base, '#60a5fa', '#93c5fd', '#bfdbfe'];

  return (
    <div className={`${styles.box} ${className}`}>
      <div className={styles.top}>
        <span className={styles.title}>Harmonic Palette Generator</span>
        <code className={styles.val}>{base}</code>
      </div>
      <div className={styles.swatches}>
        {palette.map((hex, i) => (
          <div key={i} className={styles.swatch} style={{ background: hex }} title={hex} />
        ))}
      </div>
    </div>
  );
}
