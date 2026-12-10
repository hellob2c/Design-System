'use client';

import React, { useState, useRef, useEffect, type ReactNode } from 'react';
import { cn } from '../../../utils/cn';
import styles from './Dropdown.module.css';

export interface DropdownItem {
  id?: string;
  label: ReactNode;
  icon?: ReactNode;
  isDanger?: boolean;
  onClick?: () => void;
}

export interface DropdownProps {
  trigger: ReactNode;
  items: (DropdownItem | string)[];
  align?: 'left' | 'right';
  className?: string;
}

export function Dropdown({ trigger, items = [], align = 'left', className }: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div className={cn(styles.container, className)} ref={containerRef}>
      <div
        className={styles.trigger}
        onClick={() => setIsOpen((prev) => !prev)}
        role="button"
        tabIndex={0}
      >
        {trigger}
      </div>

      {isOpen && (
        <div
          className={cn(
            styles.menu,
            align === 'right' ? styles.alignRight : styles.alignLeft
          )}
        >
          {items.map((item, index) => {
            if (item === 'divider') {
              return <div key={`divider-${index}`} className={styles.divider} />;
            }
            if (typeof item === 'string') {
              return (
                <button
                  key={`str-${item}-${index}`}
                  type="button"
                  className={styles.item}
                  onClick={() => setIsOpen(false)}
                >
                  <span>{item}</span>
                </button>
              );
            }
            const itemId = item.id || `drop-item-${index}`;
            return (
              <button
                key={`item-${itemId}-${index}`}
                type="button"
                className={cn(styles.item, item.isDanger && styles.itemDanger)}
                onClick={() => {
                  item.onClick?.();
                  setIsOpen(false);
                }}
              >
                {item.icon && <span>{item.icon}</span>}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

