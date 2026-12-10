import React from 'react';
import { LucideIcon } from 'lucide-react';

export type JobCardVariant = 'compact' | 'detailed';

export type JobStatusType = 'applied' | 'open' | 'closed' | 'interview' | 'draft' | 'custom';

export interface JobMetaTag {
  icon?: LucideIcon | React.ReactNode;
  label: string;
}

export interface JobCardProps {
  id?: string | number;
  /** Primary job title */
  title?: string;
  /** Department, business unit, or category */
  department?: string;
  /** Location (e.g. 'Gurugram', 'Remote', 'Mumbai') */
  location?: string;
  /** Custom subtitle combining department & location or custom text */
  subtitle?: string;
  /** Icon for leading badge (Lucide icon or ReactNode) */
  icon?: LucideIcon | React.ReactNode;
  /** Custom background color for icon container */
  iconBgColor?: string;
  /** Custom color for icon */
  iconColor?: string;

  /** Display variant: 'compact' (single row with View button) or 'detailed' (with metadata row & pills) */
  variant?: JobCardVariant;

  /** Deadline / expiry banner (e.g. 'Open till 10 Nov 2026') */
  deadlineText?: string;
  deadlineDate?: string | Date;

  /** Application / opening status */
  status?: JobStatusType;
  /** Custom status label (overrides default label like 'Applied') */
  statusLabel?: string;
  /** Custom status icon */
  statusIcon?: LucideIcon | React.ReactNode;

  /** Metadata row items (e.g. positions count, seniority level, experience) */
  positions?: string | number;
  level?: string;
  experience?: string;
  /** Additional custom metadata chips */
  metadata?: JobMetaTag[];

  /** Bookmark / saved state */
  saved?: boolean;
  onBookmarkClick?: (e: React.MouseEvent) => void;
  showBookmark?: boolean;

  /** Action button configuration */
  actionLabel?: string;
  actionIcon?: LucideIcon | React.ReactNode;
  onActionClick?: (e: React.MouseEvent) => void;
  actionHref?: string;
  actionVariant?: 'outline-green' | 'filled-green' | 'primary' | 'ghost';

  /** Navigation link for whole card */
  href?: string;
  onClick?: (e: React.MouseEvent) => void;

  /** Styling overrides */
  className?: string;
  cardClassName?: string;
}
