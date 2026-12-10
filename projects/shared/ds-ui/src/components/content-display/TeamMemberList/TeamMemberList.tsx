import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './TeamMemberList.module.css';

export interface TeamMember {
  name: string;
  duty: string;
  status: 'active' | 'break';
}

export interface TeamMemberListProps {
  members: TeamMember[];
  className?: string;
}

export function TeamMemberList({ members = [], className }: TeamMemberListProps) {
  return (
    <div className={cn(styles.list, className)}>
      {members.map((m, i) => (
        <div key={i} className={styles.row}>
          <span className={cn(styles.dot, m.status === 'active' ? styles.active : styles.break)} />
          <span className={styles.name}>{m.name}</span>
          <span className={styles.duty}>{m.duty}</span>
        </div>
      ))}
    </div>
  );
}
