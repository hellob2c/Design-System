'use client';

import React from 'react';
import Link from 'next/link';
import {
  Briefcase,
  Hourglass,
  CheckCircle2,
  XCircle,
  Bookmark,
  TrendingUp,
  TrendingDown,
  Minus,
} from 'lucide-react';
import { cn } from '../../../utils/cn';
import type {
  ApplicationStatusCardProps,
  ApplicationStatusGridProps,
  ApplicationStatusVariant,
  TrendDirection,
} from './ApplicationStatusCard.types';
import styles from './ApplicationStatusCard.module.css';

/**
 * Default icon mapping based on standard application tracking variants
 */
function getDefaultIcon(variant: ApplicationStatusVariant): React.ReactNode {
  switch (variant) {
    case 'submitted':
      return <Briefcase strokeWidth={2} />;
    case 'review':
      return <Hourglass strokeWidth={2} />;
    case 'shortlisted':
      return <CheckCircle2 strokeWidth={2} />;
    case 'rejected':
      return <XCircle strokeWidth={2} />;
    case 'saved':
      return <Bookmark strokeWidth={2} />;
    case 'success':
      return <CheckCircle2 strokeWidth={2} />;
    case 'warning':
      return <Hourglass strokeWidth={2} />;
    case 'danger':
      return <XCircle strokeWidth={2} />;
    case 'info':
    case 'neutral':
    default:
      return <Briefcase strokeWidth={2} />;
  }
}

/**
 * Infer trend direction from string prefix (+ / -) if not explicitly set
 */
function inferDirection(val: string | number, explicit?: TrendDirection): TrendDirection {
  if (explicit) return explicit;
  const str = String(val).trim();
  if (str.startsWith('-')) return 'down';
  if (str.startsWith('+')) return 'up';
  return 'up';
}

export function ApplicationStatusCard({
  title = 'Applications Submitted',
  value = 4,
  variant = 'submitted',
  icon,
  iconBgColor,
  iconColor,
  trend,
  layout = 'default',
  trendText,
  trendDirection,
  caption,
  loading = false,
  disabled = false,
  onClick,
  href,
  interactive = Boolean(onClick || href),
  className,
  style,
}: ApplicationStatusCardProps) {
  // Skeleton Loading State
  if (loading) {
    return (
      <div className={cn(styles.card, styles.skeleton, className)} style={style}>
        <div className={styles.headerRow}>
          <div className={cn(styles.skeletonIcon, styles.skeletonPulse)} />
          <div className={cn(styles.skeletonTitle, styles.skeletonPulse)} />
        </div>
        <div className={cn(styles.skeletonValue, styles.skeletonPulse)} />
        <div className={cn(styles.skeletonTrend, styles.skeletonPulse)} />
      </div>
    );
  }

  // Metric layout shows no trend unless one is supplied. Other layouts keep the original default trend.
  const trendToUse =
    trend !== undefined ? trend : layout === 'metric' ? undefined : { value: '+25%', label: 'vs last 60 days' };

  // Parse trend configuration
  const parsedTrend = trendToUse || (trendText ? { value: trendText, direction: trendDirection } : null);

  const direction: TrendDirection = parsedTrend
    ? inferDirection(parsedTrend.value, parsedTrend.direction)
    : 'neutral';

  const variantClass = styles[`variant-${variant}`] || styles['variant-submitted'];

  const content = (
    <>
      {/* Top Header: Icon Container + Status Title */}
      <div className={styles.headerRow}>
        <div
          className={cn(styles.iconBox, variantClass)}
          style={{
            backgroundColor: iconBgColor,
            color: iconColor,
          }}
          aria-hidden="true"
        >
          {icon ?? getDefaultIcon(variant)}
        </div>
        <span className={styles.title} title={title}>
          {title}
        </span>
      </div>

      {/* Middle: Big Metric Number */}
      <div className={styles.valueContainer}>
        <span className={styles.value}>{value}</span>
      </div>

      {/* Bottom: Trend Indicator or Footer Caption */}
      {parsedTrend ? (
        <div className={styles.trendFooter}>
          <span
            className={cn(
              styles.trendIndicator,
              direction === 'up' && styles.trendUp,
              direction === 'down' && styles.trendDown,
              direction === 'neutral' && styles.trendNeutral
            )}
          >
            {parsedTrend.icon ?? (
              direction === 'up' ? (
                <TrendingUp className={styles.trendIcon} aria-hidden="true" />
              ) : direction === 'down' ? (
                <TrendingDown className={styles.trendIcon} aria-hidden="true" />
              ) : (
                <Minus className={styles.trendIcon} aria-hidden="true" />
              )
            )}
            <span>{parsedTrend.value}</span>
          </span>
          {parsedTrend.label && (
            <span className={styles.trendLabel} title={parsedTrend.label}>
              {parsedTrend.label}
            </span>
          )}
        </div>
      ) : caption ? (
        <div className={styles.caption}>{caption}</div>
      ) : null}
    </>
  );

  const cardClasses = cn(
    styles.card,
    layout === 'metric' && styles.metric,
    interactive && styles.interactive,
    disabled && styles.disabled,
    className
  );

  if (href && !disabled) {
    return (
      <Link href={href} className={cardClasses} style={style}>
        {content}
      </Link>
    );
  }

  return (
    <div
      className={cardClasses}
      style={style}
      onClick={disabled ? undefined : onClick}
      role={interactive ? 'button' : undefined}
      tabIndex={interactive && !disabled ? 0 : undefined}
      onKeyDown={
        interactive && onClick && !disabled
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
    >
      {content}
    </div>
  );
}

/**
 * Grid container wrapper for displaying multiple application status cards in responsive columns
 */
export function ApplicationStatusGrid({
  items,
  columns = 5,
  gap,
  children,
  className,
}: ApplicationStatusGridProps) {
  const colClass =
    columns === 2
      ? styles.gridCol2
      : columns === 3
      ? styles.gridCol3
      : columns === 4
      ? styles.gridCol4
      : columns === 5
      ? styles.gridCol5
      : styles.gridColAuto;

  return (
    <div
      className={cn(styles.grid, colClass, className)}
      style={gap ? { gap } : undefined}
    >
      {items
        ? items.map((item, idx) => <ApplicationStatusCard key={idx} {...item} />)
        : children}
    </div>
  );
}
