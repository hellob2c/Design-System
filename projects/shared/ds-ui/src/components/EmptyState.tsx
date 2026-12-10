import React from 'react';

export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="p-10 text-center border border-dashed border-slate-300 rounded-xl bg-slate-50">
      <h3 className="text-sm font-bold text-slate-800">{title}</h3>
      <p className="text-xs text-slate-500 mt-1">{description}</p>
    </div>
  );
}
