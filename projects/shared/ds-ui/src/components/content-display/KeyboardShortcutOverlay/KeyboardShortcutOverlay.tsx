import React from 'react';
import styles from './KeyboardShortcutOverlay.module.css';

export interface KeyboardShortcutOverlayProps {
  shortcuts?: { action: string; keys: string[] }[];
}

export function KeyboardShortcutOverlay({
  shortcuts = [
    { action: 'Global Search', keys: ['⌘', 'K'] },
    { action: 'Deploy to Staging', keys: ['⇧', '⌘', 'D'] },
    { action: 'Toggle Command Console', keys: ['⌘', '`'] }
  ]
}: KeyboardShortcutOverlayProps) {
  return (
    <div className={styles.box}>
      <div className={styles.title}>Shortcuts Cheat Sheet</div>
      <div className={styles.list}>
        {shortcuts.map((s) => (
          <div key={s.action} className={styles.row}>
            <span className={styles.action}>{s.action}</span>
            <div className={styles.keys}>
              {s.keys.map((k, i) => (
                <kbd key={i} className={styles.kbd}>{k}</kbd>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
