'use client';

import React, { useEffect, useState, useMemo } from 'react';
import { usePathname } from 'next/navigation';
import { cn } from '../../../utils/cn';
const resolveWorkspaceForRoute = (_p?: string | null): any => null;
import styles from './BackToTop.module.css';

export interface BackToTopProps {
  threshold?: number;
  className?: string;
  ariaLabel?: string;
}

export function BackToTop({
  threshold = 300,
  className,
  ariaLabel = 'Scroll to top',
}: BackToTopProps) {
  const [isVisible, setIsVisible] = useState(false);
  const pathname = usePathname();

  // Dynamic color resolution matching the active workspace theme or sidebar color
  const themeStyle = useMemo(() => {
    try {
      const isTalentManagement = pathname?.startsWith('/talent-management');
      if (isTalentManagement) {
        return {
          '--btt-bg': '#0d2847',
          '--btt-hover': '#12365e',
          '--btt-shadow': 'rgba(13, 40, 71, 0.4)',
        } as React.CSSProperties;
      }

      const ws = resolveWorkspaceForRoute(pathname || '/');
      const primary = ws?.theme?.primary || '#f47920';
      const primaryHover = ws?.theme?.primaryHover || '#d96510';
      return {
        '--btt-bg': primary,
        '--btt-hover': primaryHover,
        '--btt-shadow': `${primary}55`,
      } as React.CSSProperties;
    } catch {
      return {} as React.CSSProperties;
    }
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      setIsVisible(scrollY > threshold);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [threshold]);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <button
      type="button"
      className={cn(styles.backToTop, isVisible && styles.visible, className)}
      style={themeStyle}
      onClick={scrollToTop}
      aria-label={ariaLabel}
      title={ariaLabel}
    >
      <svg
        className={styles.icon}
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="M18 15l-6-6-6 6" />
      </svg>
    </button>
  );
}
