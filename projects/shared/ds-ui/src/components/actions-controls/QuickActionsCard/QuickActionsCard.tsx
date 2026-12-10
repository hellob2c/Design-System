'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronRight, LucideIcon } from 'lucide-react';
import { cn } from '../../../utils/cn';
import styles from './QuickActionsCard.module.css';

export interface QuickActionItem {
  id: string | number;
  label: string;
  icon?: LucideIcon | React.ReactNode;
  href?: string;
  onClick?: () => void;
  active?: boolean;
  disabled?: boolean;
  badge?: string | number;
  badgeVariant?: 'default' | 'success' | 'warning' | 'danger';
  variant?: 'default' | 'active' | 'subtle';
  target?: string;
  ariaLabel?: string;
}

export interface QuickActionsCardProps {
  title?: string;
  items: QuickActionItem[];
  activeId?: string | number;
  onItemClick?: (item: QuickActionItem) => void;
  className?: string;
  cardClassName?: string;
  itemClassName?: string;
  showChevron?: boolean;
  headerAction?: React.ReactNode;
}

export function QuickActionsCard({
  title = 'Quick Actions',
  items,
  activeId,
  onItemClick,
  className,
  cardClassName,
  itemClassName,
  showChevron = true,
  headerAction,
}: QuickActionsCardProps) {
  const renderItemContent = (item: QuickActionItem, isActive: boolean) => {
    // Render icon if provided (either as a Lucide component or ReactNode)
    const renderIcon = () => {
      if (!item.icon) return null;
      if (React.isValidElement(item.icon)) {
        return item.icon;
      }
      const IconComponent = item.icon as LucideIcon;
      return <IconComponent className={styles.itemIcon} size={20} strokeWidth={2} />;
    };

    return (
      <>
        <div className={styles.itemLeft}>
          {renderIcon()}
          <span className={styles.itemLabel}>{item.label}</span>
          {item.badge !== undefined && (
            <span
              className={cn(
                styles.badge,
                item.badgeVariant ? styles[`badge_${item.badgeVariant}`] : styles.badge_default
              )}
            >
              {item.badge}
            </span>
          )}
        </div>
        {showChevron && (
          <ChevronRight
            className={cn(styles.itemChevron, isActive && styles.itemChevronActive)}
            size={18}
            strokeWidth={2}
          />
        )}
      </>
    );
  };

  return (
    <div className={cn(styles.cardContainer, cardClassName, className)}>
      {title && (
        <div className={styles.header}>
          <h3 className={styles.title}>{title}</h3>
          {headerAction && <div className={styles.headerAction}>{headerAction}</div>}
        </div>
      )}

      <div className={styles.itemsList}>
        {items.map((item) => {
          const isActive = activeId !== undefined ? activeId === item.id : !!item.active;
          const isLink = !!item.href && !item.disabled;

          const buttonClass = cn(
            styles.actionItem,
            isActive && styles.actionItemActive,
            item.disabled && styles.actionItemDisabled,
            itemClassName
          );

          const handleClick = () => {
            if (item.disabled) return;
            item.onClick?.();
            onItemClick?.(item);
          };

          if (isLink) {
            return (
              <Link
                key={item.id}
                href={item.href!}
                target={item.target}
                className={buttonClass}
                onClick={handleClick}
                aria-label={item.ariaLabel || item.label}
                aria-current={isActive ? 'page' : undefined}
              >
                {renderItemContent(item, isActive)}
              </Link>
            );
          }

          return (
            <button
              key={item.id}
              type="button"
              className={buttonClass}
              onClick={handleClick}
              disabled={item.disabled}
              aria-label={item.ariaLabel || item.label}
              aria-pressed={isActive}
            >
              {renderItemContent(item, isActive)}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default QuickActionsCard;
