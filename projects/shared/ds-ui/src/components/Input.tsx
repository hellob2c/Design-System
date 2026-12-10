import React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ label, error, className = '', style, ...props }: InputProps) {
  return (
    <div className="space-y-1">
      {label && <label className="block text-xs font-bold uppercase" style={{ color: 'var(--ds-text-muted, #64748b)' }}>{label}</label>}
      <input
        className={`w-full border outline-none transition focus:border-[var(--ds-border-focus,var(--ds-brand-primary))] ${className}`}
        style={{
          backgroundColor: 'var(--ds-bg-surface, #ffffff)',
          color: 'var(--ds-text-main, #0f172a)',
          borderColor: error ? 'var(--ds-state-danger, #dc2626)' : 'var(--ds-border-default, #cbd5e1)',
          borderRadius: 'var(--ds-radius-md, 8px)',
          paddingInline: 'var(--ds-control-px, 12px)',
          paddingBlock: 'var(--ds-control-py, 8px)',
          fontSize: 'var(--ds-font-size-base, 14px)',
          ...style
        }}
        {...props}
      />
      {error && <p className="text-xs font-medium" style={{ color: 'var(--ds-state-danger, #dc2626)' }}>{error}</p>}
    </div>
  );
}
