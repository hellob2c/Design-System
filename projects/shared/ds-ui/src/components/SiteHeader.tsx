'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Button } from './Button';
import { StatusPill } from './StatusPill';
import { buildMenuNodes } from '../utils/menu';

export interface TenantLayoutData {
  id?: string;
  name: string;
  slug: string;
  description?: string;
  owner?: string;
  architecture?: string;
  router?: string;
  status?: string;
  version?: string;
  complianceScore?: number;
  routes?: string[];
  logoUrl?: string;
  menuMeta?: Record<string, any>;
  headerTemplate?: string;
  footerTemplate?: string;
  sidebarTemplate?: string;
  theme?: {
    brandPrimary?: string;
    brandPrimaryHover?: string;
    brandPrimaryLight?: string;
    brandPrimaryBorder?: string;
    brandNavy?: string;
    brandNavySubtle?: string;
    accentBlue?: string;
    borderFocus?: string;
    bgPage?: string;
    bgSurface?: string;
    bgSubtle?: string;
    borderDefault?: string;
    textMain?: string;
    textMuted?: string;
    stateSuccess?: string;
    stateWarning?: string;
    stateDanger?: string;
    stateInfo?: string;
    fontFamily?: string;
    fontHeading?: string;
    fontMono?: string;
    fontBase?: string;
    lineHeightBase?: string;
    letterSpacingHeading?: string;
    radiusMd?: string;
    radiusLg?: string;
    shadowStyle?: string;
    density?: string;
  };
}

export interface TenantDirectoryItem {
  slug: string;
  name: string;
  primaryColor: string;
}

export const HEADER_TEMPLATE_CATALOG = [
  { id: 'frosted-enterprise', name: 'Frosted Enterprise Bar', badge: 'Sticky Glass' },
  { id: 'centered-brand', name: 'Centered Brand & Split Nav', badge: 'Balanced' },
  { id: 'command-navy', name: 'Dark Navy Command Header', badge: 'High Contrast' },
  { id: 'announcement-banner', name: 'Announcement Strip + Nav', badge: 'Product Launch' },
  { id: 'floating-pill-dock', name: 'Floating Pill Dock', badge: 'Modern SaaS' },
  { id: 'editorial-masthead', name: 'Editorial Stacked Masthead', badge: '2-Row Classic' },
  { id: 'clean-app-bar', name: 'Clean App Bar (User Pill)', badge: 'Minimal App' }
] as const;

export type HeaderTemplateId = (typeof HEADER_TEMPLATE_CATALOG)[number]['id'] | 'random';

export function formatTenantRouteLabel(route: string): string {
  if (!route || route === '/') return 'Home';
  return route
    .replace(/^\/+/, '')
    .split(/[\/_-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function getInitials(name: string): string {
  return (
    String(name || 'DS')
      .trim()
      .split(/\s+/)
      .map((p) => p[0] || '')
      .join('')
      .slice(0, 2)
      .toUpperCase() || 'DS'
  );
}

function getStatusTone(status?: string): 'success' | 'warning' | 'danger' | 'info' {
  if (status === 'Active') return 'success';
  if (status === 'In Review') return 'warning';
  if (status === 'Archived') return 'danger';
  return 'info';
}

function hashSlugToIndex(slug: string, len: number): number {
  let h = 0;
  for (let i = 0; i < slug.length; i++) {
    h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  }
  return h % len;
}

export interface SiteHeaderProps {
  tenant: TenantLayoutData;
  templateId?: string;
  activeRoute?: string;
  allTenants?: TenantDirectoryItem[];
  baseHrefPrefix?: string;
  randomRollKey?: number;
  onQuickAction?: () => void;
  onInspectSpecs?: () => void;
  onTemplateResolved?: (resolvedId: string) => void;
}

export function SiteHeader({
  tenant,
  templateId = 'random',
  activeRoute = '/',
  allTenants = [],
  baseHrefPrefix,
  randomRollKey = 0,
  onQuickAction,
  onInspectSpecs,
  onTemplateResolved
}: SiteHeaderProps) {
  const validIds = useMemo(() => HEADER_TEMPLATE_CATALOG.map((t) => t.id), []);
  const deterministicInitial = useMemo(() => {
    if (templateId && templateId !== 'random' && validIds.includes(templateId as any)) {
      return templateId;
    }
    return validIds[hashSlugToIndex(tenant.slug || tenant.name || 'tenant', validIds.length)];
  }, [templateId, tenant.slug, tenant.name, validIds]);

  const [resolvedId, setResolvedId] = useState<string>(deterministicInitial);

  useEffect(() => {
    if (templateId && templateId !== 'random' && validIds.includes(templateId as any)) {
      setResolvedId(templateId);
      onTemplateResolved?.(templateId);
      return;
    }
    const pool = validIds.filter((id) => id !== resolvedId);
    const source = pool.length > 0 && randomRollKey > 0 ? pool : validIds;
    const picked = source[Math.floor(Math.random() * source.length)];
    setResolvedId(picked);
    onTemplateResolved?.(picked);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [templateId, randomRollKey, tenant.slug]);

  const primary = tenant.theme?.brandPrimary || '#009b4d';
  const navy = tenant.theme?.brandNavy || '#0d2847';
  const radius = tenant.theme?.radiusMd || '8px';
  const rawRoutes = Array.isArray(tenant.routes) && tenant.routes.length > 0 ? tenant.routes : ['/'];
  const menuMeta = tenant.menuMeta || {};
  const routes = rawRoutes.filter((r) => {
    const m = menuMeta[r] || {};
    const vis = m.visibility || 'both';
    if (vis === 'hidden') return false;
    if (m.header !== undefined) return Boolean(m.header);
    return vis === 'both' || vis === 'header' || vis === 'all';
  });
  const logoUrl = tenant.logoUrl || (tenant.slug === 'hellob2c' ? '/tenants/hellob2c/logo-sm.png' : `/tenants/${tenant.slug}/logo-sm.svg`);
  const initials = getInitials(tenant.name);
  const owner = tenant.owner || 'Platform Team';
  const version = tenant.version || '1.0.0';
  const status = tenant.status || 'Active';
  const arch = tenant.architecture || 'hybrid';
  const router = tenant.router || 'App Router';
  const prefix = baseHrefPrefix !== undefined ? baseHrefPrefix : `/${tenant.slug}`;

  const routeHref = (r: string) => (r === '/' ? prefix || '/' : `${prefix}${r}`);

  const renderNavLinks = (variant: 'pill' | 'underline' | 'solid' | 'ghost') => {
    const nodes = buildMenuNodes(menuMeta, rawRoutes, 'header', formatTenantRouteLabel);

    return nodes.map((node) => {
      if (node.type === 'group') {
        if (node.children.length === 0) return null;
        return (
          <div key={node.key} className="relative group">
            <button
              type="button"
              className="px-3 py-1.5 text-xs font-semibold text-slate-700 hover:text-slate-900 rounded-lg hover:bg-slate-100 inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
            >
              <span>{node.label}</span>
              <span className="text-[10px] opacity-60">▾</span>
            </button>
            <div className="hidden group-hover:block absolute left-0 top-full pt-1 z-50 min-w-[160px]">
              <div className="rounded-xl border border-slate-200 bg-white shadow-lg py-1.5 px-1 space-y-0.5">
                {node.children.map((ch) => (
                  <a
                    key={ch.route}
                    href={routeHref(ch.route)}
                    className={`flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                      activeRoute === ch.route ? 'bg-slate-100 text-slate-900 font-bold' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <span>{ch.label}</span>
                    {ch.badge && <span className="px-1.5 py-0.5 rounded bg-slate-100 text-[9px] font-bold text-slate-600">{ch.badge}</span>}
                  </a>
                ))}
              </div>
            </div>
          </div>
        );
      }

      const r = node.route;
      const active = activeRoute === r;
      const label = node.label;
      if (variant === 'underline') {
        return (
          <a
            key={r}
            href={routeHref(r)}
            className={`py-2.5 text-xs font-bold border-b-2 transition whitespace-nowrap inline-flex items-center gap-1 ${
              active ? 'text-[var(--ds-brand-navy)]' : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
            style={active ? { borderColor: primary, color: navy } : undefined}
          >
            <span>{label}</span>
            {node.badge && <span className="px-1.5 py-0.5 rounded bg-slate-100 text-[9px] font-bold text-slate-600">{node.badge}</span>}
          </a>
        );
      }
      if (variant === 'pill') {
        return (
          <a
            key={r}
            href={routeHref(r)}
            className={`px-3 py-1 rounded-full text-xs font-semibold transition whitespace-nowrap inline-flex items-center gap-1 ${
              active ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <span>{label}</span>
            {node.badge && <span className="px-1.5 py-0.5 rounded bg-slate-100 text-[9px] font-bold text-slate-600">{node.badge}</span>}
          </a>
        );
      }
      if (variant === 'solid') {
        return (
          <a
            key={r}
            href={routeHref(r)}
            className={`px-3 py-1.5 text-xs font-semibold transition whitespace-nowrap inline-flex items-center gap-1 ${
              active ? 'text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'
            }`}
            style={{
              borderRadius: radius,
              ...(active ? { backgroundColor: primary } : {})
            }}
          >
            <span>{label}</span>
            {node.badge && <span className="px-1.5 py-0.5 rounded bg-white/20 text-[9px] font-bold">{node.badge}</span>}
          </a>
        );
      }
      return (
        <a
          key={r}
          href={routeHref(r)}
          className={`px-3 py-1.5 text-xs font-semibold transition whitespace-nowrap inline-flex items-center gap-1 ${
            active ? 'font-bold' : 'text-slate-600 hover:text-slate-900'
          }`}
          style={{
            borderRadius: radius,
            ...(active ? { backgroundColor: `${primary}18`, color: primary } : {})
          }}
        >
          <span>{label}</span>
          {node.badge && <span className="px-1.5 py-0.5 rounded bg-slate-100 text-[9px] font-bold text-slate-600">{node.badge}</span>}
        </a>
      );
    });
  };

  if (resolvedId === 'centered-brand') {
    return (
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 min-h-16 py-2 grid grid-cols-1 md:grid-cols-3 items-center gap-3">
          <nav className="flex items-center gap-1.5 flex-wrap">{renderNavLinks('ghost')}</nav>
          <a href={routeHref('/')} className="flex items-center justify-start md:justify-center gap-2.5">
            {logoUrl ? (
              <img src={logoUrl} alt={tenant.name} className="h-9 w-auto object-contain" />
            ) : (
              <>
                <span
                  className="w-9 h-9 rounded-full text-white flex items-center justify-center font-extrabold text-xs shadow-sm shrink-0"
                  style={{ backgroundColor: navy }}
                >
                  {initials}
                </span>
                <div className="text-left md:text-center">
                  <div className="font-extrabold text-sm leading-tight" style={{ color: navy }}>
                    {tenant.name}
                  </div>
                  <div className="text-[11px] text-slate-400 font-mono">
                    v{version} • {owner}
                  </div>
                </div>
              </>
            )}
          </a>
          <div className="flex items-center justify-start md:justify-end gap-2">
            <StatusPill tone={getStatusTone(status)} label={status} />
            {onQuickAction && (
              <Button variant="primary" size="sm" onClick={onQuickAction}>
                + Quick Action
              </Button>
            )}
          </div>
        </div>
      </header>
    );
  }

  if (resolvedId === 'command-navy') {
    return (
      <header className="sticky top-0 z-40 shadow-sm">
        <div className="text-white/90 text-[11px] px-4 sm:px-6 py-1.5" style={{ backgroundColor: navy }}>
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-3 font-mono">
              <span>{tenant.slug}</span>
              <span>•</span>
              <span>{arch}</span>
              <span>•</span>
              <span>{router}</span>
            </div>
            <div className="flex items-center gap-3">
              <span>Owner: <strong>{owner}</strong></span>
              <span>v{version}</span>
              {allTenants.length > 1 && (
                <a href="/" className="underline text-white/80 hover:text-white">
                  All Tenants ({allTenants.length})
                </a>
              )}
            </div>
          </div>
        </div>
        <div className="bg-white/95 backdrop-blur border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
            <a href={routeHref('/')} className="flex items-center gap-2.5">
              {logoUrl ? (
                <img src={logoUrl} alt={tenant.name} className="h-8 w-auto object-contain" />
              ) : (
                <>
                  <span
                    className="w-8 h-8 text-white flex items-center justify-center font-extrabold text-xs shadow-sm"
                    style={{ backgroundColor: primary, borderRadius: radius }}
                  >
                    {initials}
                  </span>
                  <span className="font-extrabold text-sm sm:text-base" style={{ color: navy }}>
                    {tenant.name}
                  </span>
                </>
              )}
            </a>
            <nav className="hidden md:flex items-center gap-1.5">{renderNavLinks('solid')}</nav>
            <div className="flex items-center gap-2">
              <StatusPill tone={getStatusTone(status)} label={status} />
              {onInspectSpecs && (
                <Button variant="neutral" size="sm" onClick={onInspectSpecs}>
                  Specs
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>
    );
  }

  if (resolvedId === 'announcement-banner') {
    return (
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="px-4 py-1.5 text-center text-xs font-semibold text-white" style={{ backgroundColor: primary }}>
          <span>
            {tenant.name} (v{version}) — {tenant.description || `Powered by ${arch} & @enterprise/ds-ui`}
          </span>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <a href={routeHref('/')} className="flex items-center gap-2.5">
            {logoUrl ? (
              <img src={logoUrl} alt={tenant.name} className="h-8 w-auto object-contain" />
            ) : (
              <>
                <span
                  className="w-8 h-8 text-white flex items-center justify-center font-extrabold text-xs"
                  style={{ backgroundColor: navy, borderRadius: radius }}
                >
                  {initials}
                </span>
                <span className="font-extrabold text-sm sm:text-base" style={{ color: navy }}>
                  {tenant.name}
                </span>
              </>
            )}
          </a>
          <nav className="hidden md:flex items-center gap-1.5">{renderNavLinks('ghost')}</nav>
          <div className="flex items-center gap-2">
            <a href="/" className="text-xs font-semibold text-slate-600 hover:text-slate-900 px-2.5 py-1.5 rounded-lg border border-slate-200">
              Directory
            </a>
            {onQuickAction && (
              <Button variant="primary" size="sm" onClick={onQuickAction}>
                + Quick Action
              </Button>
            )}
          </div>
        </div>
      </header>
    );
  }

  if (resolvedId === 'floating-pill-dock') {
    return (
      <header className="sticky top-0 z-40 pt-3 px-4 sm:px-6 pointer-events-none">
        <div className="max-w-7xl mx-auto pointer-events-auto bg-white/95 backdrop-blur border border-slate-200 shadow-md rounded-full px-4 py-2 flex flex-wrap items-center justify-between gap-3">
          <a href={routeHref('/')} className="flex items-center gap-2.5">
            {logoUrl ? (
              <img src={logoUrl} alt={tenant.name} className="h-8 w-auto object-contain" />
            ) : (
              <>
                <span
                  className="w-8 h-8 rounded-full text-white flex items-center justify-center font-extrabold text-xs"
                  style={{ backgroundColor: primary }}
                >
                  {initials}
                </span>
                <span className="font-extrabold text-sm" style={{ color: navy }}>
                  {tenant.name}
                </span>
              </>
            )}
          </a>
          <nav className="hidden md:flex items-center gap-1 bg-slate-100 p-1 rounded-full">
            {renderNavLinks('pill')}
          </nav>
          <div className="flex items-center gap-2">
            <span className="hidden sm:inline-flex text-xs font-semibold text-slate-500 px-2">
              {owner}
            </span>
            {onQuickAction && (
              <button
                type="button"
                onClick={onQuickAction}
                className="px-3.5 py-1.5 rounded-full text-xs font-bold text-white shadow-sm cursor-pointer"
                style={{ backgroundColor: navy }}
              >
                + Action
              </button>
            )}
          </div>
        </div>
      </header>
    );
  }

  if (resolvedId === 'clean-app-bar') {
    return (
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200/90">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-5 min-w-0">
            <a href={routeHref('/')} className="flex items-center gap-2.5 shrink-0">
              {logoUrl ? (
                <img src={logoUrl} alt={tenant.name} className="h-9 w-auto object-contain" />
              ) : (
                <>
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-white font-extrabold text-xs shadow-xs"
                    style={{ backgroundColor: 'var(--ds-brand-primary)' }}
                  >
                    {initials}
                  </div>
                  <span className="font-bold text-sm text-[var(--ds-brand-navy)] hidden sm:inline">
                    {tenant.name}
                  </span>
                </>
              )}
            </a>

            {/* Uses the shared menu tree so groups and builder order apply here too */}
            <nav className="hidden md:flex items-center gap-1.5">{renderNavLinks('pill')}</nav>
          </div>

          <button
            type="button"
            onClick={onQuickAction}
            className="flex items-center gap-2.5 pl-2 pr-3 py-1 rounded-full border border-slate-200 bg-white hover:bg-slate-50 transition shadow-2xs shrink-0 cursor-pointer"
          >
            <span className="w-7 h-7 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-xs font-bold text-slate-600">
              {initials.slice(0, 1)}
            </span>
            <span className="text-left leading-tight hidden sm:block">
              <span className="block text-xs font-bold text-slate-800">{tenant.owner || 'Admin User'}</span>
              <span className="block text-[10px] text-slate-400">admin</span>
            </span>
            <span className="text-[11px] text-slate-400">⌄</span>
          </button>
        </div>
      </header>
    );
  }

  if (resolvedId === 'editorial-masthead') {
    return (
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <a href={routeHref('/')} className="flex items-center gap-3">
            {logoUrl ? (
              <img src={logoUrl} alt={tenant.name} className="h-10 w-auto object-contain" />
            ) : (
              <>
                <div
                  className="w-11 h-11 text-white flex items-center justify-center font-black text-sm shadow-sm"
                  style={{ backgroundColor: navy, borderRadius: radius }}
                >
                  {initials}
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl font-black tracking-tight" style={{ color: navy }}>
                    {tenant.name}
                  </h2>
                  <p className="text-xs text-slate-500">
                    Maintained by {owner} • {tenant.complianceScore ?? 95}% DS Compliance • {arch}
                  </p>
                </div>
              </>
            )}
          </a>
          <div className="flex items-center gap-2">
            <StatusPill tone={getStatusTone(status)} label={status} />
            <span className="px-2.5 py-1 rounded-lg bg-slate-100 font-mono text-xs font-bold text-slate-700">
              v{version}
            </span>
            {onQuickAction && (
              <Button variant="primary" size="sm" onClick={onQuickAction}>
                + Quick Action
              </Button>
            )}
          </div>
        </div>
        <div className="bg-slate-50/80 border-t border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
            <nav className="flex items-center gap-5 overflow-x-auto">{renderNavLinks('underline')}</nav>
            <a href="/" className="text-xs font-semibold text-slate-500 hover:text-slate-900 shrink-0">
              All Tenants →
            </a>
          </div>
        </div>
      </header>
    );
  }

  // Default: frosted-enterprise
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {logoUrl ? (
            <a href={routeHref('/')} className="shrink-0">
              <img src={logoUrl} alt={tenant.name} className="h-9 w-auto object-contain" />
            </a>
          ) : (
            <>
              <a
                href={routeHref('/')}
                className="w-9 h-9 text-white flex items-center justify-center font-extrabold text-xs shadow-sm shrink-0"
                style={{ backgroundColor: primary, borderRadius: radius }}
              >
                {initials}
              </a>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-sm sm:text-base" style={{ color: navy }}>
                    {tenant.name}
                  </span>
                  <StatusPill tone={getStatusTone(status)} label={status} />
                </div>
                <div className="text-[11px] text-slate-500 font-mono">
                  {arch} • {router} • v{version}
                </div>
              </div>
            </>
          )}
        </div>

        <nav className="hidden lg:flex items-center gap-1.5">{renderNavLinks('solid')}</nav>

        <div className="flex items-center gap-2.5 flex-wrap">
          {onQuickAction && (
            <Button variant="primary" size="sm" onClick={onQuickAction}>
              + Quick Action
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
