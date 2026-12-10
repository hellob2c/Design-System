import React from 'react';

export interface KpiCardProps { title: string; value: string | number; trend?: string; }

export function KpiCard({ title, value, trend }: KpiCardProps) {
  return (
    <div
      className="border min-w-0"
      style={{
        backgroundColor: 'var(--ds-bg-surface, #ffffff)',
        borderColor: 'var(--ds-border-default, #e2e8f0)',
        borderRadius: 'var(--ds-radius-lg, 12px)',
        boxShadow: 'var(--ds-shadow-card, 0 1px 3px rgba(15,23,42,0.06))',
        padding: 'var(--ds-card-pad, 18px)'
      }}
    >
      <p className="text-xs font-bold uppercase" style={{ color: 'var(--ds-text-muted, #64748b)' }}>{title}</p>
      <p className="text-2xl font-extrabold mt-1 truncate" title={String(value)} style={{ color: 'var(--ds-brand-navy, #0d2847)' }}>{value}</p>
      {trend && <p className="text-xs font-semibold mt-2" style={{ color: 'var(--ds-state-success, #16a34a)' }}>{trend}</p>}
    </div>
  );
}
