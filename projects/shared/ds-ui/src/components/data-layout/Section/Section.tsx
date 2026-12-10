import { type ElementType, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { cn } from '../../../utils/cn';
import styles from './Section.module.css';

export type SectionSpacing = 'none' | 'sm' | 'md' | 'lg' | 'xl';
export type SectionBackground = 'default' | 'subtle' | 'surface' | 'inverse' | 'accent';

export interface SectionProps<T extends ElementType = 'section'> {
  as?: T;
  spacing?: SectionSpacing;
  background?: SectionBackground;
  className?: string;
  children?: ReactNode;
}

const spacingClasses: Record<SectionSpacing, string> = {
  none: styles.spacingNone,
  sm: styles.spacingSm,
  md: styles.spacingMd,
  lg: styles.spacingLg,
  xl: styles.spacingXl,
};

const backgroundClasses: Record<SectionBackground, string> = {
  default: styles.bgDefault,
  subtle: styles.bgSubtle,
  surface: styles.bgSurface,
  inverse: styles.bgInverse,
  accent: styles.bgAccent,
};

/**
 * Reusable Section layout component for consistent vertical rhythm and semantic sectioning.
 * Defaults to Server Component.
 */
export function Section<T extends ElementType = 'section'>({
  as,
  spacing = 'lg',
  background = 'default',
  className,
  children,
  ...restProps
}: SectionProps<T> & Omit<ComponentPropsWithoutRef<T>, keyof SectionProps<T>>) {
  const Component = as || 'section';

  return (
    <Component
      className={cn(
        styles.section,
        spacingClasses[spacing],
        backgroundClasses[background],
        className
      )}
      {...restProps}
    >
      {children}
    </Component>
  );
}
