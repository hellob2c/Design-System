import React from 'react';

export function Breadcrumbs({ items }: { items: Array<{ label: string; href?: string }> }) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs" style={{ color: 'var(--ds-text-muted, #64748b)' }}>
      {items.map((item, idx) => (
        <React.Fragment key={item.label}>
          {idx > 0 && <span>/</span>}
          {item.href ? <a href={item.href} className="font-semibold text-[var(--ds-accent-blue)] hover:underline">{item.label}</a> : <span className="font-semibold" style={{ color: 'var(--ds-text-main, #334155)' }}>{item.label}</span>}
        </React.Fragment>
      ))}
    </nav>
  );
}
