import React, { type InputHTMLAttributes, forwardRef } from 'react';
import { cn } from '../../../utils/cn';
import styles from './Switch.module.css';

export interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
}

export const Switch = forwardRef<HTMLInputElement, SwitchProps>(function Switch(
  { label, checked, disabled, className, onChange, id, ...props },
  ref
) {
  const switchId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  return (
    <label
      htmlFor={switchId}
      className={cn(styles.wrapper, disabled && styles.disabled, className)}
    >
      <input
        id={switchId}
        ref={ref}
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={onChange}
        className={styles.hiddenInput}
        {...props}
      />
      <div className={cn(styles.switch, checked && styles.switchChecked)}>
        <span className={styles.thumb} />
      </div>
      {label && <span>{label}</span>}
    </label>
  );
});

