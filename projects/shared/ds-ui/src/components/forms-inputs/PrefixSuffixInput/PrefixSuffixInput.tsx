import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './PrefixSuffixInput.module.css';

export interface PrefixSuffixInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  prefixText?: string;
  suffixText?: string;
  label?: string;
}

export function PrefixSuffixInput({ prefixText, suffixText, label, className, ...props }: PrefixSuffixInputProps) {
  return (
    <div className={cn(styles.wrapper, className)}>
      {label && <label className={styles.label}>{label}</label>}
      <div className={styles.group}>
        {prefixText && <span className={styles.addon}>{prefixText}</span>}
        <input className={styles.input} {...props} />
        {suffixText && <span className={styles.addon}>{suffixText}</span>}
      </div>
    </div>
  );
}
