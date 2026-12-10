import { cn } from '../../../utils/cn';
import { type ComponentPropsWithoutRef, type ElementType, type ReactNode } from 'react';
import styles from './Container.module.css';

export type ContainerSize = 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'fluid';

export interface ContainerProps<T extends ElementType = 'div'> {
  as?: T;
  size?: ContainerSize;
  className?: string;
  children?: ReactNode;
}

const sizeClasses: Record<ContainerSize, string> = {
  sm: styles.sizeSm,
  md: styles.sizeMd,
  lg: styles.sizeLg,
  xl: styles.sizeXl,
  '2xl': styles.size2xl,
  fluid: styles.sizeFluid,
};

/**
 * Shared layout container for enforcing max-widths and responsive gutters.
 * Defaults to Server Component.
 */
export function Container<T extends ElementType = 'div'>({
  as,
  size = '2xl',
  className,
  children,
  ...restProps
}: ContainerProps<T> & Omit<ComponentPropsWithoutRef<T>, keyof ContainerProps<T>>) {
  const Component = as || 'div';

  return (
    <Component className={cn(styles.container, sizeClasses[size], className)} {...restProps}>
      {children}
    </Component>
  );
}
