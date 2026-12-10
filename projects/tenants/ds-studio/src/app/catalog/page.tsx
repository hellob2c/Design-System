'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Code2, Package } from 'lucide-react';
import { CATALOG_REGISTRY, type ComponentCategory } from './registry';

const CATEGORIES: { id: 'all' | ComponentCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'forms-inputs', label: 'Forms & Inputs' },
  { id: 'actions-controls', label: 'Actions & Controls' },
  { id: 'content-display', label: 'Content & Display' },
  { id: 'feedback-status', label: 'Feedback & Status' },
  { id: 'navigation', label: 'Navigation' },
  { id: 'data-layout', label: 'Data & Layout' },
  { id: 'typography', label: 'Typography' },
  { id: 'charts', label: 'Charts' },
  { id: 'media', label: 'Media' },
  { id: 'effects', label: 'Effects' },
  { id: 'domain', label: 'Domain' },
];

function LazyPreview({ Preview, name }: { Preview: React.ComponentType; name: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="w-full flex items-center justify-center min-h-[56px]">
      {visible ? (
        <CardErrorBoundary name={name}>
          <React.Suspense fallback={<div className="text-xs text-slate-400">Loading...</div>}>
            <Preview />
          </React.Suspense>
        </CardErrorBoundary>
      ) : (
        <div className="text-xs text-slate-400">Scroll to preview</div>
      )}
    </div>
  );
}

class CardErrorBoundary extends React.Component<
  { children: React.ReactNode; name: string },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; name: string }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="text-xs text-amber-600 bg-amber-50 border border-amber-200 rounded-md px-3 py-2">
          Preview unavailable for {this.props.name}
        </div>
      );
    }
    return this.props.children;
  }
}

export default function CatalogPage() {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | ComponentCategory>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target?.isContentEditable) {
        return;
      }
      if (e.key.length === 1) {
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CATALOG_REGISTRY.filter((item) => {
      const matchesCat = selectedCategory === 'all' || item.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [query, selectedCategory]);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto max-w-7xl px-6 py-4 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-xl font-semibold tracking-tight">
              Enterprise UI Component Catalog
            </h1>
            <p className="text-sm text-slate-500">
              {filtered.length} of {CATALOG_REGISTRY.length} components
            </p>
          </div>
          <div className="w-full md:w-96">
            <input
              ref={searchInputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Start typing anywhere to search..."
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm outline-none focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
            />
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-6 pb-3 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                  active
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-8">
        {filtered.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center text-sm text-slate-500">
            No components matched &ldquo;{query}&rdquo;.
          </div>
        ) : (
          <div className="columns-1 gap-4 space-y-4 sm:columns-2 lg:columns-3 xl:columns-5">
            {filtered.map((item) => {
              const Preview = item.Preview;
              const importCopied = copiedId === `${item.id}-import`;
              const jsxCopied = copiedId === `${item.id}-jsx`;
              return (
                <div
                  key={item.id}
                  className="group break-inside-avoid flex flex-col rounded-2xl border border-slate-200/80 bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-lg overflow-hidden"
                >
                  <div className="flex items-center justify-between gap-2 px-4 py-3 bg-white">
                    <div className="flex min-w-0 items-center gap-2">
                      <h2 className="truncate text-sm font-semibold tracking-tight text-slate-800">
                        {item.name}
                      </h2>
                      <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-slate-500">
                        {item.category}
                      </span>
                    </div>

                    <div className="flex shrink-0 items-center gap-1 opacity-75 transition-opacity group-hover:opacity-100">
                      <button
                        type="button"
                        title={importCopied ? 'Copied Import!' : 'Copy Import'}
                        aria-label="Copy Import"
                        onClick={() => handleCopy(`${item.id}-import`, item.importPath)}
                        className={`inline-flex h-7 w-7 items-center justify-center rounded-lg transition-colors ${
                          importCopied
                            ? 'bg-emerald-50 text-emerald-600'
                            : 'text-slate-400 hover:bg-slate-100 hover:text-slate-800'
                        }`}
                      >
                        {importCopied ? <Check className="h-3.5 w-3.5" /> : <Package className="h-3.5 w-3.5" />}
                      </button>
                      <button
                        type="button"
                        title={jsxCopied ? 'Copied JSX!' : 'Copy JSX'}
                        aria-label="Copy JSX"
                        onClick={() => handleCopy(`${item.id}-jsx`, item.usageSnippet)}
                        className={`inline-flex h-7 w-7 items-center justify-center rounded-lg transition-colors ${
                          jsxCopied
                            ? 'bg-emerald-50 text-emerald-600'
                            : 'text-slate-400 hover:bg-slate-100 hover:text-slate-800'
                        }`}
                      >
                        {jsxCopied ? <Check className="h-3.5 w-3.5" /> : <Code2 className="h-3.5 w-3.5" />}
                      </button>
                    </div>
                  </div>

                  <div className="mx-2.5 mb-2.5 flex items-center justify-center rounded-xl bg-slate-100/75 p-4 transition-colors group-hover:bg-slate-100">
                    <LazyPreview Preview={Preview} name={item.name} />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
