'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Button } from './Button';
import { buildMenuNodes } from '../utils/menu';
import { StatusPill } from './StatusPill';
import {
  formatTenantRouteLabel,
  type TenantDirectoryItem,
  type TenantLayoutData
} from './SiteHeader';

export const FOOTER_TEMPLATE_CATALOG = [
  { id: 'enterprise-columns', name: '4-Column Enterprise Footer', badge: 'Comprehensive' },
  { id: 'minimal-single-bar', name: 'Minimal Single-Row Footer', badge: 'Compact' },
  { id: 'navy-cta-footer', name: 'Navy Band with CTA Strip', badge: 'High Impact' },
  { id: 'centered-stack', name: 'Centered Brand & Pill Stack', badge: 'Centered' },
  { id: 'telemetry-bar', name: 'Developer & Token Telemetry', badge: 'Technical' },
  { id: 'newsletter-split', name: 'Split Updates & Directory', badge: 'Interactive' },
  { id: 'corporate-legal-bar', name: 'Corporate Legal & App Bar', badge: 'Ultra Minimal' }
] as const;

export type FooterTemplateId = (typeof FOOTER_TEMPLATE_CATALOG)[number]['id'] | 'random';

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

function hashSlugToIndex(slug: string, len: number): number {
  let h = 0;
  for (let i = 0; i < slug.length; i++) {
    h = (h * 37 + slug.charCodeAt(i)) >>> 0;
  }
  return h % len;
}

export interface SiteFooterProps {
  tenant: TenantLayoutData;
  templateId?: string;
  allTenants?: TenantDirectoryItem[];
  baseHrefPrefix?: string;
  randomRollKey?: number;
  onQuickAction?: () => void;
  onTemplateResolved?: (resolvedId: string) => void;
}

export function SiteFooter({
  tenant,
  templateId = 'random',
  allTenants = [],
  baseHrefPrefix,
  randomRollKey = 0,
  onQuickAction,
  onTemplateResolved
}: SiteFooterProps) {
  const validIds = useMemo(() => FOOTER_TEMPLATE_CATALOG.map((t) => t.id), []);
  const deterministicInitial = useMemo(() => {
    if (templateId && templateId !== 'random' && validIds.includes(templateId as any)) {
      return templateId;
    }
    return validIds[hashSlugToIndex(tenant.slug || tenant.name || 'tenant', validIds.length)];
  }, [templateId, tenant.slug, tenant.name, validIds]);

  const [resolvedId, setResolvedId] = useState<string>(deterministicInitial);
  const [subscribedEmail, setSubscribedEmail] = useState('');
  const [subscribedDone, setSubscribedDone] = useState(false);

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
  const menuMeta = (tenant as { menuMeta?: Record<string, { footer?: boolean; visibility?: string }> }).menuMeta || {};
  const routes = rawRoutes.filter((r) => {
    const meta = menuMeta[r];
    if (!meta) return true;
    if (meta.visibility === 'hidden') return false;
    if (meta.footer !== undefined) return Boolean(meta.footer);
    if (meta.visibility) return meta.visibility === 'footer' || meta.visibility === 'all';
    return true;
  });
  const initials = getInitials(tenant.name);
  const logoUrl = tenant.logoUrl || (tenant.slug === 'hellob2c' ? '/tenants/hellob2c/logo-sm.png' : `/tenants/${tenant.slug}/logo-sm.svg`);
  const owner = tenant.owner || 'Platform Team';
  const version = tenant.version || '1.0.0';
  const status = tenant.status || 'Active';
  const arch = tenant.architecture || 'hybrid';
  const router = tenant.router || 'App Router';
  const description = tenant.description || `${tenant.name} workspace built with @enterprise/ds-ui.`;
  const year = new Date().getFullYear();
  const prefix = baseHrefPrefix !== undefined ? baseHrefPrefix : `/${tenant.slug}`;
  const routeHref = (r: string) => (r === '/' ? prefix || '/' : `${prefix}${r}`);

  if (resolvedId === 'minimal-single-bar') {
    return (
      <footer className="mt-10 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2.5">
            {logoUrl ? (
              <img src={logoUrl} alt={tenant.name} className="h-7 w-auto object-contain" />
            ) : (
              <>
                <span
                  className="w-6 h-6 text-white text-[10px] font-extrabold inline-flex items-center justify-center"
                  style={{ backgroundColor: primary, borderRadius: radius }}
                >
                  {initials}
                </span>
                <span className="font-bold" style={{ color: navy }}>
                  {tenant.name}
                </span>
              </>
            )}
            <span className="text-slate-400">
              © {year} • {owner}
            </span>
          </div>
          <nav className="flex flex-wrap items-center gap-4 text-slate-600 font-medium">
            {routes.map((r) => (
              <a key={r} href={routeHref(r)} className="hover:text-slate-900">
                {formatTenantRouteLabel(r)}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <StatusPill tone={status === 'Active' ? 'success' : 'info'} label={`v${version} • ${status}`} />
          </div>
        </div>
      </footer>
    );
  }

  if (resolvedId === 'navy-cta-footer') {
    return (
      <footer className="mt-10 text-white" style={{ backgroundColor: navy }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
          <div className="rounded-2xl p-5 bg-white/10 border border-white/15 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                {arch} • {router} • v{version}
              </p>
              <h3 className="text-lg font-extrabold mt-0.5">{tenant.name} Workspace</h3>
              <p className="text-xs text-white/80 mt-1 max-w-xl">{description}</p>
            </div>
            <div className="flex items-center gap-2">
              {onQuickAction && (
                <Button variant="primary" size="sm" onClick={onQuickAction}>
                  Launch Quick Action
                </Button>
              )}
              <a
                href="/"
                className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-white/15 hover:bg-white/25 transition"
              >
                Switch Tenant
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs">
            <div>
              <div className="font-bold uppercase tracking-wider text-white/60 mb-2">Dynamic Routes</div>
              <div className="flex flex-col gap-1.5 text-white/85">
                {routes.map((r) => (
                  <a key={r} href={routeHref(r)} className="hover:underline">
                    {formatTenantRouteLabel(r)} ({r})
                  </a>
                ))}
              </div>
            </div>
            <div>
              <div className="font-bold uppercase tracking-wider text-white/60 mb-2">Tenant Governance</div>
              <div className="space-y-1 text-white/85">
                <div>Owner: {owner}</div>
                <div>Status: {status}</div>
                <div>Compliance: {tenant.complianceScore ?? 95}%</div>
              </div>
            </div>
            <div>
              <div className="font-bold uppercase tracking-wider text-white/60 mb-2">Active Theme Tokens</div>
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/10 font-mono">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: primary }} />
                  {primary}
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/10 font-mono">
                  <span className="w-2.5 h-2.5 rounded-full border border-white/40" style={{ backgroundColor: navy }} />
                  {navy}
                </span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-2 text-[11px] text-white/70">
            <span>
              © {year} {tenant.name}. Managed by {owner}.
            </span>
            <span>Powered by @enterprise/ds-ui</span>
          </div>
        </div>
      </footer>
    );
  }

  if (resolvedId === 'centered-stack') {
    return (
      <footer className="mt-10 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 text-center space-y-4">
          <div className="inline-flex items-center gap-2.5">
            {logoUrl ? (
              <img src={logoUrl} alt={tenant.name} className="h-9 w-auto object-contain" />
            ) : (
              <>
                <span
                  className="w-8 h-8 rounded-full text-white text-xs font-extrabold inline-flex items-center justify-center"
                  style={{ backgroundColor: primary }}
                >
                  {initials}
                </span>
                <span className="text-base font-extrabold" style={{ color: navy }}>
                  {tenant.name}
                </span>
              </>
            )}
          </div>
          <p className="text-xs text-slate-500 max-w-lg mx-auto">{description}</p>
          <div className="flex flex-wrap justify-center gap-2">
            {routes.map((r) => (
              <a
                key={r}
                href={routeHref(r)}
                className="px-3 py-1 rounded-full bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 transition"
              >
                {formatTenantRouteLabel(r)}
              </a>
            ))}
          </div>
          <div className="text-[11px] text-slate-400">
            © {year} {tenant.name} • Owner: {owner} • v{version} • {arch}
          </div>
        </div>
      </footer>
    );
  }

  if (resolvedId === 'telemetry-bar') {
    return (
      <footer className="mt-10 bg-slate-900 text-slate-200 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 space-y-3 text-xs font-mono">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              {logoUrl ? (
                <img src={logoUrl} alt={tenant.name} className="h-7 w-auto object-contain" />
              ) : (
                <>
                  <span
                    className="w-6 h-6 rounded text-white text-[10px] font-bold inline-flex items-center justify-center"
                    style={{ backgroundColor: primary }}
                  >
                    {initials}
                  </span>
                  <span className="font-bold text-white">{tenant.name}</span>
                </>
              )}
              <span className="text-slate-400">/{tenant.slug}</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300">{arch}</span>
              <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300">{router}</span>
              <span className="px-2 py-0.5 rounded bg-slate-800 text-emerald-400">v{version}</span>
            </div>
          </div>
          <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-[11px] text-slate-400">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: primary }} />
                Primary: {primary}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full border border-slate-600" style={{ backgroundColor: navy }} />
                Navy: {navy}
              </span>
              <span>Routes: {routes.length}</span>
            </div>
            <div className="flex items-center gap-3">
              {allTenants.slice(0, 4).map((t) => (
                <a key={t.slug} href={`/${t.slug}`} className="hover:text-white underline">
                  {t.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    );
  }

  if (resolvedId === 'newsletter-split') {
    return (
      <footer className="mt-10 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-sm font-extrabold" style={{ color: navy }}>
                {tenant.name} Release Updates
              </span>
              <StatusPill tone="info" label={`v${version}`} />
            </div>
            <p className="text-xs text-slate-500">
              Receive workspace alerts &amp; design token updates curated by {owner}.
            </p>
            {subscribedDone ? (
              <div className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">
                Subscribed {subscribedEmail || `team@${tenant.slug}.io`} to {tenant.name} updates!
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubscribedDone(true);
                }}
                className="flex gap-2 pt-1"
              >
                <input
                  type="email"
                  value={subscribedEmail}
                  onChange={(e) => setSubscribedEmail(e.target.value)}
                  placeholder={`updates@${tenant.slug}.io`}
                  className="flex-1 bg-white border border-slate-300 px-3 py-1.5 text-xs outline-none"
                  style={{ borderRadius: radius }}
                />
                <Button type="submit" variant="primary" size="sm">
                  Subscribe
                </Button>
              </form>
            )}
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-6 text-xs">
            <div>
              <div className="font-bold uppercase tracking-wider text-slate-400 mb-2">Pages</div>
              <div className="flex flex-col gap-1.5 text-slate-600 font-medium">
                {routes.map((r) => (
                  <a key={r} href={routeHref(r)} className="hover:text-slate-900">
                    {formatTenantRouteLabel(r)}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <div className="font-bold uppercase tracking-wider text-slate-400 mb-2">Tenant Info</div>
              <div className="space-y-1.5 text-slate-600">
                <div>Owner: {owner}</div>
                <div>Stack: {router}</div>
                <div>Pattern: {arch}</div>
                <div>Status: {status}</div>
              </div>
            </div>
            <div>
              <div className="font-bold uppercase tracking-wider text-slate-400 mb-2">Tenants</div>
              <div className="flex flex-col gap-1.5 text-slate-600">
                <a href="/" className="font-semibold text-[var(--ds-brand-primary)] hover:underline">
                  Runtime Directory
                </a>
                {allTenants.slice(0, 4).map((t) => (
                  <a key={t.slug} href={`/${t.slug}`} className="hover:text-slate-900">
                    {t.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-100 py-3 px-4 sm:px-6 text-center text-[11px] text-slate-400">
          © {year} {tenant.name} • Maintained by {owner} • Shared @enterprise/ds-ui
        </div>
      </footer>
    );
  }

  if (resolvedId === 'corporate-legal-bar') {
    return (
      <footer className="mt-10 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
          <span>© 2026 {owner}. All rights reserved.</span>
          <span>{tenant.name} · v{version}</span>
        </div>
      </footer>
    );
  }

  // Default: enterprise-columns
  return (
    <footer className="mt-10 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-xs">
        <div className="space-y-2.5">
          <div className="flex items-center gap-2">
            {logoUrl ? (
              <img src={logoUrl} alt={tenant.name} className="h-8 w-auto object-contain" />
            ) : (
              <>
                <span
                  className="w-7 h-7 text-white text-[11px] font-extrabold inline-flex items-center justify-center"
                  style={{ backgroundColor: primary, borderRadius: radius }}
                >
                  {initials}
                </span>
                <span className="font-extrabold text-sm" style={{ color: navy }}>
                  {tenant.name}
                </span>
              </>
            )}
          </div>
          <p className="text-slate-500 leading-relaxed">{description}</p>
          <StatusPill tone={status === 'Active' ? 'success' : 'info'} label={`${status} • v${version}`} />
        </div>

        <div className="md:col-span-3">
          <nav className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 text-slate-600 font-medium">
            {buildMenuNodes(menuMeta, rawRoutes, 'footer', formatTenantRouteLabel).map((node) => {
              if (node.type === 'group') {
                if (node.children.length === 0) return null;
                return (
                  <div key={node.key} className="space-y-2">
                    <div className="font-bold uppercase tracking-wider text-slate-400">
                      {node.label}
                    </div>
                    <div className="flex flex-col gap-1.5">
                      {node.children.map((child) => (
                        <a key={child.route} href={routeHref(child.route)} className="hover:text-slate-900">
                          {child.label}
                        </a>
                      ))}
                    </div>
                  </div>
                );
              }
              return (
                <a key={node.route} href={routeHref(node.route)} className="hover:text-slate-900">
                  {node.label}
                </a>
              );
            })}
          </nav>
        </div>
      </div>
      <div className="border-t border-slate-100 bg-slate-50/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
          <span>
            © {year} {tenant.name}. Owned by {owner}.
          </span>
          <span className="font-mono">Slug: /{tenant.slug} • @enterprise/ds-ui</span>
        </div>
      </div>
    </footer>
  );
}
