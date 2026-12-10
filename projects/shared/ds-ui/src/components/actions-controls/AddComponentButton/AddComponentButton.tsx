'use client';

import React from 'react';
import { Plus } from 'lucide-react';
import { cn } from '../../../utils/cn';
import styles from './AddComponentButton.module.css';

export interface AddComponentButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  className?: string;
}

/**
 * AddComponentButton
 * Reusable dashed-border trigger button with icon wrapper and smooth brand hover effects.
 * Perfect for canvas slots, widget insertion, and layout designer placeholders.
 */
export function AddComponentButton({
  label = '',
  size = 'sm',
  icon,
  className,
  onClick,
  ...rest
}: AddComponentButtonProps) {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (onClick) {
      onClick(e);
      return;
    }

    // Auto-dispatch global event if no custom onClick was provided
    if (typeof window !== 'undefined') {
      // Find slot index in parent container
      const targetBtn = e.currentTarget;
      const allButtons = Array.from(document.querySelectorAll('button[data-add-slot="true"]'));
      let slotIndex = allButtons.indexOf(targetBtn);
      if (slotIndex === -1) {
        const allAddButtons = Array.from(document.querySelectorAll(`.${styles.addButton}`));
        slotIndex = allAddButtons.indexOf(targetBtn);
      }

      window.dispatchEvent(
        new CustomEvent('antigravity_open_gallery', {
          detail: { slotIndex: slotIndex >= 0 ? slotIndex : null },
        })
      );
    }
  };

  return (
    <button
      type="button"
      data-add-slot="true"
      onClick={handleClick}
      className={cn(styles.addButton, styles[size], className)}
      aria-label={label}
      {...rest}
    >
      <span className={styles.iconWrapper}>
        {icon || <Plus className="h-6 w-6 stroke-[2.5]" />}
      </span>
      {label && <span className={styles.label}>{label}</span>}
    </button>
  );
}

export default AddComponentButton;
