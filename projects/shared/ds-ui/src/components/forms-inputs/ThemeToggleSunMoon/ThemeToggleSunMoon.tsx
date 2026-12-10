'use client';

import React, { useState } from 'react';
import styles from './ThemeToggleSunMoon.module.css';

export interface ThemeToggleSunMoonProps {
  className?: string;
}

export function ThemeToggleSunMoon({ className = '' }: ThemeToggleSunMoonProps) {
  const [dark, setDark] = useState(true);

  return (
    <button
      type="button"
      className={`${styles.btn} ${className}`}
      onClick={() => setDark(!dark)}
    >
      <span className={`${styles.icon} ${dark ? styles.moon : styles.sun}`}>
        {dark ? '🌙' : '☀️'}
      </span>
      <span className={styles.label}>{dark ? 'Dark Mode' : 'Light Mode'}</span>
    </button>
  );
}
