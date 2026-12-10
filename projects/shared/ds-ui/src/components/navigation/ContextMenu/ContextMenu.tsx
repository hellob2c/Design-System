'use client';
import React, { useState } from 'react';
import styles from './ContextMenu.module.css';

export interface ContextMenuItem {
  id: string;
  label: string;
  icon?: string;
  danger?: boolean;
}

export interface ContextMenuProps {
  items?: ContextMenuItem[];
  children?: React.ReactNode;
}

export const ContextMenu: React.FC<ContextMenuProps> = ({
  items = [
    { id: '1', label: 'View Specifications', icon: '📄' },
    { id: '2', label: 'Download Test Certificate', icon: '📥' },
    { id: '3', label: 'Re-assign Coil Batch', icon: '🔄' },
    { id: '4', label: 'Archive Record', icon: '🗑️', danger: true }
  ],
  children
}) => {
  const [visible, setVisible] = useState(false);
  const [pos, setPos] = useState({ x: 20, y: 30 });

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    const rect = e.currentTarget.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    setVisible(true);
  };

  return (
    <div className={styles.wrapper} onContextMenu={handleContextMenu} onClick={() => setVisible(false)}>
      <div className={styles.targetArea}>
        {children || <span>Right-click inside this card to open context actions</span>}
      </div>

      {visible && (
        <div className={styles.menu} style={{ left: pos.x, top: pos.y }}>
          {items.map(it => (
            <div key={it.id} className={[styles.item, it.danger && styles.danger].filter(Boolean).join(' ')}>
              {it.icon && <span className={styles.icon}>{it.icon}</span>}
              <span>{it.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
