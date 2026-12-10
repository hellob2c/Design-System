import React from 'react';

export interface SidebarItem { label: string; href: string; active?: boolean; }

export const SIDEBAR_TEMPLATE_CATALOG = [
  { id: 'classic-card', name: 'Classic Route Card', badge: 'Standard Card' },
  { id: 'dark-rail', name: 'Dark Executive Sidebar', badge: 'Dark Slate' },
  { id: 'navy-brand-panel', name: 'Navy Brand Panel', badge: 'High Contrast' },
  { id: 'slim-icon-rail', name: 'Compact Icon Rail', badge: 'High Density' },
  { id: 'floating-pill-nav', name: 'Borderless Pill Menu', badge: 'Modern SaaS' },
  { id: 'grouped-workspace-tree', name: 'Grouped Workspace Menu', badge: 'Structured' },
  { id: 'none', name: 'None (Full-Width)', badge: 'Landing / SaaS' }
] as const;

export type SidebarTemplateId = (typeof SIDEBAR_TEMPLATE_CATALOG)[number]['id'] | 'random';

export function resolveSidebarTemplateId(templateId: string | undefined, seedKey = ''): string {
  const ids = SIDEBAR_TEMPLATE_CATALOG.map((t) => t.id) as string[];
  if (templateId && templateId !== 'random' && ids.includes(templateId)) return templateId;
  if (seedKey) {
    let h = 0;
    for (let i = 0; i < seedKey.length; i++) h = (h * 31 + seedKey.charCodeAt(i)) >>> 0;
    return ids[h % ids.length];
  }
  return 'classic-card';
}

export function Sidebar({ items }: { items: SidebarItem[] }) {
  return (
    <aside className="w-64 bg-white border border-slate-200 rounded-xl p-3 space-y-1">
      {items.map((item) => (
        <a key={item.href} href={item.href} className={`block px-3 py-2 rounded-lg text-sm font-medium ${item.active ? 'bg-[var(--ds-brand-navy-subtle)] text-[var(--ds-brand-navy)] font-bold' : 'text-slate-600 hover:bg-slate-50'}`}>
          {item.label}
        </a>
      ))}
    </aside>
  );
}
