'use client';

import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './SortableList.module.css';

export interface SortableItem {
  id: string;
  label: string;
}

export interface SortableListProps {
  items: SortableItem[];
  onChange: (items: SortableItem[]) => void;
  className?: string;
}

export function SortableList({ items = [], onChange, className }: SortableListProps) {
  const moveItem = (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= items.length) return;
    const newItems = [...items];
    const [moved] = newItems.splice(index, 1);
    newItems.splice(targetIndex, 0, moved);
    onChange(newItems);
  };

  return (
    <div className={cn(styles.container, className)}>
      {items.map((item, index) => (
        <div key={item.id} className={styles.item}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <span className={styles.dragHandle}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="9" cy="12" r="1" />
                <circle cx="9" cy="5" r="1" />
                <circle cx="9" cy="19" r="1" />
                <circle cx="15" cy="12" r="1" />
                <circle cx="15" cy="5" r="1" />
                <circle cx="15" cy="19" r="1" />
              </svg>
            </span>
            <span>{item.label}</span>
          </div>

          <div className={styles.buttons}>
            <button
              type="button"
              className={styles.arrowBtn}
              disabled={index === 0}
              onClick={() => moveItem(index, 'up')}
              aria-label="Move up"
            >
              ▲
            </button>
            <button
              type="button"
              className={styles.arrowBtn}
              disabled={index === items.length - 1}
              onClick={() => moveItem(index, 'down')}
              aria-label="Move down"
            >
              ▼
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
