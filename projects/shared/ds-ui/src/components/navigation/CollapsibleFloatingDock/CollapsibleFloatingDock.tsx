import React from 'react';
import styles from './CollapsibleFloatingDock.module.css';

export function CollapsibleFloatingDock() {
  const items = ['🏠', '📁', '⚙️', '📊', '🔔', '🚀'];

  return (
    <div className={styles.dock}>
      {items.map((icon, i) => (
        <button key={i} className={styles.dockItem}>{icon}</button>
      ))}
    </div>
  );
}
