'use client';
import React, { useState, useRef } from 'react';
import styles from './PinInput.module.css';

export interface PinInputProps {
  length?: number;
  onComplete?: (pin: string) => void;
  label?: string;
  isSecret?: boolean;
}

export const PinInput: React.FC<PinInputProps> = ({
  length = 4,
  onComplete,
  label = 'Enter Security PIN',
  isSecret = true
}) => {
  const [digits, setDigits] = useState<string[]>(Array(length).fill(''));
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (index: number, val: string) => {
    if (!/^\d*$/.test(val)) return;
    const lastChar = val.slice(-1);
    const nextDigits = [...digits];
    nextDigits[index] = lastChar;
    setDigits(nextDigits);

    if (lastChar && index < length - 1) {
      inputsRef.current[index + 1]?.focus();
    }

    const full = nextDigits.join('');
    if (full.length === length && !nextDigits.includes('')) {
      onComplete?.(full);
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  return (
    <div className={styles.container}>
      {label && <span className={styles.label}>{label}</span>}
      <div className={styles.pinsRow}>
        {digits.map((digit, i) => (
          <input
            key={i}
            ref={(el) => { inputsRef.current[i] = el; }}
            type={isSecret ? 'password' : 'text'}
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            className={styles.pinBox}
          />
        ))}
      </div>
    </div>
  );
};
