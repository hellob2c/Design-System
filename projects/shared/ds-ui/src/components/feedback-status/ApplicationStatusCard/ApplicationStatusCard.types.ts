import type { ReactNode } from 'react';

export type ApplicationStatusVariant =
  | 'submitted'
  | 'review'
  | 'shortlisted'
  | 'rejected'
  | 'saved'
  | 'neutral'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info';

export type TrendDirection = 'up' | 'down' | 'neutral';

export interface TrendConfig {
  /** Numerical value or percentage string, e.g. '+25%', '-50%', '+1' */
  value: string | number;
  /** Label/caption after the trend value, e.g. 'vs last 60 days', 'vs previous month' */
  label?: string;
  /** Direction override ('up' | 'down' | 'neutral'). If omitted, inferred automatically from prefix (+ or -). */
  direction?: TrendDirection;
  /** Custom trend icon to override the default arrow icon */
  icon?: ReactNode;
}

export interface ApplicationStatusCardProps {
  /** The main title of the card, e.g. 'Applications Submitted', 'Under Review', 'Shortlisted' */
  title?: string;

  /** The primary metric/count value to display prominently, e.g. 4, 1, '12' */
  value?: string | number;

  /** Status variant preset that dictates icon colors and badge themes */
  variant?: ApplicationStatusVariant;

  /** Custom icon component or node to display inside the rounded icon box */
  icon?: ReactNode;

  /** Custom background color for the icon box container (overrides variant default) */
  iconBgColor?: string;

  /** Custom icon stroke/fill color (overrides variant default) */
  iconColor?: string;

  /** Trend information object containing value, comparison label, and direction */
  trend?: TrendConfig;

  /** Shorthand string for quick trend display (e.g., '+25% vs last 60 days') */
  trendText?: string;

  /** Shorthand trend direction when using trendText ('up' | 'down' | 'neutral') */
  trendDirection?: TrendDirection;

  /** Optional subtext / footer caption below the value if trend is not used */
  caption?: string;

  /** Whether the card is currently in a loading/skeleton state */
  loading?: boolean;

  /** Whether the card is disabled or greyed out */
  disabled?: boolean;

  /** Optional click handler to make the card clickable/interactive */
  onClick?: () => void;

  /** Optional href to make the card act as a link */
  href?: string;

  /** 'metric' = icon on the right, soft icon box, no default trend. 'default' keeps the original look. */
  layout?: 'default' | 'metric';

  /** Whether the card displays a subtle hover elevation & cursor pointer */
  interactive?: boolean;

  /** Optional custom CSS class name for the root card */
  className?: string;

  /** Additional style object */
  style?: React.CSSProperties;
}

export interface ApplicationStatusGridProps {
  /** Array of card items to render inside the responsive grid */
  items?: ApplicationStatusCardProps[];
  /** Number of grid columns on desktop (defaults to 5 or auto-fill) */
  columns?: 2 | 3 | 4 | 5 | 'auto';
  /** Gap between cards in rem or px (defaults to '1rem') */
  gap?: string;
  /** Children items if not passing items array */
  children?: ReactNode;
  /** Custom CSS class name */
  className?: string;
}
