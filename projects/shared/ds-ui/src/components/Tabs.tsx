'use client';

import React from 'react';

export interface TabItem { id: string; label: string; }

export function Tabs({ tabs, activeId, onChange }: { tabs: TabItem[]; activeId: string; onChange: (id: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-2">
      {tabs.map((t) => (
        <button key={t.id} type="button" onClick={() => onChange(t.id)} className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${t.id === activeId ? 'bg-[var(--ds-brand-primary)] text-white' : 'bg-white text-slate-600 border border-slate-200'}`}>
          {t.label}
        </button>
      ))}
    </div>
  );
}
