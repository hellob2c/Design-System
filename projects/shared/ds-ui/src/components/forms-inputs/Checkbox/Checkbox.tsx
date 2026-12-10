import React, { type InputHTMLAttributes, forwardRef } from 'react';
import { cn } from '../../../utils/cn';
import styles from './Checkbox.module.css';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { label, checked, disabled, className, onChange, id, ...props },
  ref
) {
  const checkboxId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  return (
    <label
      htmlFor={checkboxId}
      className={cn(styles.wrapper, disabled && styles.disabled, className)}
    >
      <input
        id={checkboxId}
        ref={ref}
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={onChange}
        className={styles.hiddenInput}
        {...props}
      />
      <div className={cn(styles.checkbox, checked && styles.checkboxChecked)}>
        {checked && (
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        )}
      </div>
      {label && <span>{label}</span>}
    </label>
  );
});

