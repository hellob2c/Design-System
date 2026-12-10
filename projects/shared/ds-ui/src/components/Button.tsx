'use client';

import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'neutral' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
}

export function Button({ variant = 'primary', size = 'md', className = '', style, children, ...props }: ButtonProps) {
  const sizes = size === 'sm' ? 'px-3 py-1.5 text-xs' : size === 'lg' ? 'px-5 py-2.5 text-base' : 'text-sm';
  const variants = {
    primary: 'bg-[var(--ds-brand-primary)] hover:bg-[var(--ds-brand-primary-hover)] text-[var(--ds-on-brand-primary,#ffffff)]',
    neutral: 'bg-[var(--ds-bg-surface,#ffffff)] text-[var(--ds-text-main,#334155)] border border-[var(--ds-border-default,#cbd5e1)] hover:bg-[var(--ds-brand-primary)] hover:border-[var(--ds-brand-primary)] hover:text-white',
    ghost: 'bg-transparent text-[var(--ds-text-main,#334155)] hover:bg-[var(--ds-bg-subtle,#f1f5f9)]',
    danger: 'border hover:opacity-90'
  };
  const inlineStyle: React.CSSProperties = {
    borderRadius: 'var(--ds-radius-md, 8px)',
    ...(size === 'md' ? { paddingInline: 'var(--ds-control-px, 16px)', paddingBlock: 'var(--ds-control-py, 8px)' } : {}),
    ...(variant === 'danger'
      ? {
          color: 'var(--ds-state-danger, #dc2626)',
          backgroundColor: 'color-mix(in srgb, var(--ds-state-danger, #dc2626) 10%, transparent)',
          borderColor: 'color-mix(in srgb, var(--ds-state-danger, #dc2626) 30%, transparent)'
        }
      : {}),
    ...style
  };
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 font-semibold transition cursor-pointer disabled:opacity-50 ${sizes} ${variants[variant]} ${className}`}
      style={inlineStyle}
      {...props}
    >
      {children}
    </button>
  );
}
