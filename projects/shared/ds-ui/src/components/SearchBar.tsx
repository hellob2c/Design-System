'use client';

import React from 'react';

export interface SearchBarProps {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
}

export function SearchBar({ value, onChange, placeholder = 'Search...' }: SearchBarProps) {
  return (
    <div className="relative">
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full border pr-14 outline-none transition focus:border-[var(--ds-border-focus,var(--ds-brand-primary))]"
        style={{
          backgroundColor: 'var(--ds-bg-surface, #ffffff)',
          color: 'var(--ds-text-main, #0f172a)',
          borderColor: 'var(--ds-border-default, #cbd5e1)',
          borderRadius: 'var(--ds-radius-md, 8px)',
          paddingLeft: 'var(--ds-control-px, 12px)',
          paddingBlock: 'var(--ds-control-py, 8px)',
          fontSize: 'var(--ds-font-size-base, 14px)'
        }}
      />
      {value && (
        <button type="button" onClick={() => onChange('')} className="absolute right-2 top-1/2 -translate-y-1/2 text-xs hover:opacity-80" style={{ color: 'var(--ds-text-muted, #64748b)' }}>
          Clear
        </button>
      )}
    </div>
  );
}
