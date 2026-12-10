import React, { Children, isValidElement, type ReactNode } from 'react';
import { cn } from '../../../utils/cn';
import styles from './AvatarGroup.module.css';

export interface AvatarGroupProps {
  max?: number;
  children: ReactNode;
  className?: string;
}

export function AvatarGroup({ max = 4, children, className }: AvatarGroupProps) {
  const childrenArray = Children.toArray(children).filter(isValidElement);
  const visible = childrenArray.slice(0, max);
  const excess = childrenArray.length - max;

  return (
    <div className={cn(styles.group, className)}>
      {visible.map((child, idx) => (
        <div key={idx} className={styles.item}>
          {child}
        </div>
      ))}
      {excess > 0 && (
        <div className={styles.excess}>
          +{excess}
        </div>
      )}
    </div>
  );
}

