'use client';
import React from 'react';
import styles from './KanbanBoard.module.css';

export interface KanbanTask {
  id: string;
  title: string;
  tag: string;
  assignee: string;
}

export interface KanbanColumnData {
  title: string;
  items: KanbanTask[];
}

export interface KanbanBoardProps {
  columns?: KanbanColumnData[];
}

export const KanbanBoard: React.FC<KanbanBoardProps> = ({
  columns = [
    {
      title: 'In Furnace (3)',
      items: [
        { id: '1', title: 'Heat #4092 High Alloy', tag: 'Furnace A', assignee: 'JS' },
        { id: '2', title: 'Grade IS 2062 Slab', tag: 'Furnace B', assignee: 'VK' }
      ]
    },
    {
      title: 'Cooling Bay (2)',
      items: [
        { id: '3', title: 'Hot Rolled Coil #881', tag: 'Bay 4', assignee: 'PT' }
      ]
    },
    {
      title: 'Ready Dispatch (4)',
      items: [
        { id: '4', title: 'TMT 550D 40MT Truck #14', tag: 'Gate 2', assignee: 'MD' }
      ]
    }
  ]
}) => {
  return (
    <div className={styles.board}>
      {columns.map((col, idx) => (
        <div key={idx} className={styles.col}>
          <div className={styles.colHeader}>
            <span className={styles.colTitle}>{col.title}</span>
            <span className={styles.countBadge}>{col.items.length}</span>
          </div>
          <div className={styles.itemList}>
            {col.items.map(it => (
              <div key={it.id} className={styles.card}>
                <span className={styles.cardTitle}>{it.title}</span>
                <div className={styles.cardFooter}>
                  <span className={styles.tag}>{it.tag}</span>
                  <span className={styles.avatar}>{it.assignee}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};
