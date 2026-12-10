import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './DateInputFormatted.module.css';

export interface DateInputFormattedProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export function DateInputFormatted({ label, className, ...props }: DateInputFormattedProps) {
  return (
    <div className={cn(styles.wrapper, className)}>
      {label && <label className={styles.label}>{label}</label>}
      <div className={styles.inputWrap}>
        <input type="date" className={styles.input} {...props} />
      </div>
    </div>
  );
}
