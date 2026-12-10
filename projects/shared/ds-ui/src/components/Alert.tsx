import React from 'react';

export function Alert({ title, message, tone = 'info' }: { title: string; message: string; tone?: 'info' | 'warning' | 'danger' | 'success' }) {
  const toneVarMap = {
    info: 'var(--ds-state-info, #0284c7)',
    success: 'var(--ds-state-success, #16a34a)',
    warning: 'var(--ds-state-warning, #d97706)',
    danger: 'var(--ds-state-danger, #dc2626)'
  };
  const colorVar = toneVarMap[tone];
  return (
    <div
      className="border text-sm"
      style={{
        padding: 'var(--ds-card-pad, 16px)',
        borderRadius: 'var(--ds-radius-lg, 12px)',
        color: colorVar,
        backgroundColor: `color-mix(in srgb, ${colorVar} 11%, transparent)`,
        borderColor: `color-mix(in srgb, ${colorVar} 30%, transparent)`
      }}
    >
      <div className="font-bold">{title}</div>
      <div className="text-xs mt-1 opacity-90">{message}</div>
    </div>
  );
}
