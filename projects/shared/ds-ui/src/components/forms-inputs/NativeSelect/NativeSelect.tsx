import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './NativeSelect.module.css';

export interface NativeSelectOption {
  value: string;
  label: string;
}

export interface NativeSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: NativeSelectOption[];
}

export function NativeSelect({ label, options = [], className, ...props }: NativeSelectProps) {
  return (
    <div className={cn(styles.wrapper, className)}>
      {label && <label className={styles.label}>{label}</label>}
      <div className={styles.selectWrap}>
        <select className={styles.select} {...props}>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <span className={styles.arrow}>▼</span>
      </div>
    </div>
  );
}
