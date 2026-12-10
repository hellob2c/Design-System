import React from 'react';

export interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export function Checkbox({ label, ...props }: CheckboxProps) {
  return (
    <label className="inline-flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
      <input type="checkbox" className="w-4 h-4 accent-[var(--ds-brand-primary)] rounded" {...props} />
      <span>{label}</span>
    </label>
  );
}
