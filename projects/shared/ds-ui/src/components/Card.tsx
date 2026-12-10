import React from 'react';

export function Card({ children, className = '', style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <div
      className={`border ${className}`}
      style={{
        backgroundColor: 'var(--ds-bg-surface, #ffffff)',
        borderColor: 'var(--ds-border-default, #e2e8f0)',
        borderRadius: 'var(--ds-radius-lg, 12px)',
        boxShadow: 'var(--ds-shadow-card, 0 1px 3px rgba(15,23,42,0.06))',
        padding: 'var(--ds-card-pad, 20px)',
        color: 'var(--ds-text-main, #0f172a)',
        ...style
      }}
    >
      {children}
    </div>
  );
}
