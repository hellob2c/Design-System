import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './SimpleCalendarWidget.module.css';

export interface SimpleCalendarWidgetProps {
  month?: string;
  year?: number;
  highlightDay?: number;
  className?: string;
}

export function SimpleCalendarWidget({
  month = 'November',
  year = 2026,
  highlightDay = 13,
  className,
}: SimpleCalendarWidgetProps) {
  const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  return (
    <div className={cn(styles.widget, className)}>
      <div className={styles.header}>
        <strong>{month} {year}</strong>
      </div>
      <div className={styles.grid}>
        {days.map((d, i) => (
          <span key={i} className={styles.dayHead}>{d}</span>
        ))}
        {Array.from({ length: 30 }).map((_, i) => {
          const dayNum = i + 1;
          const isSelected = dayNum === highlightDay;
          return (
            <span key={i} className={cn(styles.cell, isSelected && styles.selected)}>
              {dayNum}
            </span>
          );
        })}
      </div>
    </div>
  );
}
