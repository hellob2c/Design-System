import React, { type ReactNode } from 'react';
import { cn } from '../../../utils/cn';
import styles from './SelectableCard.module.css';

export interface SelectableCardProps {
  label: ReactNode;
  subtitle?: string;
  selected?: boolean;
  onSelect?: () => void;
  className?: string;
}

export function SelectableCard({
  label,
  subtitle,
  selected = false,
  onSelect,
  className,
}: SelectableCardProps) {
  return (
    <div
      className={cn(styles.box, selected && styles.boxSelected, className)}
      onClick={onSelect}
      role="checkbox"
      aria-checked={selected}
    >
      <div className={cn(styles.checkbox, selected && styles.checkboxSelected)}>
        {selected && (
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        )}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
        <span className={styles.label}>{label}</span>
        {subtitle && <span style={{ fontSize: '0.75rem', color: '#6b7280' }}>{subtitle}</span>}
      </div>
    </div>
  );
}
