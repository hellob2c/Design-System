'use client';
import React, { useState } from 'react';
import styles from './RichTextToolbar.module.css';

export interface RichTextToolbarProps {
  onFormat?: (cmd: string) => void;
}

export const RichTextToolbar: React.FC<RichTextToolbarProps> = ({ onFormat }) => {
  const [active, setActive] = useState<string[]>(['B']);

  const toggle = (cmd: string) => {
    setActive(prev => prev.includes(cmd) ? prev.filter(c => c !== cmd) : [...prev, cmd]);
    onFormat?.(cmd);
  };

  return (
    <div className={styles.toolbar}>
      {['B', 'I', 'U', 'H1', 'List', 'Code'].map(tool => (
        <button
          key={tool}
          type="button"
          className={[styles.btn, active.includes(tool) ? styles.active : ''].join(' ')}
          onClick={() => toggle(tool)}
        >
          {tool}
        </button>
      ))}
    </div>
  );
};
