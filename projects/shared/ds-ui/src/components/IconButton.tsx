'use client';

import React from 'react';

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
}

export function IconButton({ label, className = '', children, ...props }: IconButtonProps) {
  return (
    <button aria-label={label} title={label} className={`w-9 h-9 inline-flex items-center justify-center rounded-[var(--ds-radius-md)] border border-slate-200 bg-white text-slate-600 hover:bg-[var(--ds-brand-primary)] hover:text-white transition ${className}`} {...props}>
      {children}
    </button>
  );
}
