'use client';

import React, { useState } from 'react';
import styles from './SvgIconSymbolPicker.module.css';

export function SvgIconSymbolPicker() {
  const [selected, setSelected] = useState('⚡');
  const icons = ['⚡', '🛡️', '⚙️', '🔍', '🔥', '📦', '🚀', '💡', '🔔', '✨'];

  return (
    <div className={styles.box}>
      <div className={styles.top}>
        <span className={styles.label}>Symbol Glyph Selector</span>
        <span className={styles.chosen}>Active: {selected}</span>
      </div>
      <div className={styles.grid}>
        {icons.map((ic) => (
          <button
            key={ic}
            className={selected === ic ? styles.activeBtn : styles.btn}
            onClick={() => setSelected(ic)}
          >
            {ic}
          </button>
        ))}
      </div>
    </div>
  );
}
