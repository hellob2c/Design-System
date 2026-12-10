'use client';

import React, { useState, type ReactNode } from 'react';
import { cn } from '../../../utils/cn';
import styles from './Accordion.module.css';

export interface AccordionItemData {
  id: string;
  title: ReactNode;
  content: ReactNode;
}

export interface AccordionProps {
  items: AccordionItemData[];
  allowMultiple?: boolean;
  defaultExpanded?: string[];
  className?: string;
}

export function Accordion({
  items = [],
  allowMultiple = false,
  defaultExpanded = [],
  className,
}: AccordionProps) {
  const [expanded, setExpanded] = useState<string[]>(defaultExpanded);

  const toggleItem = (id: string) => {
    setExpanded((prev) => {
      const isAlreadyExpanded = prev.includes(id);
      if (allowMultiple) {
        return isAlreadyExpanded ? prev.filter((i) => i !== id) : [...prev, id];
      }
      return isAlreadyExpanded ? [] : [id];
    });
  };

  return (
    <div className={cn(styles.accordion, className)}>
      {items.map((item) => {
        const isOpen = expanded.includes(item.id);
        return (
          <div key={item.id} className={styles.item}>
            <button
              type="button"
              className={styles.header}
              onClick={() => toggleItem(item.id)}
              aria-expanded={isOpen}
            >
              <span>{item.title}</span>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={cn(styles.chevron, isOpen && styles.chevronOpen)}
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
            {isOpen && <div className={styles.content}>{item.content}</div>}
          </div>
        );
      })}
    </div>
  );
}

