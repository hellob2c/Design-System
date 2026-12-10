'use client';

import React, { useState } from 'react';
import styles from './StaggeredDrawerMenu.module.css';

export interface StaggeredDrawerMenuProps {
  className?: string;
}

export function StaggeredDrawerMenu({ className = '' }: StaggeredDrawerMenuProps) {
  const [open, setOpen] = useState(true);
  const items = ['Dashboard', 'Security Center', 'Edge Routing', 'Audit Logs'];

  return (
    <div className={`${styles.box} ${className}`}>
      <button type="button" className={styles.toggle} onClick={() => setOpen(!open)}>
        ☰ {open ? 'Collapse Menu' : 'Expand Menu'}
      </button>
      {open && (
        <div className={styles.list}>
          {items.map((it, i) => (
            <div
              key={it}
              className={styles.item}
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              • {it}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
