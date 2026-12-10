import React, { type ReactNode, type HTMLAttributes } from 'react';
import { cn } from '../../../utils/cn';
import styles from './Alert.module.css';

export type AlertVariant = 'info' | 'success' | 'warning' | 'danger';

export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  variant?: AlertVariant;
  title?: ReactNode;
  icon?: ReactNode;
  children: ReactNode;
}

const variantClasses: Record<AlertVariant, string> = {
  info: styles.variantInfo,
  success: styles.variantSuccess,
  warning: styles.variantWarning,
  danger: styles.variantDanger,
};

export function Alert({
  variant = 'info',
  title,
  icon,
  children,
  className,
  ...props
}: AlertProps) {
  return (
    <div className={cn(styles.alert, variantClasses[variant], className)} role="alert" {...props}>
      {icon && <span className={styles.icon}>{icon}</span>}
      <div className={styles.content}>
        {title && <h5 className={styles.title}>{title}</h5>}
        <div>{children}</div>
      </div>
    </div>
  );
}
