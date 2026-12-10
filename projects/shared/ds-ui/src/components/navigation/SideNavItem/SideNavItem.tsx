import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './SideNavItem.module.css';

export interface SideNavItemProps {
  icon?: React.ReactNode;
  label: string;
  badge?: string;
  active?: boolean;
  onClick?: () => void;
  className?: string;
}

export function SideNavItem({ icon, label, badge, active = false, onClick, className }: SideNavItemProps) {
  return (
    <button
      type="button"
      className={cn(styles.item, active && styles.active, className)}
      onClick={onClick}
    >
      {icon && <span className={styles.icon}>{icon}</span>}
      <span className={styles.label}>{label}</span>
      {badge && <span className={styles.badge}>{badge}</span>}
    </button>
  );
}
