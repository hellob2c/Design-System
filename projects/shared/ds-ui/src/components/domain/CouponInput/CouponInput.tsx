'use client';
import React, { useState } from 'react';
import { cn } from '../../../utils/cn';
import styles from './CouponInput.module.css';

export interface CouponInputProps {
  onApply?: (code: string) => void;
  className?: string;
}

export function CouponInput({ onApply, className }: CouponInputProps) {
  const [code, setCode] = useState('');
  return (
    <div className={cn(styles.wrapper, className)}>
      <input
        type="text"
        className={styles.input}
        placeholder="ENTER VOUCHER"
        value={code}
        onChange={(e) => setCode(e.target.value.toUpperCase())}
      />
      <button
        type="button"
        className={styles.btn}
        onClick={() => onApply?.(code)}
      >
        Apply
      </button>
    </div>
  );
}
