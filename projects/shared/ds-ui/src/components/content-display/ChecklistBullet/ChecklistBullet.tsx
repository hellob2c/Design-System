'use client';
import React, { useState } from 'react';
import { cn } from '../../../utils/cn';
import styles from './ChecklistBullet.module.css';

export interface ChecklistItem {
  id?: string;
  label: string;
  completed?: boolean;
}

export interface ChecklistBulletProps {
  items?: (string | ChecklistItem)[];
  className?: string;
}

export function ChecklistBullet({
  items: initialItems = [
    { id: '1', label: 'Slag skimming complete', completed: true },
    { id: '2', label: 'Spectrometry calibrated', completed: false }
  ],
  className
}: ChecklistBulletProps) {
  const [items, setItems] = useState<(string | ChecklistItem)[]>(initialItems);
  const toggle = (identifier: string | number) => {
    setItems((prev) =>
      prev.map((it, idx) => {
        const itemId = typeof it === 'string' ? String(idx) : (it.id ?? String(idx));
        if (itemId === String(identifier) || idx === identifier) {
          if (typeof it === 'string') {
            return { id: String(idx), label: it, completed: true };
          }
          return { ...it, completed: !it.completed };
        }
        return it;
      })
    );
  };
  return (
    <div className={cn(styles.list, className)}>
      {items.map((it, idx) => {
        const id = typeof it === 'string' ? String(idx) : (it.id ?? String(idx));
        const label = typeof it === 'string' ? it : it.label;
        const completed = typeof it === 'string' ? false : Boolean(it.completed);
        return (
          <label key={`clb-${id}-${idx}`} className={styles.item}>
            <input
              type="checkbox"
              checked={completed}
              onChange={() => toggle(id)}
              className={styles.box}
            />
            <span className={cn(styles.text, completed && styles.done)}>
              {label}
            </span>
          </label>
        );
      })}
    </div>
  );
}
