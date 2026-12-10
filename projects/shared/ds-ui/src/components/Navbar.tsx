import React from 'react';

export function Navbar({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between gap-4">
        <span className="font-extrabold text-[var(--ds-brand-navy)]">{title}</span>
        <nav className="flex items-center gap-3">{children}</nav>
      </div>
    </header>
  );
}
