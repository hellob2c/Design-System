'use client';

import React from 'react';
import styles from './InteractiveHotkeyCheatSheet.module.css';

export interface InteractiveHotkeyCheatSheetProps {
  className?: string;
}

export function InteractiveHotkeyCheatSheet({ className = '' }: InteractiveHotkeyCheatSheetProps) {
  const hotkeys = [
    { label: 'Command Menu', keys: ['⌘', 'K'] },
    { label: 'Quick Switcher', keys: ['⌘', 'P'] },
    { label: 'Run Tests', keys: ['⌥', 'T'] }
  ];

  return (
    <div className={`${styles.box} ${className}`}>
      <div className={styles.title}>System Hotkeys</div>
      <div className={styles.list}>
        {hotkeys.map((h) => (
          <div key={h.label} className={styles.row}>
            <span className={styles.lbl}>{h.label}</span>
            <div className={styles.keys}>
              {h.keys.map((k) => (
                <kbd key={k} className={styles.kbd}>{k}</kbd>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
