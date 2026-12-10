import React from 'react';

export interface StatusPillProps {
  label: string;
  tone?: 'success' | 'warning' | 'danger' | 'info' | 'neutral';
}

export function StatusPill({ label, tone = 'info' }: StatusPillProps) {
  const toneVarMap: Record<NonNullable<StatusPillProps['tone']>, string> = {
    success: 'var(--ds-state-success, #16a34a)',
    warning: 'var(--ds-state-warning, #d97706)',
    danger: 'var(--ds-state-danger, #dc2626)',
    info: 'var(--ds-state-info, #0284c7)',
    neutral: 'var(--ds-text-muted, #64748b)'
  };
  const colorVar = toneVarMap[tone];
  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold border"
      style={{
        color: colorVar,
        backgroundColor: `color-mix(in srgb, ${colorVar} 13%, transparent)`,
        borderColor: `color-mix(in srgb, ${colorVar} 32%, transparent)`
      }}
    >
      ● {label}
    </span>
  );
}
