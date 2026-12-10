'use client';

import React from 'react';
import Link from 'next/link';
import styles from './ViewAllButton.module.css';

export type ViewAllButtonVariant = 'filled' | 'bordered';

export interface ViewAllButtonProps {
  /**
   * Button variant:
   * - 'filled': Solid orange background with white text & soft drop shadow
   * - 'bordered': Orange outline border with orange text
   * @default 'filled'
   */
  variant?: ViewAllButtonVariant;

  /**
   * Destination URL. If provided, renders an accessible Next.js Link / anchor tag.
   */
  href?: string;

  /**
   * Button click handler. Used when rendering as an interactive button.
   */
  onClick?: (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void;

  /**
   * Label content. Defaults to "VIEW ALL".
   */
  children?: React.ReactNode;

  /**
   * Whether to display the upward-right diagonal arrow icon (↗).
   * @default true
   */
  showArrow?: boolean;

  /**
   * Optional custom CSS class name to merge.
   */
  className?: string;

  /**
   * Link target attribute (e.g. '_blank')
   */
  target?: string;

  /**
   * Link relationship attribute (e.g. 'noopener noreferrer')
   */
  rel?: string;

  /**
   * HTML button type when rendered as a button.
   * @default 'button'
   */
  type?: 'button' | 'submit' | 'reset';

  /**
   * Disabled state.
   */
  disabled?: boolean;

  /**
   * Accessible ARIA label.
   */
  ariaLabel?: string;
}

/**
 * Diagonal Up-Right Arrow Icon (↗) matching Figma #4281:4723
 */
function ArrowUpRightIcon({ className }: { className?: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M2.5 11.5L11.5 2.5M11.5 2.5H4.5M11.5 2.5V9.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Independent ViewAllButton / CTA Button Component
 *
 * Can be used across any section with the `variant` prop:
 * `<ViewAllButton variant="filled" href="#projects" />`
 * `<ViewAllButton variant="bordered" href="#projects" />`
 */
export function ViewAllButton({
  variant = 'filled',
  href,
  onClick,
  children = 'VIEW ALL',
  showArrow = true,
  className = '',
  target,
  rel,
  type = 'button',
  disabled = false,
  ariaLabel,
}: ViewAllButtonProps) {
  const variantClass = variant === 'bordered' ? styles.bordered : styles.filled;
  const combinedClassName = `${styles.button} ${variantClass} ${className}`.trim();

  const content = (
    <>
      <span>{children}</span>
      {showArrow && <ArrowUpRightIcon className={styles.arrowIcon} />}
    </>
  );

  if (href && !disabled) {
    const isExternal = href.startsWith('http') || target === '_blank';

    if (isExternal) {
      return (
        <a
          href={href}
          className={combinedClassName}
          onClick={onClick}
          target={target || '_blank'}
          rel={rel || 'noopener noreferrer'}
          aria-label={ariaLabel}
        >
          {content}
        </a>
      );
    }

    return (
      <Link
        href={href}
        className={combinedClassName}
        onClick={onClick}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={combinedClassName}
      onClick={onClick}
      disabled={disabled}
      aria-disabled={disabled}
      aria-label={ariaLabel}
    >
      {content}
    </button>
  );
}

