'use client';

import React, { useState } from 'react';
import styles from './UnderlineGlowNav.module.css';

export interface UnderlineGlowNavProps {
  className?: string;
}

export function UnderlineGlowNav({ className = '' }: UnderlineGlowNavProps) {
  const [active, setActive] = useState('Docs');
  const items = ['Docs', 'Components', 'Templates', 'Changelog'];

  return (
    <div className={`${styles.nav} ${className}`}>
      {items.map((it) => (
        <button
          key={it}
          type="button"
          className={`${styles.link} ${active === it ? styles.linkActive : ''}`}
          onClick={() => setActive(it)}
        >
          {it}
          {active === it && <span className={styles.glowLine} />}
        </button>
      ))}
    </div>
  );
}
