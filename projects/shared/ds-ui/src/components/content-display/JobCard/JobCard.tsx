'use client';

import React from 'react';
import Link from 'next/link';
import {
  Briefcase,
  Laptop,
  Calendar,
  Users,
  BarChart2,
  Bookmark,
  Check,
  Eye,
  LucideIcon,
} from 'lucide-react';
import { cn } from '../../../utils/cn';
import type { JobCardProps, JobMetaTag } from './JobCard.types';
import styles from './JobCard.module.css';

export function JobCard({
  id,
  title = 'Job Title',
  department = 'IT',
  location = 'Gurugram',
  subtitle,
  icon,
  iconBgColor,
  iconColor,
  variant = 'compact',
  deadlineText,
  deadlineDate,
  status,
  statusLabel,
  statusIcon,
  positions,
  level,
  experience,
  metadata = [],
  saved = false,
  onBookmarkClick,
  showBookmark,
  actionLabel = 'View',
  actionIcon,
  onActionClick,
  actionHref,
  actionVariant = 'outline-green',
  href,
  onClick,
  className,
  cardClassName,
}: JobCardProps) {
  const [isSaved, setIsSaved] = React.useState(saved);

  React.useEffect(() => {
    setIsSaved(saved);
  }, [saved]);

  const handleBookmark = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setIsSaved(!isSaved);
    onBookmarkClick?.(e);
  };

  // Render leading icon
  const renderLeadingIcon = () => {
    if (icon) {
      if (React.isValidElement(icon)) return icon;
      const IconComp = icon as LucideIcon;
      return <IconComp size={22} strokeWidth={2} style={{ color: iconColor }} />;
    }
    // Default fallback icon
    return variant === 'detailed' ? (
      <Laptop size={22} strokeWidth={2} style={{ color: iconColor }} />
    ) : (
      <Briefcase size={22} strokeWidth={2} style={{ color: iconColor }} />
    );
  };

  // Formatted subtitle (e.g., "IT | Gurugram")
  const displaySubtitle = subtitle || [department, location].filter(Boolean).join(' | ');

  // Compute deadline text if deadlineDate is provided
  const displayDeadline =
    deadlineText ||
    (deadlineDate
      ? `Open till ${
          typeof deadlineDate === 'string'
            ? deadlineDate
            : deadlineDate.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
        }`
      : undefined);

  // Status badge config
  const renderStatusBadge = () => {
    if (!status && !statusLabel) return null;

    const label = statusLabel || (status === 'applied' ? 'Applied' : status);
    const StatusIconComp = (statusIcon || (status === 'applied' ? Check : null)) as any;

    return (
      <div className={cn(styles.statusBadge, styles[`status_${status || 'applied'}`])}>
        {StatusIconComp && (
          React.isValidElement(StatusIconComp) ? (
            StatusIconComp
          ) : typeof StatusIconComp === 'function' ? (
            <StatusIconComp size={14} strokeWidth={3} className={styles.statusIcon} />
          ) : null
        )}
        <span>{label}</span>
      </div>
    );
  };

  // Build metadata items
  const metaItems: JobMetaTag[] = [...metadata];
  if (positions !== undefined) {
    metaItems.unshift({
      icon: Users,
      label: typeof positions === 'number' ? `${positions} ${positions === 1 ? 'Position' : 'Positions'}` : positions,
    });
  }
  if (level) {
    metaItems.push({
      icon: BarChart2,
      label: level,
    });
  }
  if (experience) {
    metaItems.push({
      icon: Briefcase,
      label: experience,
    });
  }

  // Determine if bookmark button should be shown
  const shouldShowBookmark = showBookmark !== undefined ? showBookmark : variant === 'detailed';

  const cardContent = (
    <div
      className={cn(
        styles.card,
        variant === 'detailed' ? styles.cardDetailed : styles.cardCompact,
        href && styles.cardClickable,
        cardClassName,
        className
      )}
      onClick={onClick}
    >
      {/* Left side: Icon + Job Info */}
      <div className={styles.leftSection}>
        <div
          className={styles.iconContainer}
          style={{ backgroundColor: iconBgColor }}
        >
          {renderLeadingIcon()}
        </div>

        <div className={styles.infoContainer}>
          <h4 className={styles.title}>{title}</h4>
          {displaySubtitle && <p className={styles.subtitle}>{displaySubtitle}</p>}

          {/* Detailed variant: Metadata row */}
          {variant === 'detailed' && metaItems.length > 0 && (
            <div className={styles.metaRow}>
              {metaItems.map((meta, idx) => {
                const MetaIconComp = meta.icon as any;
                return (
                  <div key={idx} className={styles.metaItem}>
                    {MetaIconComp && (
                      React.isValidElement(MetaIconComp) ? (
                        MetaIconComp
                      ) : typeof MetaIconComp === 'function' ? (
                        <MetaIconComp size={16} strokeWidth={1.8} className={styles.metaIcon} />
                      ) : null
                    )}
                    <span className={styles.metaLabel}>{meta.label}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Right side: Actions & Status */}
      <div className={styles.rightSection}>
        {/* Deadline pill */}
        {displayDeadline && (
          <div className={styles.deadlinePill}>
            <Calendar size={15} strokeWidth={2} className={styles.deadlineIcon} />
            <span>{displayDeadline}</span>
          </div>
        )}

        {/* Status indicator */}
        {renderStatusBadge()}

        {/* Action Button (e.g. View) */}
        {actionLabel && (() => {
          const ActionIconComp = (actionIcon !== undefined ? actionIcon : (actionLabel === 'View' ? Eye : null)) as any;
          const renderedActionIcon = ActionIconComp ? (
            React.isValidElement(ActionIconComp) ? (
              ActionIconComp
            ) : typeof ActionIconComp === 'function' ? (
              <ActionIconComp size={15} strokeWidth={2} className={styles.actionBtnIcon} />
            ) : null
          ) : null;

          const buttonContent = (
            <>
              {renderedActionIcon}
              <span>{actionLabel}</span>
            </>
          );

          return actionHref ? (
            <Link
              href={actionHref}
              className={cn(styles.actionBtn, styles[`actionBtn_${actionVariant}`])}
              onClick={(e) => {
                e.stopPropagation();
                onActionClick?.(e);
              }}
            >
              {buttonContent}
            </Link>
          ) : (
            <button
              type="button"
              className={cn(styles.actionBtn, styles[`actionBtn_${actionVariant}`])}
              onClick={(e) => {
                e.stopPropagation();
                onActionClick?.(e);
              }}
            >
              {buttonContent}
            </button>
          );
        })()}

        {/* Bookmark Icon Button */}
        {shouldShowBookmark && (
          <button
            type="button"
            className={cn(styles.bookmarkBtn, isSaved && styles.bookmarkBtnSaved)}
            onClick={handleBookmark}
            aria-label={isSaved ? 'Remove from saved' : 'Save job'}
            title={isSaved ? 'Saved' : 'Save job'}
          >
            <Bookmark
              size={18}
              strokeWidth={2}
              className={cn(styles.bookmarkIcon, isSaved && styles.bookmarkIconSaved)}
            />
          </button>
        )}
      </div>
    </div>
  );

  return cardContent;
}

export default JobCard;
