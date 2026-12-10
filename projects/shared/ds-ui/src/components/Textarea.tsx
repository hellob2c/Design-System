import React from 'react';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}

export function Textarea({ label, className = '', ...props }: TextareaProps) {
  return (
    <div className="space-y-1">
      {label && <label className="block text-xs font-bold uppercase text-slate-600">{label}</label>}
      <textarea className={`w-full bg-white border border-slate-300 rounded-[var(--ds-radius-md)] px-3 py-2 text-sm outline-none focus:border-[var(--ds-brand-primary)] ${className}`} {...props} />
    </div>
  );
}
