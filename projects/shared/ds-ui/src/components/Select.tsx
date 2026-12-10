import React from 'react';

export interface SelectOption { label: string; value: string; }
export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: SelectOption[];
}

export function Select({ label, options, className = '', style, ...props }: SelectProps) {
  return (
    <div className="space-y-1">
      {label && <label className="block text-xs font-bold uppercase" style={{ color: 'var(--ds-text-muted, #64748b)' }}>{label}</label>}
      <select
        className={`w-full border outline-none transition focus:border-[var(--ds-border-focus,var(--ds-brand-primary))] ${className}`}
        style={{
          backgroundColor: 'var(--ds-bg-surface, #ffffff)',
          color: 'var(--ds-text-main, #0f172a)',
          borderColor: 'var(--ds-border-default, #cbd5e1)',
          borderRadius: 'var(--ds-radius-md, 8px)',
          paddingInline: 'var(--ds-control-px, 12px)',
          paddingBlock: 'var(--ds-control-py, 8px)',
          fontSize: 'var(--ds-font-size-base, 14px)',
          ...style
        }}
        {...props}
      >
        {options.map((opt) => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
      </select>
    </div>
  );
}
