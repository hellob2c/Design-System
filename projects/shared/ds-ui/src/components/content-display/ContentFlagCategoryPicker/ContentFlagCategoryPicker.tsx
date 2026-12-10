'use client';

import React, { useState } from 'react';
import styles from './ContentFlagCategoryPicker.module.css';

export interface ContentFlagCategoryPickerProps {
  initialSelected?: string;
  onSelect?: (catId: string) => void;
  className?: string;
}

export function ContentFlagCategoryPicker({
  initialSelected = 'harassment',
  onSelect,
  className = '',
}: ContentFlagCategoryPickerProps) {
  const [selected, setSelected] = useState(initialSelected);

  const categories = [
    { id: 'harassment', icon: '🛑', label: 'Harassment & Bullying' },
    { id: 'hate', icon: '⚡', label: 'Hate & Intolerance' },
    { id: 'nsfw', icon: '🔞', label: 'NSFW / Adult Media' },
    { id: 'spam', icon: '📢', label: 'Spam & Commercial Scams' },
    { id: 'doxxing', icon: '🕵️', label: 'Privacy / Doxxing' },
    { id: 'copyright', icon: '⚖️', label: 'IP / Copyright Infringement' },
  ];

  const handleSelect = (id: string) => {
    setSelected(id);
    onSelect?.(id);
  };

  return (
    <div className={`${styles.container} ${className}`}>
      <span className={styles.title}>Select Violation Category</span>
      <div className={styles.grid}>
        {categories.map((c) => {
          const isActive = selected === c.id;
          return (
            <button
              key={c.id}
              type="button"
              className={`${styles.item} ${isActive ? styles.activeItem : ''}`}
              onClick={() => handleSelect(c.id)}
            >
              <span className={styles.icon}>{c.icon}</span>
              <span className={styles.label}>{c.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
