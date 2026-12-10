import React from 'react';

export function Heading({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <h2 className={`text-xl font-extrabold text-[var(--ds-brand-navy)] tracking-tight ${className}`}>{children}</h2>;
}

export function MutedText({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <p className={`text-sm text-slate-500 ${className}`}>{children}</p>;
}
