'use client';
import React, { useState } from 'react';
import styles from './EmojiPicker.module.css';

export interface EmojiPickerProps {
  onPick?: (emoji: string) => void;
}

export const EmojiPicker: React.FC<EmojiPickerProps> = ({ onPick }) => {
  const [selected, setSelected] = useState('🔥');
  const emojis = ['🔥', '✅', '⚠️', '⚙️', '📊', '🚛', '📦', '🏗️'];

  return (
    <div className={styles.wrapper}>
      <span className={styles.label}>Reaction: {selected}</span>
      <div className={styles.grid}>
        {emojis.map(e => (
          <button
            key={e}
            type="button"
            className={[styles.btn, selected === e ? styles.active : ''].join(' ')}
            onClick={() => {
              setSelected(e);
              onPick?.(e);
            }}
          >
            {e}
          </button>
        ))}
      </div>
    </div>
  );
};
