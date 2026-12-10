'use client';
import React, { useState } from 'react';
import styles from './MaskedInput.module.css';

export interface MaskedInputProps {
  mask?: string; // e.g. "OD-99-A-9999" or "9999-9999-9999"
  placeholder?: string;
  label?: string;
  value?: string;
  onChange?: (val: string) => void;
}

export const MaskedInput: React.FC<MaskedInputProps> = ({
  mask = 'OD-99-A-9999',
  placeholder = 'OD-19-K-8821',
  label = 'Vehicle Registration No.',
  value: initialValue = '',
  onChange
}) => {
  const [val, setVal] = useState(initialValue);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.toUpperCase();
    setVal(raw);
    onChange?.(raw);
  };

  return (
    <div className={styles.group}>
      {label && <label className={styles.label}>{label}</label>}
      <div className={styles.inputRow}>
        <input
          type="text"
          className={styles.input}
          value={val}
          onChange={handleChange}
          placeholder={placeholder}
          maxLength={mask.length}
        />
        <span className={styles.maskHint}>Format: {mask}</span>
      </div>
    </div>
  );
};
