import React, { type TableHTMLAttributes, forwardRef } from 'react';
import { cn } from '../../../utils/cn';
import styles from './Table.module.css';

export interface TableProps extends TableHTMLAttributes<HTMLTableElement> {
  striped?: boolean;
}

export const Table = forwardRef<HTMLTableElement, TableProps>(function Table(
  { striped, className, children, ...props },
  ref
) {
  return (
    <div className={styles.tableWrapper}>
      <table
        ref={ref}
        className={cn(styles.table, striped && styles.striped, className)}
        {...props}
      >
        {children}
      </table>
    </div>
  );
});

export function TableHead({ children, className, ...props }: React.HTMLAttributes<HTMLTableSectionElement>) {
  return <thead className={className} {...props}>{children}</thead>;
}

export function TableBody({ children, className, ...props }: React.HTMLAttributes<HTMLTableSectionElement>) {
  return <tbody className={className} {...props}>{children}</tbody>;
}

export function TableRow({ children, className, ...props }: React.HTMLAttributes<HTMLTableRowElement>) {
  return <tr className={cn(styles.tr, className)} {...props}>{children}</tr>;
}

export function TableHeaderCell({ children, className, ...props }: React.ThHTMLAttributes<HTMLTableCellElement>) {
  return <th className={cn(styles.th, className)} {...props}>{children}</th>;
}

export function TableCell({ children, className, ...props }: React.TdHTMLAttributes<HTMLTableCellElement>) {
  return <td className={cn(styles.td, className)} {...props}>{children}</td>;
}

