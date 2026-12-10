'use client';

import React, { useState, type ReactNode } from 'react';
import { cn } from '../../../utils/cn';
import styles from './Tooltip.module.css';

export type TooltipPosition = 'top' | 'bottom' | 'left' | 'right';

export interface TooltipProps {
  content: ReactNode;
  position?: TooltipPosition;
  children: ReactNode;
  className?: string;
}

const positionClasses: Record<TooltipPosition, string> = {
  top: styles.positionTop,
  bottom: styles.positionBottom,
  left: styles.positionLeft,
  right: styles.positionRight,
};

export function Tooltip({
  content,
  position = 'top',
  children,
  className,
}: TooltipProps) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div
      className={cn(styles.container, className)}
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
      onFocus={() => setIsVisible(true)}
      onBlur={() => setIsVisible(false)}
    >
      {children}
      {isVisible && (
        <div className={cn(styles.tooltip, positionClasses[position])} role="tooltip">
          {content}
        </div>
      )}
    </div>
  );
}

