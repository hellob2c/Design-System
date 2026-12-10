'use client';
import React, { useState } from 'react';
import { cn } from '../../../utils/cn';
import styles from './PasswordInputWithToggle.module.css';

export interface PasswordInputWithToggleProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export function PasswordInputWithToggle({ label, className, ...props }: PasswordInputWithToggleProps) {
  const [visible, setVisible] = useState(false);
  return (
    <div className={cn(styles.wrapper, className)}>
      {label && <label className={styles.label}>{label}</label>}
      <div className={styles.inputWrap}>
        <input
          type={visible ? 'text' : 'password'}
          className={styles.input}
          {...props}
        />
        <button
          type="button"
          className={styles.btn}
          onClick={() => setVisible(!visible)}
          aria-label={visible ? 'Hide password' : 'Show password'}
        >
          {visible ? 'Hide' : 'Show'}
        </button>
      </div>
    </div>
  );
}
