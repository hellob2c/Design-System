import React, { type InputHTMLAttributes, forwardRef } from 'react';
import { cn } from '../../../utils/cn';
import styles from './Slider.module.css';

export interface SliderProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  showValue?: boolean;
  valueSuffix?: string;
}

export const Slider = forwardRef<HTMLInputElement, SliderProps>(function Slider(
  { label, showValue = true, valueSuffix = '', value, defaultValue, className, ...props },
  ref
) {
  const displayVal = value !== undefined ? value : defaultValue;

  return (
    <div className={cn(styles.wrapper, className)}>
      {(label || showValue) && (
        <div className={styles.labelRow}>
          {label && <span className={styles.label}>{label}</span>}
          {showValue && (
            <span className={styles.value}>
              {displayVal}
              {valueSuffix}
            </span>
          )}
        </div>
      )}
      <input
        ref={ref}
        type="range"
        value={value}
        defaultValue={defaultValue}
        className={styles.slider}
        {...props}
      />
    </div>
  );
});

