'use client';

import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './FilterTags.module.css';

export interface FilterTagsProps {
  title?: string;
  options: (string | { id?: string; label?: string; value?: string })[];
  selected: string[];
  onChange: (selected: string[]) => void;
  className?: string;
}

export function FilterTags({
  title,
  options = [],
  selected = [],
  onChange,
  className,
}: FilterTagsProps) {
  const toggle = (opt: string) => {
    if (selected.includes(opt)) {
      onChange?.(selected.filter((item) => item !== opt));
    } else {
      onChange?.([...selected, opt]);
    }
  };

  return (
    <div className={cn(styles.card, className)}>
      {title && <h4 className={styles.title}>{title}</h4>}
      <div className={styles.tags}>
        {options.map((opt, idx) => {
          const val = typeof opt === 'string' ? opt : (opt?.value || opt?.id || opt?.label || String(idx));
          const label = typeof opt === 'string' ? opt : (opt?.label || opt?.value || val);
          const isSelected = selected.includes(val);
          return (
            <div
              key={val}
              className={cn(styles.tag, isSelected && styles.tagSelected)}
              onClick={() => toggle(val)}
            >
              {isSelected && (
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              )}
              <span>{label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

