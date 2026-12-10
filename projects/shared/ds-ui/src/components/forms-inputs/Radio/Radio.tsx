import React, { type InputHTMLAttributes, forwardRef } from 'react';
import { cn } from '../../../utils/cn';
import styles from './Radio.module.css';

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
}

export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio(
  { label, checked, disabled, className, onChange, id, name, value, ...props },
  ref
) {
  const radioId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  return (
    <label
      htmlFor={radioId}
      className={cn(styles.wrapper, disabled && styles.disabled, className)}
    >
      <input
        id={radioId}
        ref={ref}
        type="radio"
        name={name}
        value={value}
        checked={checked}
        disabled={disabled}
        onChange={onChange}
        className={styles.hiddenInput}
        {...props}
      />
      <div className={cn(styles.radio, checked && styles.radioChecked)}>
        {checked && <span className={styles.dot} />}
      </div>
      {label && <span>{label}</span>}
    </label>
  );
});

