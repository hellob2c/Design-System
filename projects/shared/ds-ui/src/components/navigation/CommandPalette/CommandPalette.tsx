'use client';

import React, { useState, useEffect, type ReactNode } from 'react';
import { cn } from '../../../utils/cn';
import styles from './CommandPalette.module.css';

export interface CommandItem {
  id: string;
  label: string;
  shortcut?: string;
  icon?: ReactNode;
  onSelect: () => void;
}

export interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  commands: CommandItem[];
  placeholder?: string;
  className?: string;
}

export function CommandPalette({
  isOpen,
  onClose,
  commands,
  placeholder = 'Type a command or search...',
  className,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filtered = commands.filter((c) =>
    c.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className={styles.backdrop} onClick={onClose} role="dialog" aria-modal="true">
      <div className={cn(styles.palette, className)} onClick={(e) => e.stopPropagation()}>
        <div className={styles.inputWrapper}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            className={styles.input}
          />
        </div>
        <ul className={styles.list}>
          {filtered.length === 0 ? (
            <li style={{ padding: '1rem', textAlign: 'center', color: '#9ca3af', fontSize: '0.85rem' }}>
              No commands found.
            </li>
          ) : (
            filtered.map((cmd) => (
              <li
                key={cmd.id}
                className={styles.item}
                onClick={() => {
                  cmd.onSelect();
                  onClose();
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  {cmd.icon}
                  <span>{cmd.label}</span>
                </div>
                {cmd.shortcut && <span className={styles.shortcut}>{cmd.shortcut}</span>}
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}
