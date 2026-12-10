import React from 'react';
import styles from './LiveCollaborationCursors.module.css';

export function LiveCollaborationCursors() {
  const users = [
    { name: 'Sarah L.', color: '#ec4899', x: 20, y: 10 },
    { name: 'Marcus Chen', color: '#3b82f6', x: 55, y: 35 }
  ];

  return (
    <div className={styles.canvas}>
      <span className={styles.hint}>Shared Canvas Workspace</span>
      {users.map((u) => (
        <div key={u.name} className={styles.cursor} style={{ left: `${u.x}%`, top: `${u.y}%` }}>
          <span className={styles.pointer} style={{ color: u.color }}>▲</span>
          <span className={styles.tag} style={{ background: u.color }}>{u.name}</span>
        </div>
      ))}
    </div>
  );
}
