'use client';

import React, { useState, type ReactNode } from 'react';
import { cn } from '../../../utils/cn';
import styles from './Tabs.module.css';

export interface TabItem {
  id: string;
  label: ReactNode;
  content: ReactNode;
}

export interface TabsProps {
  items: TabItem[];
  defaultTab?: string;
  onChange?: (tabId: string) => void;
  className?: string;
}

export function Tabs({ items = [], defaultTab, onChange, className }: TabsProps) {
  const [activeId, setActiveId] = useState(defaultTab || (items?.[0]?.id ?? ''));

  const handleSelect = (id: string) => {
    setActiveId(id);
    onChange?.(id);
  };

  const currentTab = items.find((item) => item.id === activeId);

  return (
    <div className={cn(styles.wrapper, className)}>
      <ul className={styles.tabList} role="tablist">
        {items.map((tab) => {
          const isActive = tab.id === activeId;
          return (
            <li key={tab.id} role="presentation">
              <button
                type="button"
                role="tab"
                aria-selected={isActive}
                className={cn(styles.tab, isActive && styles.tabActive)}
                onClick={() => handleSelect(tab.id)}
              >
                {tab.label}
              </button>
            </li>
          );
        })}
      </ul>
      <div className={styles.tabPanel} role="tabpanel">
        {currentTab?.content}
      </div>
    </div>
  );
}

