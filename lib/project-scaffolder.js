/**
 * Enterprise Design System - Multi-Tenant React + Next.js Workspace Scaffolder
 *
 * Workspace Layout:
 *   projects/
 *     package.json                 <-- npm/pnpm workspace root (single shared node_modules)
 *     shared/
 *       tsconfig.base.json         <-- Common TypeScript config
 *       tailwind.preset.ts         <-- Common Tailwind token preset
 *       ds-ui/                     <-- @enterprise/ds-ui shared React TSX components, hooks & utils
 *       runtime/                   <-- Shared Multi-Tenant Next.js Runtime Shell (single .next build)
 *     tenants/
 *       <slug>/                    <-- Strictly project-specific config, theme tokens, routes & features
 */

const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const PROJECTS_DIR = path.join(ROOT_DIR, 'projects');
const SHARED_DIR = path.join(PROJECTS_DIR, 'shared');
const TENANTS_DIR = path.join(PROJECTS_DIR, 'tenants');

const VALID_ARCHITECTURES = ['layer-based', 'feature-based', 'hybrid'];

function normalizeArchitecture(arch) {
  const val = String(arch || 'hybrid').toLowerCase().trim();
  return VALID_ARCHITECTURES.includes(val) ? val : 'hybrid';
}

function toSafeSlug(input) {
  const cleaned = String(input || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return cleaned || `tenant-app-${Date.now().toString().slice(-4)}`;
}

function getProjectDir(slug) {
  const safeSlug = toSafeSlug(slug);
  const resolved = path.resolve(TENANTS_DIR, safeSlug);
  if (!resolved.startsWith(TENANTS_DIR + path.sep)) {
    throw new Error('Invalid tenant project path.');
  }
  return resolved;
}

function resolveInsideDir(baseDir, relPath) {
  const normalized = path.normalize(String(relPath || '')).replace(/^([/\\])+/, '');
  if (!normalized || normalized.includes('..')) {
    throw new Error('Invalid relative file path.');
  }
  const target = path.resolve(baseDir, normalized);
  if (!target.startsWith(baseDir + path.sep)) {
    throw new Error('Path traversal blocked.');
  }
  return { target, relPath: normalized.replace(/\\/g, '/') };
}

function ensureFile(filePath, content, overwrite = false) {
  if (!overwrite && fs.existsSync(filePath)) return false;
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, content, 'utf8');
  return true;
}

// ============================================================================
// SHARED COMPONENT TSX GENERATORS (Live ONCE in projects/shared/ds-ui)
// ============================================================================
const COMPONENT_TEMPLATES = {
  Button: () => `'use client';

import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'neutral' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
}

export function Button({ variant = 'primary', size = 'md', className = '', children, ...props }: ButtonProps) {
  const sizes = size === 'sm' ? 'px-3 py-1.5 text-xs' : size === 'lg' ? 'px-5 py-2.5 text-base' : 'px-4 py-2 text-sm';
  const variants = {
    primary: 'bg-[var(--ds-brand-primary)] hover:bg-[var(--ds-brand-primary-hover)] text-white',
    neutral: 'bg-white text-slate-700 border border-slate-300 hover:bg-[var(--ds-brand-primary)] hover:border-[var(--ds-brand-primary)] hover:text-white',
    ghost: 'bg-transparent text-slate-700 hover:bg-slate-100',
    danger: 'bg-red-50 text-red-700 border border-red-200 hover:bg-red-600 hover:text-white'
  };
  return (
    <button className={\`inline-flex items-center justify-center gap-2 rounded-[var(--ds-radius-md)] font-semibold transition cursor-pointer disabled:opacity-50 \${sizes} \${variants[variant]} \${className}\`} {...props}>
      {children}
    </button>
  );
}
`,
  IconButton: () => `'use client';

import React from 'react';

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
}

export function IconButton({ label, className = '', children, ...props }: IconButtonProps) {
  return (
    <button aria-label={label} title={label} className={\`w-9 h-9 inline-flex items-center justify-center rounded-[var(--ds-radius-md)] border border-slate-200 bg-white text-slate-600 hover:bg-[var(--ds-brand-primary)] hover:text-white transition \${className}\`} {...props}>
      {children}
    </button>
  );
}
`,
  StatusPill: () => `import React from 'react';

export interface StatusPillProps {
  label: string;
  tone?: 'success' | 'warning' | 'danger' | 'info' | 'neutral';
}

export function StatusPill({ label, tone = 'info' }: StatusPillProps) {
  const toneMap: Record<NonNullable<StatusPillProps['tone']>, string> = {
    success: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    warning: 'bg-amber-50 text-amber-800 border-amber-200',
    danger: 'bg-red-50 text-red-800 border-red-200',
    info: 'bg-sky-50 text-sky-800 border-sky-200',
    neutral: 'bg-slate-100 text-slate-700 border-slate-200'
  };
  return (
    <span className={\`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold border \${toneMap[tone]}\`}>
      ● {label}
    </span>
  );
}
`,
  Avatar: () => `'use client';

import React, { useState } from 'react';

export interface AvatarProps {
  name: string;
  src?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function Avatar({ name, src, size = 'md' }: AvatarProps) {
  const [failed, setFailed] = useState(false);
  const dim = size === 'sm' ? 'w-8 h-8 text-xs' : size === 'lg' ? 'w-12 h-12 text-base' : 'w-10 h-10 text-sm';
  const initials = name.trim().split(/\\s+/).map((p) => p[0] || '').join('').slice(0, 2).toUpperCase() || 'DS';
  return (
    <div className={\`\${dim} rounded-full overflow-hidden inline-flex items-center justify-center font-bold bg-emerald-50 text-[var(--ds-brand-primary)] border border-emerald-200\`}>
      {src && !failed ? <img src={src} alt={name} className="w-full h-full object-cover" onError={() => setFailed(true)} /> : <span>{initials}</span>}
    </div>
  );
}
`,
  Typography: () => `import React from 'react';

export function Heading({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <h2 className={\`text-xl font-extrabold text-[var(--ds-brand-navy)] tracking-tight \${className}\`}>{children}</h2>;
}

export function MutedText({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <p className={\`text-sm text-slate-500 \${className}\`}>{children}</p>;
}
`,
  Input: () => `import React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ label, error, className = '', ...props }: InputProps) {
  return (
    <div className="space-y-1">
      {label && <label className="block text-xs font-bold uppercase text-slate-600">{label}</label>}
      <input className={\`w-full bg-white border rounded-[var(--ds-radius-md)] px-3 py-2 text-sm outline-none focus:border-[var(--ds-brand-primary)] \${error ? 'border-red-500' : 'border-slate-300'} \${className}\`} {...props} />
      {error && <p className="text-xs text-red-600 font-medium">{error}</p>}
    </div>
  );
}
`,
  Select: () => `import React from 'react';

export interface SelectOption { label: string; value: string; }
export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: SelectOption[];
}

export function Select({ label, options, className = '', ...props }: SelectProps) {
  return (
    <div className="space-y-1">
      {label && <label className="block text-xs font-bold uppercase text-slate-600">{label}</label>}
      <select className={\`w-full bg-white border border-slate-300 rounded-[var(--ds-radius-md)] px-3 py-2 text-sm outline-none focus:border-[var(--ds-brand-primary)] \${className}\`} {...props}>
        {options.map((opt) => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
      </select>
    </div>
  );
}
`,
  Textarea: () => `import React from 'react';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}

export function Textarea({ label, className = '', ...props }: TextareaProps) {
  return (
    <div className="space-y-1">
      {label && <label className="block text-xs font-bold uppercase text-slate-600">{label}</label>}
      <textarea className={\`w-full bg-white border border-slate-300 rounded-[var(--ds-radius-md)] px-3 py-2 text-sm outline-none focus:border-[var(--ds-brand-primary)] \${className}\`} {...props} />
    </div>
  );
}
`,
  Checkbox: () => `import React from 'react';

export interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export function Checkbox({ label, ...props }: CheckboxProps) {
  return (
    <label className="inline-flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
      <input type="checkbox" className="w-4 h-4 accent-[var(--ds-brand-primary)] rounded" {...props} />
      <span>{label}</span>
    </label>
  );
}
`,
  Switch: () => `'use client';

import React from 'react';

export interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
}

export function Switch({ checked, onChange, label }: SwitchProps) {
  return (
    <button type="button" role="switch" aria-checked={checked} onClick={() => onChange(!checked)} className="inline-flex items-center gap-2.5 cursor-pointer">
      <span className={\`w-10 h-6 rounded-full p-0.5 transition \${checked ? 'bg-[var(--ds-brand-primary)]' : 'bg-slate-300'}\`}>
        <span className={\`block w-5 h-5 rounded-full bg-white shadow transition-transform \${checked ? 'translate-x-4' : 'translate-x-0'}\`} />
      </span>
      {label && <span className="text-sm font-medium text-slate-700">{label}</span>}
    </button>
  );
}
`,
  SearchBar: () => `'use client';

import React from 'react';

export interface SearchBarProps {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
}

export function SearchBar({ value, onChange, placeholder = 'Search...' }: SearchBarProps) {
  return (
    <div className="relative">
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="w-full bg-white border border-slate-300 rounded-[var(--ds-radius-md)] pl-3 pr-14 py-2 text-sm outline-none focus:border-[var(--ds-brand-primary)]" />
      {value && (
        <button type="button" onClick={() => onChange('')} className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-slate-500 hover:text-slate-900">
          Clear
        </button>
      )}
    </div>
  );
}
`,
  Card: () => `import React from 'react';

export function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={\`bg-white border border-slate-200 rounded-xl shadow-sm p-5 \${className}\`}>
      {children}
    </div>
  );
}
`,
  Navbar: () => `import React from 'react';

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
`,
  Sidebar: () => `import React from 'react';

export interface SidebarItem { label: string; href: string; active?: boolean; }

export function Sidebar({ items }: { items: SidebarItem[] }) {
  return (
    <aside className="w-64 bg-white border border-slate-200 rounded-xl p-3 space-y-1">
      {items.map((item) => (
        <a key={item.href} href={item.href} className={\`block px-3 py-2 rounded-lg text-sm font-medium \${item.active ? 'bg-[var(--ds-brand-navy-subtle)] text-[var(--ds-brand-navy)] font-bold' : 'text-slate-600 hover:bg-slate-50'}\`}>
          {item.label}
        </a>
      ))}
    </aside>
  );
}
`,
  Tabs: () => `'use client';

import React from 'react';

export interface TabItem { id: string; label: string; }

export function Tabs({ tabs, activeId, onChange }: { tabs: TabItem[]; activeId: string; onChange: (id: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-2">
      {tabs.map((t) => (
        <button key={t.id} type="button" onClick={() => onChange(t.id)} className={\`px-3 py-1.5 rounded-lg text-xs font-semibold \${t.id === activeId ? 'bg-[var(--ds-brand-primary)] text-white' : 'bg-white text-slate-600 border border-slate-200'}\`}>
          {t.label}
        </button>
      ))}
    </div>
  );
}
`,
  Breadcrumbs: () => `import React from 'react';

export function Breadcrumbs({ items }: { items: Array<{ label: string; href?: string }> }) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-500">
      {items.map((item, idx) => (
        <React.Fragment key={item.label}>
          {idx > 0 && <span>/</span>}
          {item.href ? <a href={item.href} className="font-semibold text-[var(--ds-accent-blue)] hover:underline">{item.label}</a> : <span className="font-semibold text-slate-700">{item.label}</span>}
        </React.Fragment>
      ))}
    </nav>
  );
}
`,
  DataTable: () => `import React from 'react';

export interface ColumnDef<T> { key: keyof T; header: string; }
export interface DataTableProps<T extends { id: string }> { columns: ColumnDef<T>[]; rows: T[]; }

export function DataTable<T extends { id: string }>({ columns, rows }: DataTableProps<T>) {
  return (
    <div className="overflow-x-auto border border-slate-200 rounded-xl bg-white">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="bg-[var(--ds-brand-navy-subtle)] text-[var(--ds-brand-navy)] border-b border-slate-200">
            {columns.map((c) => (
              <th key={String(c.key)} className="px-4 py-3 text-xs font-bold uppercase tracking-wider">{c.header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="border-b border-slate-100 hover:bg-slate-50">
              {columns.map((c) => (
                <td key={String(c.key)} className="px-4 py-3 text-sm text-slate-700">{String(row[c.key] ?? '')}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
`,
  KpiCard: () => `import React from 'react';

export interface KpiCardProps { title: string; value: string | number; trend?: string; }

export function KpiCard({ title, value, trend }: KpiCardProps) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
      <p className="text-xs font-bold uppercase text-slate-500">{title}</p>
      <p className="text-2xl font-extrabold text-[var(--ds-brand-navy)] mt-1">{value}</p>
      {trend && <p className="text-xs font-semibold text-emerald-600 mt-2">{trend}</p>}
    </div>
  );
}
`,
  Pagination: () => `'use client';

import React from 'react';

export function Pagination({ page, totalPages, onPageChange }: { page: number; totalPages: number; onPageChange: (p: number) => void }) {
  return (
    <div className="flex items-center gap-2 text-xs">
      <button type="button" disabled={page <= 1} onClick={() => onPageChange(page - 1)} className="px-3 py-1.5 border rounded-lg disabled:opacity-40">Prev</button>
      <span className="font-semibold">Page {page} of {totalPages}</span>
      <button type="button" disabled={page >= totalPages} onClick={() => onPageChange(page + 1)} className="px-3 py-1.5 border rounded-lg disabled:opacity-40">Next</button>
    </div>
  );
}
`,
  EmptyState: () => `import React from 'react';

export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="p-10 text-center border border-dashed border-slate-300 rounded-xl bg-slate-50">
      <h3 className="text-sm font-bold text-slate-800">{title}</h3>
      <p className="text-xs text-slate-500 mt-1">{description}</p>
    </div>
  );
}
`,
  Skeleton: () => `import React from 'react';

export function Skeleton({ className = 'h-4 w-full' }: { className?: string }) {
  return <div className={\`animate-pulse rounded bg-slate-200 \${className}\`} />;
}
`,
  Modal: () => `'use client';

import React, { useEffect } from 'react';

export interface ModalProps {
  open: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

export function Modal({ open, title, onClose, children }: ModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden" onClick={(e) => e.stopPropagation()}>
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between bg-[var(--ds-brand-navy-subtle)]">
          <h3 className="font-bold text-[var(--ds-brand-navy)]">{title}</h3>
          <button type="button" onClick={onClose} className="text-sm font-bold text-slate-500">✕</button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}
`,
  Drawer: () => `'use client';

import React from 'react';

export function Drawer({ open, title, onClose, children }: { open: boolean; title: string; onClose: () => void; children: React.ReactNode }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex justify-end" onClick={onClose}>
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col" onClick={(e) => e.stopPropagation()}>
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <h3 className="font-bold text-[var(--ds-brand-navy)]">{title}</h3>
          <button type="button" onClick={onClose} className="text-sm font-bold text-slate-500">✕</button>
        </div>
        <div className="p-5 flex-1 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}
`,
  Toast: () => `import React from 'react';

export function Toast({ message, tone = 'info' }: { message: string; tone?: 'info' | 'success' | 'danger' }) {
  const border = tone === 'success' ? 'border-l-emerald-500' : tone === 'danger' ? 'border-l-red-500' : 'border-l-sky-500';
  return (
    <div className={\`bg-[var(--ds-brand-navy)] text-white px-4 py-3 rounded-lg shadow-lg text-sm border-l-4 \${border}\`}>
      {message}
    </div>
  );
}
`,
  Alert: () => `import React from 'react';

export function Alert({ title, message, tone = 'info' }: { title: string; message: string; tone?: 'info' | 'warning' | 'danger' | 'success' }) {
  const styles = {
    info: 'bg-sky-50 border-sky-200 text-sky-900',
    success: 'bg-emerald-50 border-emerald-200 text-emerald-900',
    warning: 'bg-amber-50 border-amber-200 text-amber-900',
    danger: 'bg-red-50 border-red-200 text-red-900'
  };
  return (
    <div className={\`p-4 rounded-xl border text-sm \${styles[tone]}\`}>
      <div className="font-bold">{title}</div>
      <div className="text-xs mt-1 opacity-90">{message}</div>
    </div>
  );
}
`
};

// ============================================================================
// COMMON WORKSPACE INFRASTRUCTURE (projects/ + projects/shared/*)
// ============================================================================
function ensureSharedWorkspace(globalTokens) {
  fs.mkdirSync(PROJECTS_DIR, { recursive: true });
  fs.mkdirSync(SHARED_DIR, { recursive: true });
  fs.mkdirSync(TENANTS_DIR, { recursive: true });

  // 1. Root Workspace package.json (single shared node_modules for all tenants & shared packages)
  ensureFile(path.join(PROJECTS_DIR, 'package.json'), JSON.stringify({
    name: 'enterprise-multi-tenant-workspace',
    private: true,
    version: '1.0.0',
    workspaces: ['shared/*', 'tenants/*'],
    scripts: {
      'dev:runtime': 'npm --workspace=@enterprise/runtime run dev',
      'build:runtime': 'npm --workspace=@enterprise/runtime run build',
      'typecheck:all': 'npm --workspaces --if-present run typecheck'
    },
    dependencies: {
      next: '^15.1.0',
      react: '^19.0.0',
      'react-dom': '^19.0.0'
    },
    devDependencies: {
      '@types/node': '^22.0.0',
      '@types/react': '^19.0.0',
      '@types/react-dom': '^19.0.0',
      autoprefixer: '^10.4.20',
      postcss: '^8.4.49',
      tailwindcss: '^3.4.15',
      typescript: '^5.7.2'
    }
  }, null, 2), false);

  // 2. Common TypeScript Base Config
  ensureFile(path.join(SHARED_DIR, 'tsconfig.base.json'), JSON.stringify({
    compilerOptions: {
      target: 'ES2022',
      lib: ['dom', 'dom.iterable', 'esnext'],
      allowJs: true,
      skipLibCheck: true,
      strict: true,
      noEmit: true,
      esModuleInterop: true,
      module: 'esnext',
      moduleResolution: 'bundler',
      resolveJsonModule: true,
      isolatedModules: true,
      jsx: 'preserve',
      incremental: true
    }
  }, null, 2), false);

  // 3. Common Tailwind Token Preset
  ensureFile(path.join(SHARED_DIR, 'tailwind.preset.ts'), `import type { Config } from 'tailwindcss';

const sharedPreset: Partial<Config> = {
  theme: {
    extend: {
      colors: {
        dsPrimary: 'var(--ds-brand-primary)',
        dsPrimaryHover: 'var(--ds-brand-primary-hover)',
        dsNavy: 'var(--ds-brand-navy)',
        dsNavySubtle: 'var(--ds-brand-navy-subtle)',
        dsAccent: 'var(--ds-accent-blue)'
      },
      borderRadius: {
        dsMd: 'var(--ds-radius-md)'
      }
    }
  }
};

export default sharedPreset;
`, false);

  // 4. Common Design System Package (@enterprise/ds-ui)
  const dsUiDir = path.join(SHARED_DIR, 'ds-ui');
  ensureFile(path.join(dsUiDir, 'package.json'), JSON.stringify({
    name: '@enterprise/ds-ui',
    version: '1.0.0',
    private: true,
    main: './src/index.ts',
    types: './src/index.ts',
    exports: {
      '.': './src/index.ts',
      './hooks': './src/hooks/useDebounce.ts',
      './utils': './src/utils/cn.ts'
    }
  }, null, 2), false);

  ensureFile(path.join(dsUiDir, 'tsconfig.json'), JSON.stringify({
    extends: '../tsconfig.base.json',
    include: ['src/**/*.ts', 'src/**/*.tsx']
  }, null, 2), false);

  ensureFile(path.join(dsUiDir, 'src/hooks/useDebounce.ts'), `'use client';

import { useEffect, useState } from 'react';

export function useDebounce<T>(value: T, delay = 200): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
}
`, false);

  ensureFile(path.join(dsUiDir, 'src/utils/cn.ts'), `export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}
`, false);

  ensureFile(path.join(dsUiDir, 'src/utils/apiClient.ts'), `export async function apiFetch<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, { headers: { 'Content-Type': 'application/json' }, ...init });
  if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
  return res.json() as Promise<T>;
}
`, false);

  const componentExports = [];
  for (const [name, gen] of Object.entries(COMPONENT_TEMPLATES)) {
    ensureFile(path.join(dsUiDir, 'src/components', `${name}.tsx`), gen(), false);
    componentExports.push(`export * from './components/${name}';`);
  }
  if (fs.existsSync(path.join(dsUiDir, 'src/components/SiteHeader.tsx'))) {
    componentExports.push(`export * from './components/SiteHeader';`);
  }
  if (fs.existsSync(path.join(dsUiDir, 'src/components/SiteFooter.tsx'))) {
    componentExports.push(`export * from './components/SiteFooter';`);
  }
  componentExports.push(`export * from './hooks/useDebounce';`);
  componentExports.push(`export * from './utils/cn';`);
  componentExports.push(`export * from './utils/apiClient';`);
  ensureFile(path.join(dsUiDir, 'src/index.ts'), `${componentExports.join('\n')}\n`, false);

  // 5. Common Multi-Tenant Next.js Runtime Shell (single shared .next build serving any tenant by slug)
  const runtimeDir = path.join(SHARED_DIR, 'runtime');
  ensureFile(path.join(runtimeDir, 'package.json'), JSON.stringify({
    name: '@enterprise/runtime',
    version: '1.0.0',
    private: true,
    scripts: {
      dev: 'next dev -p 3100',
      build: 'next build',
      start: 'next start -p 3100'
    },
    dependencies: {
      '@enterprise/ds-ui': '*'
    }
  }, null, 2), false);

  ensureFile(path.join(runtimeDir, 'next.config.mjs'), `/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@enterprise/ds-ui']
};

export default nextConfig;
`, false);

  ensureFile(path.join(runtimeDir, 'postcss.config.mjs'), `/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {}
  }
};

export default config;
`, false);

  ensureFile(path.join(runtimeDir, 'tsconfig.json'), JSON.stringify({
    extends: '../tsconfig.base.json',
    compilerOptions: {
      plugins: [{ name: 'next' }],
      paths: {
        '@/*': ['./src/*'],
        '@enterprise/ds-ui': ['../ds-ui/src/index.ts']
      }
    },
    include: ['next-env.d.ts', '**/*.ts', '**/*.tsx', '.next/types/**/*.ts'],
    exclude: ['node_modules']
  }, null, 2), false);

  ensureFile(path.join(runtimeDir, 'tailwind.config.ts'), `import type { Config } from 'tailwindcss';
import sharedPreset from '../tailwind.preset';

const config: Config = {
  presets: [sharedPreset],
  content: [
    './src/**/*.{ts,tsx}',
    '../ds-ui/src/**/*.{ts,tsx}',
    '../../tenants/*/src/**/*.{ts,tsx}'
  ]
};

export default config;
`, false);

  ensureFile(path.join(runtimeDir, 'src/app/globals.css'), `@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --ds-brand-primary: ${(globalTokens && globalTokens.brandPrimary) || '#009b4d'};
  --ds-brand-primary-hover: ${(globalTokens && globalTokens.brandPrimaryHover) || '#007a3d'};
  --ds-brand-navy: ${(globalTokens && globalTokens.brandNavy) || '#0d2847'};
  --ds-brand-navy-subtle: ${(globalTokens && globalTokens.brandNavySubtle) || '#eaf0f6'};
  --ds-accent-blue: ${(globalTokens && globalTokens.accentBlue) || '#2563eb'};
  --ds-radius-md: ${(globalTokens && globalTokens.radiusMd) || '8px'};
}
`, false);

  ensureFile(path.join(runtimeDir, 'src/app/layout.tsx'), `import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Multi-Tenant Design System Runtime',
  description: 'Shared Next.js runtime serving tenant configurations from /projects/tenants/*'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">{children}</body>
    </html>
  );
}
`, false);

  ensureFile(path.join(runtimeDir, 'src/app/not-found.tsx'), `import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="max-w-xl mx-auto p-12 text-center space-y-4">
      <h1 className="text-2xl font-extrabold text-slate-900">Tenant or Route Not Found</h1>
      <p className="text-sm text-slate-500">Check the tenant slug or return to the Multi-Tenant Runtime Directory.</p>
      <Link href="/" className="inline-block px-4 py-2 rounded-lg bg-emerald-600 text-white text-sm font-semibold">
        Back to Directory
      </Link>
    </main>
  );
}
`, false);

  ensureFile(path.join(runtimeDir, 'src/app/page.tsx'), `import fs from 'fs';
import path from 'path';
import Link from 'next/link';
import { Card, StatusPill } from '@enterprise/ds-ui';

export const dynamic = 'force-dynamic';

export default function RuntimeDirectoryPage() {
  const tenantsDir = path.resolve(process.cwd(), '../../tenants');
  const slugs = fs.existsSync(tenantsDir) ? fs.readdirSync(tenantsDir) : [];
  return (
    <main className="max-w-5xl mx-auto p-8 space-y-6">
      <h1 className="text-2xl font-extrabold text-[var(--ds-brand-navy)]">Multi-Tenant Runtime Directory</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {slugs.map((slug) => (
          <Link key={slug} href={\`/\${slug}\`}>
            <Card className="hover:shadow-md transition">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900">{slug}</span>
                <StatusPill tone="success" label="Tenant Active" />
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </main>
  );
}
`, false);

  ensureFile(path.join(runtimeDir, 'src/app/[tenant]/[[...slug]]/page.tsx'), `import fs from 'fs';
import path from 'path';
import { notFound } from 'next/navigation';
import { Button, Card, StatusPill } from '@enterprise/ds-ui';

export const dynamic = 'force-dynamic';

export default async function TenantRunnerPage({ params }: { params: Promise<{ tenant: string; slug?: string[] }> }) {
  const { tenant, slug } = await params;
  const cfgPath = path.resolve(process.cwd(), '../../tenants', tenant, 'tenant.config.json');
  if (!fs.existsSync(cfgPath)) notFound();
  const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
  const routePath = '/' + (slug ? slug.join('/') : '');

  return (
    <main className="max-w-5xl mx-auto p-8 space-y-6" style={{
      ['--ds-brand-primary' as string]: cfg.theme?.brandPrimary || '#009b4d',
      ['--ds-brand-navy' as string]: cfg.theme?.brandNavy || '#0d2847'
    }}>
      <Card>
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase text-[var(--ds-brand-primary)]">{cfg.architecture} • {routePath}</p>
            <h1 className="text-2xl font-extrabold text-[var(--ds-brand-navy)] mt-1">{cfg.name}</h1>
            <p className="text-sm text-slate-500 mt-1">{cfg.description}</p>
          </div>
          <StatusPill tone="success" label={cfg.status || 'Active'} />
        </div>
        <div className="mt-4 flex gap-2">
          <Button variant="primary">Tenant Action</Button>
          <Button variant="neutral">Components: {(cfg.components || []).length}</Button>
        </div>
      </Card>
    </main>
  );
}
`, false);
}

function migrateLegacyTenantIfNeeded(slug) {
  const safeSlug = toSafeSlug(slug);
  const legacyDir = path.resolve(PROJECTS_DIR, safeSlug);
  const tenantDir = getProjectDir(safeSlug);
  if (safeSlug !== 'shared' && safeSlug !== 'tenants' && fs.existsSync(legacyDir) && !fs.existsSync(tenantDir)) {
    fs.mkdirSync(TENANTS_DIR, { recursive: true });
    try {
      fs.renameSync(legacyDir, tenantDir);
    } catch {
      fs.cpSync(legacyDir, tenantDir, { recursive: true });
      try {
        fs.rmSync(legacyDir, { recursive: true, force: true });
      } catch {
        // Ignore Windows directory lock; tenantDir copy is ready
      }
    }
  }
}

// ============================================================================
// TENANT-SPECIFIC FILES (Strictly inside projects/tenants/<slug>/)
// ============================================================================
function buildTenantPackageJson(project) {
  return JSON.stringify({
    name: `@tenant/${project.slug}`,
    version: project.version || '0.1.0',
    private: true,
    scripts: {
      dev: 'next dev',
      build: 'next build',
      start: 'next start',
      lint: 'next lint',
      typecheck: 'tsc --noEmit'
    },
    dependencies: {
      '@enterprise/ds-ui': '*'
    }
  }, null, 2);
}

function buildTenantTsConfig() {
  return JSON.stringify({
    extends: '../../shared/tsconfig.base.json',
    compilerOptions: {
      plugins: [{ name: 'next' }],
      paths: {
        '@/*': ['./src/*'],
        '@enterprise/ds-ui': ['../../shared/ds-ui/src/index.ts']
      }
    },
    include: ['next-env.d.ts', '**/*.ts', '**/*.tsx', '.next/types/**/*.ts'],
    exclude: ['node_modules']
  }, null, 2);
}

function buildTenantNextConfig() {
  return `/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@enterprise/ds-ui']
};

export default nextConfig;
`;
}

function buildTenantTailwindConfig() {
  return `import type { Config } from 'tailwindcss';
import sharedPreset from '../../shared/tailwind.preset';

const config: Config = {
  presets: [sharedPreset],
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    '../../shared/ds-ui/src/**/*.{ts,tsx}'
  ]
};

export default config;
`;
}

function resolveShadowCard(shadowStyle) {
  if (shadowStyle === 'flat') return 'none';
  if (shadowStyle === 'elevated') return '0 8px 24px -4px rgba(15, 23, 42, 0.12), 0 3px 8px -2px rgba(15, 23, 42, 0.06)';
  return '0 1px 3px rgba(15, 23, 42, 0.06), 0 1px 2px rgba(15, 23, 42, 0.04)';
}

function buildTenantGlobalsCss(project, globalTokens) {
  const t = { ...(globalTokens || {}), ...(project.theme || {}) };
  const s2 = t.density === 'compact' ? '6px' : t.density === 'comfortable' ? '10px' : '8px';
  const s3 = t.density === 'compact' ? '9px' : t.density === 'comfortable' ? '15px' : '12px';
  const s4 = t.density === 'compact' ? '12px' : t.density === 'comfortable' ? '20px' : '16px';
  const basePx = parseFloat(t.fontBase || '14px') || 14;
  const bodyFont = t.fontFamily || '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  const headingFont = t.fontHeading && t.fontHeading !== 'inherit' ? t.fontHeading : bodyFont;
  return `@tailwind base;
@tailwind components;
@tailwind utilities;

/* Tenant-specific Design System Token Overrides */
:root {
  --ds-brand-primary: ${t.brandPrimary || '#009b4d'};
  --ds-brand-primary-hover: ${t.brandPrimaryHover || '#007a3d'};
  --ds-brand-primary-light: ${t.brandPrimaryLight || '#eaf8f0'};
  --ds-brand-primary-border: ${t.brandPrimaryBorder || '#bbf7d0'};
  --ds-brand-navy: ${t.brandNavy || '#0d2847'};
  --ds-brand-navy-subtle: ${t.brandNavySubtle || '#eaf0f6'};
  --ds-accent-blue: ${t.accentBlue || '#2563eb'};
  --ds-border-focus: ${t.borderFocus || t.brandPrimary || '#009b4d'};
  --ds-bg-page: ${t.bgPage || '#f8fafc'};
  --ds-bg-surface: ${t.bgSurface || '#ffffff'};
  --ds-bg-subtle: ${t.bgSubtle || '#f1f5f9'};
  --ds-border-default: ${t.borderDefault || '#e2e8f0'};
  --ds-text-main: ${t.textMain || '#0f172a'};
  --ds-text-muted: ${t.textMuted || '#64748b'};
  --ds-state-success: ${t.stateSuccess || '#16a34a'};
  --ds-state-warning: ${t.stateWarning || '#d97706'};
  --ds-state-danger: ${t.stateDanger || '#dc2626'};
  --ds-state-info: ${t.stateInfo || '#0284c7'};
  --ds-font-family: ${bodyFont};
  --ds-font-heading: ${headingFont};
  --ds-font-mono: ${t.fontMono || 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace'};
  --ds-font-size-xs: ${Math.round(basePx * 0.785)}px;
  --ds-font-size-sm: ${Number((basePx * 0.89).toFixed(1))}px;
  --ds-font-size-base: ${t.fontBase || '14px'};
  --ds-font-size-md: ${Math.round(basePx * 1.14)}px;
  --ds-font-size-lg: ${Math.round(basePx * 1.285)}px;
  --ds-font-size-xl: ${Math.round(basePx * 1.57)}px;
  --ds-font-size-2xl: ${Math.round(basePx * 2)}px;
  --ds-line-height-base: ${t.lineHeightBase || '1.5'};
  --ds-letter-spacing-heading: ${t.letterSpacingHeading || '-0.02em'};
  --ds-radius-md: ${t.radiusMd || '8px'};
  --ds-radius-lg: ${t.radiusLg || '12px'};
  --ds-shadow-card: ${resolveShadowCard(t.shadowStyle)};
  --ds-space-2: ${s2};
  --ds-space-3: ${s3};
  --ds-space-4: ${s4};
}

body {
  background-color: var(--ds-bg-page);
  color: var(--ds-text-main);
  font-family: var(--ds-font-family);
  font-size: var(--ds-font-size-base);
  line-height: var(--ds-line-height-base);
}
`;
}

function buildTenantConfigJson(project) {
  return JSON.stringify({
    id: project.id,
    name: project.name,
    slug: project.slug,
    description: project.description,
    owner: project.owner,
    architecture: normalizeArchitecture(project.architecture),
    router: project.router || 'App Router',
    status: project.status || 'Active',
    version: project.version || '0.1.0',
    complianceScore: project.complianceScore ?? 95,
    headerTemplate: project.headerTemplate || 'random',
    footerTemplate: project.footerTemplate || 'random',
    sidebarTemplate: project.sidebarTemplate || 'classic-card',
    rightSidebarTemplate: project.rightSidebarTemplate || 'none',
    sidebarPosition: ['left', 'right', 'both'].includes(project.sidebarPosition) ? project.sidebarPosition : 'left',
    brandingEnabled: project.brandingEnabled !== false,
    sections: Array.isArray(project.sections) ? project.sections : [],
    routeSections: (project.routeSections && typeof project.routeSections === 'object') ? project.routeSections : {},
    routeLayouts: (project.routeLayouts && typeof project.routeLayouts === 'object') ? project.routeLayouts : {},
    components: project.components || [],
    routes: project.routes || ['/'],
    menuMeta: (project.menuMeta && typeof project.menuMeta === 'object') ? project.menuMeta : {},
    logoUrl: project.logoUrl || '',
    faviconUrl: project.faviconUrl || '',
    punchline: project.punchline || '',
    businessType: project.businessType || '',
    domain: project.domain || '',
    contact: (project.contact && typeof project.contact === 'object') ? project.contact : {},
    theme: project.theme || {}
  }, null, 2);
}

function buildLayoutTsx(project) {
  return `import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '${project.name.replace(/'/g, "\\'")}',
  description: '${(project.description || 'Multi-Tenant Next.js Application').replace(/'/g, "\\'")}'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
`;
}

function buildHomePageTsx(project) {
  const arch = normalizeArchitecture(project.architecture);
  const routes = Array.isArray(project.routes) && project.routes.length ? project.routes : ['/'];
  const headerTpl = project.headerTemplate || 'random';
  const footerTpl = project.footerTemplate || 'random';

  return `import React from 'react';
import { Button, SiteFooter, SiteHeader, StatusPill } from '@enterprise/ds-ui';
import tenantConfig from '../../tenant.config.json';

export default function HomePage() {
  const routes = ${JSON.stringify(routes)};
  return (
    <div className="min-h-screen flex flex-col bg-[var(--ds-bg-page)]">
      <SiteHeader tenant={tenantConfig} templateId="${headerTpl}" activeRoute="/" />
      <main className="flex-1 max-w-6xl w-full mx-auto p-8 space-y-6">
        <section className="rounded-2xl p-8 text-white bg-[var(--ds-brand-navy)] shadow-lg">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div>
              <p className="text-xs uppercase tracking-widest text-emerald-300 font-bold">
                MULTI-TENANT • ${arch.toUpperCase()} • ${project.router}
              </p>
              <h1 className="text-3xl font-extrabold mt-1">{tenantConfig.name}</h1>
              <p className="text-slate-300 mt-2 max-w-2xl">{tenantConfig.description}</p>
            </div>
            <StatusPill tone="success" label={tenantConfig.status || 'Active'} />
          </div>
          <div className="mt-6 flex gap-3">
            <Button variant="primary">Primary Action</Button>
            <Button variant="neutral">Tenant Routes ({routes.length})</Button>
          </div>
        </section>
      </main>
      <SiteFooter tenant={tenantConfig} templateId="${footerTpl}" />
    </div>
  );
}
`;
}

function buildRoutePageTsx(project, routePath, title) {
  const arch = normalizeArchitecture(project.architecture);
  const headerTpl = project.headerTemplate || 'random';
  const footerTpl = project.footerTemplate || 'random';
  const isAppRouter = project.router !== 'Pages Router';
  const cleanSegments = routePath.replace(/^\/+|\/+$/g, '').split('/').filter(Boolean);
  const depthUp = isAppRouter ? cleanSegments.length + 2 : cleanSegments.length + 1;
  const configImportPath = `${'../'.repeat(depthUp)}tenant.config.json`;
  const componentName = routePath
    .replace(/[^a-zA-Z0-9]+/g, ' ')
    .trim()
    .split(/\s+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join('') || 'Custom';

  return `import React from 'react';
import { Button, SiteFooter, SiteHeader, StatusPill } from '@enterprise/ds-ui';
import tenantConfig from '${configImportPath}';

export default function ${componentName}Page() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--ds-bg-page)]">
      <SiteHeader tenant={tenantConfig} templateId="${headerTpl}" activeRoute="${routePath}" />
      <section className="flex-1 max-w-5xl w-full mx-auto p-8 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--ds-brand-primary)]">{tenantConfig.name}</p>
            <h1 className="text-2xl font-extrabold text-[var(--ds-brand-navy)]">${title || componentName}</h1>
          </div>
          <StatusPill tone="info" label="${routePath}" />
        </div>
        <div className="p-6 rounded-xl border border-slate-200 bg-white shadow-sm">
          <p className="text-sm text-slate-600 mb-4">Tenant-specific ${arch} route for <code>${routePath}</code> using shared <code>@enterprise/ds-ui</code>.</p>
          <Button variant="primary">Save Changes</Button>
        </div>
      </section>
      <SiteFooter tenant={tenantConfig} templateId="${footerTpl}" />
    </div>
  );
}
`;
}

function scaffoldTenantArchitectureFiles(projectDir, architecture, project) {
  if (architecture === 'layer-based') {
    ensureFile(path.join(projectDir, 'src/components/TenantHero.tsx'), `import React from 'react';\nimport { Card } from '@enterprise/ds-ui';\n\nexport function TenantHero() {\n  return <Card><h2 className="font-bold">${project.name}</h2></Card>;\n}\n`, false);
    ensureFile(path.join(projectDir, 'src/hooks/useTenantState.ts'), `import { useState } from 'react';\nexport function useTenantState() {\n  return useState('${project.slug}');\n}\n`, false);
    ensureFile(path.join(projectDir, 'src/services/tenantApi.ts'), `import { apiFetch } from '@enterprise/ds-ui';\nexport const fetchTenantData = () => apiFetch('/api/projects/${project.slug}');\n`, false);
    ensureFile(path.join(projectDir, 'src/types/tenant.types.ts'), `export interface TenantEntity {\n  id: string;\n  tenantSlug: '${project.slug}';\n}\n`, false);
  } else if (architecture === 'feature-based') {
    ensureFile(path.join(projectDir, 'src/features/overview/components/OverviewSummary.tsx'), `import React from 'react';\nimport { Card } from '@enterprise/ds-ui';\n\nexport function OverviewSummary() {\n  return <Card>Feature-Based Tenant Overview (${project.name})</Card>;\n}\n`, false);
    ensureFile(path.join(projectDir, 'src/features/overview/hooks/useOverviewData.ts'), `export function useOverviewData() {\n  return { ready: true, tenant: '${project.slug}' };\n}\n`, false);
    ensureFile(path.join(projectDir, 'src/features/overview/services/overviewApi.ts'), `import { apiFetch } from '@enterprise/ds-ui';\nexport const fetchOverviewSummary = () => apiFetch('/api/projects/${project.slug}');\n`, false);
    ensureFile(path.join(projectDir, 'src/features/overview/types/overview.types.ts'), `export interface OverviewMetric {\n  id: string;\n  label: string;\n  value: number;\n}\n`, false);
    ensureFile(path.join(projectDir, 'src/features/overview/index.ts'), `export * from './components/OverviewSummary';\nexport * from './hooks/useOverviewData';\nexport * from './types/overview.types';\n`, false);
  } else {
    ensureFile(path.join(projectDir, 'src/features/workspace/components/WorkspacePanel.tsx'), `import React from 'react';\nimport { Card } from '@enterprise/ds-ui';\n\nexport function WorkspacePanel() {\n  return <Card>Hybrid Tenant Workspace (${project.name})</Card>;\n}\n`, false);
    ensureFile(path.join(projectDir, 'src/features/workspace/types.ts'), `export interface WorkspaceRecord {\n  id: string;\n  tenant: '${project.slug}';\n  status: 'Active' | 'Draft';\n}\n`, false);
    ensureFile(path.join(projectDir, 'src/features/workspace/index.ts'), `export * from './components/WorkspacePanel';\nexport * from './types';\n`, false);
  }
}

function scaffoldProjectToDisk(project, globalTokens, options = {}) {
  const { overwriteConfig = true, overwritePages = false } = options;
  ensureSharedWorkspace(globalTokens);
  migrateLegacyTenantIfNeeded(project.slug);

  const projectDir = getProjectDir(project.slug);
  fs.mkdirSync(projectDir, { recursive: true });

  const arch = normalizeArchitecture(project.architecture);
  const isAppRouter = project.router !== 'Pages Router';

  // Project-specific manifests extending shared workspace configs
  ensureFile(path.join(projectDir, 'package.json'), buildTenantPackageJson(project), overwriteConfig);
  ensureFile(path.join(projectDir, 'tsconfig.json'), buildTenantTsConfig(), overwriteConfig);
  ensureFile(path.join(projectDir, 'next.config.mjs'), buildTenantNextConfig(), overwriteConfig);
  ensureFile(path.join(projectDir, 'postcss.config.mjs'), `/** @type {import('postcss-load-config').Config} */\nconst config = {\n  plugins: {\n    tailwindcss: {},\n    autoprefixer: {}\n  }\n};\n\nexport default config;\n`, overwriteConfig);
  ensureFile(path.join(projectDir, 'tailwind.config.ts'), buildTenantTailwindConfig(), overwriteConfig);
  ensureFile(path.join(projectDir, 'tenant.config.json'), buildTenantConfigJson(project), overwriteConfig);

  scaffoldTenantArchitectureFiles(projectDir, arch, project);

  if (isAppRouter) {
    ensureFile(path.join(projectDir, 'src/app/globals.css'), buildTenantGlobalsCss(project, globalTokens), overwriteConfig);
    ensureFile(path.join(projectDir, 'src/app/layout.tsx'), buildLayoutTsx(project), overwritePages);
    ensureFile(path.join(projectDir, 'src/app/page.tsx'), buildHomePageTsx(project), overwritePages);

    const routes = Array.isArray(project.routes) ? project.routes : ['/'];
    for (const r of routes) {
      if (r === '/' || !r) continue;
      const cleanRoute = r.replace(/^\/+|\/+$/g, '').replace(/[^a-zA-Z0-9/_-]/g, '');
      if (!cleanRoute) continue;
      ensureFile(
        path.join(projectDir, 'src/app', cleanRoute, 'page.tsx'),
        buildRoutePageTsx(project, `/${cleanRoute}`, cleanRoute),
        false
      );
    }
  } else {
    ensureFile(path.join(projectDir, 'src/styles/globals.css'), buildTenantGlobalsCss(project, globalTokens), overwriteConfig);
    ensureFile(path.join(projectDir, 'src/pages/index.tsx'), buildHomePageTsx(project), overwritePages);

    const routes = Array.isArray(project.routes) ? project.routes : ['/'];
    for (const r of routes) {
      if (r === '/' || !r) continue;
      const cleanRoute = r.replace(/^\/+|\/+$/g, '').replace(/[^a-zA-Z0-9/_-]/g, '');
      if (!cleanRoute) continue;
      ensureFile(
        path.join(projectDir, 'src/pages', `${cleanRoute}.tsx`),
        buildRoutePageTsx(project, `/${cleanRoute}`, cleanRoute),
        false
      );
    }
  }

  return listProjectFiles(project);
}

function walkFiles(baseDir) {
  if (!fs.existsSync(baseDir)) return [];
  const results = [];
  function walk(dir) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.name === 'node_modules' || entry.name === '.next') continue;
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(fullPath);
      else {
        const stat = fs.statSync(fullPath);
        results.push({
          path: path.relative(baseDir, fullPath).replace(/\\/g, '/'),
          size: stat.size,
          updatedAt: stat.mtime.toISOString()
        });
      }
    }
  }
  walk(baseDir);
  return results.sort((a, b) => a.path.localeCompare(b.path));
}

function listProjectFiles(project) {
  return walkFiles(getProjectDir(project.slug));
}

function readProjectFile(project, relPath) {
  const { target, relPath: cleanRel } = resolveInsideDir(getProjectDir(project.slug), relPath);
  if (!fs.existsSync(target) || fs.statSync(target).isDirectory()) {
    throw new Error(`File not found: ${cleanRel}`);
  }
  return { path: cleanRel, content: fs.readFileSync(target, 'utf8') };
}

function writeProjectFile(project, relPath, content) {
  const { target, relPath: cleanRel } = resolveInsideDir(getProjectDir(project.slug), relPath);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, String(content ?? ''), 'utf8');
  return { path: cleanRel, size: Buffer.byteLength(String(content ?? ''), 'utf8') };
}

function deleteProjectFile(project, relPath) {
  const { target, relPath: cleanRel } = resolveInsideDir(getProjectDir(project.slug), relPath);
  if (!fs.existsSync(target)) {
    throw new Error(`File not found: ${cleanRel}`);
  }
  fs.unlinkSync(target);
  return { deleted: cleanRel };
}

function createProjectRoute(project, routePath, title) {
  const clean = String(routePath || '')
    .trim()
    .replace(/^\/+|\/+$/g, '')
    .replace(/[^a-zA-Z0-9/_-]/g, '');
  if (!clean) throw new Error('Valid route path (e.g. dashboard or settings/profile) is required.');

  const isAppRouter = project.router !== 'Pages Router';
  const relFile = isAppRouter ? `src/app/${clean}/page.tsx` : `src/pages/${clean}.tsx`;
  const code = buildRoutePageTsx(project, `/${clean}`, title || clean);
  writeProjectFile(project, relFile, code);

  return { route: `/${clean}`, file: relFile, content: code };
}

// Deletes the page file that createProjectRoute writes for a route, then removes any folders
// left empty (stopping at src/app or src/pages). Only that page's file is deleted, so nested
// routes such as /a/b survive when /a is deleted.
function deleteProjectRoute(project, routePath) {
  const clean = String(routePath || '')
    .trim()
    .replace(/^\/+|\/+$/g, '')
    .replace(/[^a-zA-Z0-9/_-]/g, '');
  if (!clean) throw new Error('The home page (/) cannot be deleted.');

  const projectDir = getProjectDir(project.slug);
  const isAppRouter = project.router !== 'Pages Router';
  const rootRel = isAppRouter ? 'src/app' : 'src/pages';
  const stopDir = path.join(projectDir, rootRel);
  const candidates = isAppRouter
    ? [`src/app/${clean}/page.tsx`]
    : [`src/pages/${clean}.tsx`, `src/pages/${clean}/index.tsx`];

  const deleted = [];
  for (const rel of candidates) {
    const { target, relPath } = resolveInsideDir(projectDir, rel);
    if (!fs.existsSync(target)) continue;
    fs.unlinkSync(target);
    deleted.push(relPath);
    let dir = path.dirname(target);
    while (dir.startsWith(stopDir + path.sep) && fs.existsSync(dir) && fs.readdirSync(dir).length === 0) {
      fs.rmdirSync(dir);
      dir = path.dirname(dir);
    }
  }
  return { route: `/${clean}`, deleted };
}

function deleteProjectFromDisk(project) {
  const safeSlug = toSafeSlug(project.slug);
  const removedPaths = [];
  const tenantDir = getProjectDir(safeSlug);
  if (fs.existsSync(tenantDir)) {
    fs.rmSync(tenantDir, { recursive: true, force: true });
    removedPaths.push(`/projects/tenants/${safeSlug}`);
  }
  const legacyDir = path.resolve(PROJECTS_DIR, safeSlug);
  if (safeSlug !== 'shared' && safeSlug !== 'tenants' && fs.existsSync(legacyDir)) {
    fs.rmSync(legacyDir, { recursive: true, force: true });
    removedPaths.push(`/projects/${safeSlug}`);
  }
  const workspaceScopeDir = path.join(PROJECTS_DIR, 'node_modules', '@tenant');
  const workspaceLink = path.join(workspaceScopeDir, safeSlug);
  if (fs.existsSync(workspaceLink)) {
    fs.rmSync(workspaceLink, { recursive: true, force: true });
    removedPaths.push(`/projects/node_modules/@tenant/${safeSlug}`);
  }
  try {
    if (fs.existsSync(workspaceScopeDir) && fs.readdirSync(workspaceScopeDir).length === 0) {
      fs.rmdirSync(workspaceScopeDir);
    }
  } catch {
    // ignore cleanup error if scope dir is locked
  }
  return { removed: removedPaths.length > 0, removedPaths };
}

function listSharedFiles() {
  ensureSharedWorkspace();
  return walkFiles(SHARED_DIR);
}

function readSharedFile(relPath) {
  ensureSharedWorkspace();
  const { target, relPath: cleanRel } = resolveInsideDir(SHARED_DIR, relPath);
  if (!fs.existsSync(target) || fs.statSync(target).isDirectory()) {
    throw new Error(`Shared file not found: ${cleanRel}`);
  }
  return { path: cleanRel, content: fs.readFileSync(target, 'utf8') };
}

function writeSharedFile(relPath, content) {
  ensureSharedWorkspace();
  const { target, relPath: cleanRel } = resolveInsideDir(SHARED_DIR, relPath);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, String(content ?? ''), 'utf8');
  return { path: cleanRel, size: Buffer.byteLength(String(content ?? ''), 'utf8') };
}

function getWorkspaceSummary() {
  ensureSharedWorkspace();
  const sharedFiles = walkFiles(SHARED_DIR);
  const tenants = fs.existsSync(TENANTS_DIR) ? fs.readdirSync(TENANTS_DIR) : [];
  return {
    workspaceRoot: '/projects',
    sharedNodeModules: '/projects/node_modules',
    sharedCorePath: '/projects/shared/ds-ui',
    sharedRuntimePath: '/projects/shared/runtime',
    tenantsRoot: '/projects/tenants',
    sharedFileCount: sharedFiles.length,
    tenantFolders: tenants
  };
}

// ============================================================================
// TENANT TEAM MEMBERS (data/members.json inside each tenant folder)
// Written only by project creation / explicit member edits — never by
// scaffoldProjectToDisk, so re-scaffolding or randomizing layout keeps team data.
// ============================================================================
const MEMBER_STATUSES = ['Active', 'In Review', 'Inactive'];
const MAX_MEMBERS = 200;

function normalizeMembers(input) {
  if (!Array.isArray(input)) return [];
  return input
    .slice(0, MAX_MEMBERS)
    .map((m, idx) => ({
      id: String(m?.id || `USR-${101 + idx}`).trim().slice(0, 32),
      member: String(m?.member || '').trim().slice(0, 120),
      role: String(m?.role || '').trim().slice(0, 120),
      module: String(m?.module || '').trim().slice(0, 120),
      status: MEMBER_STATUSES.includes(m?.status) ? m.status : 'Active'
    }))
    .filter((m) => m.member);
}

function writeTenantMembers(slug, members) {
  const dataDir = path.join(getProjectDir(slug), 'data');
  fs.mkdirSync(dataDir, { recursive: true });
  const normalized = normalizeMembers(members);
  fs.writeFileSync(path.join(dataDir, 'members.json'), JSON.stringify({ members: normalized }, null, 2), 'utf8');
  return normalized;
}

module.exports = {
  PROJECTS_DIR,
  SHARED_DIR,
  TENANTS_DIR,
  VALID_ARCHITECTURES,
  normalizeArchitecture,
  toSafeSlug,
  getProjectDir,
  ensureSharedWorkspace,
  migrateLegacyTenantIfNeeded,
  scaffoldProjectToDisk,
  normalizeMembers,
  writeTenantMembers,
  listProjectFiles,
  readProjectFile,
  writeProjectFile,
  deleteProjectFile,
  createProjectRoute,
  deleteProjectRoute,
  deleteProjectFromDisk,
  listSharedFiles,
  readSharedFile,
  writeSharedFile,
  getWorkspaceSummary
};
