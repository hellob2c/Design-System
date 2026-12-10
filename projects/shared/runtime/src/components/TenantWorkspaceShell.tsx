'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import {
  Alert,
  Avatar,
  Breadcrumbs,
  Button,
  Card,
  readableTextOn,
  buildMenuNodes,
  DataTable,
  Drawer,
  EmptyState,
  FOOTER_TEMPLATE_CATALOG,
  HEADER_TEMPLATE_CATALOG,
  KpiCard,
  Modal,
  SearchBar,
  Select,
  SIDEBAR_TEMPLATE_CATALOG,
  SiteFooter,
  SiteHeader,
  StatusPill,
  Switch,
  resolveSidebarTemplateId,
  SaasSections,
  SaasSectionItem
} from '@enterprise/ds-ui';

const BarcodeTenantRouter = dynamic(
  () => import('../../../../tenants/barcode-management/src/barcode/BarcodeTenantRouter'),
  { ssr: false }
);

export interface TenantThemeTokens {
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
}

export interface TenantConfigData {
  id: string;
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
  headerTemplate?: string;
  footerTemplate?: string;
  sidebarTemplate?: string;
  rightSidebarTemplate?: string;
  sidebarPosition?: 'left' | 'right' | 'both';
  brandingEnabled?: boolean;
  menuMeta?: Record<string, any>;
  sections?: SaasSectionItem[];
  routeSections?: Record<string, SaasSectionItem[]>;
  routeLayouts?: Record<string, { sidebarTemplate?: string; rightSidebarTemplate?: string }>;
  theme?: TenantThemeTokens;
}

function formatRouteLabel(r: string): string {
  if (!r || r === '/') return 'Home';
  return r
    .replace(/^\/+/, '')
    .split(/[-/]+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

function resolveShadowCard(shadowStyle?: string): string {
  if (shadowStyle === 'flat') return 'none';
  if (shadowStyle === 'elevated') return '0 8px 24px -4px rgba(15, 23, 42, 0.14), 0 3px 8px -2px rgba(15, 23, 42, 0.08)';
  return '0 1px 3px rgba(15, 23, 42, 0.06), 0 1px 2px rgba(15, 23, 42, 0.04)';
}

function resolveDensityVars(density?: string) {
  if (density === 'compact') {
    return { s2: '6px', s3: '9px', s4: '12px', cardPad: '13px', ctrlPy: '5px', ctrlPx: '10px', cellPad: '7px 12px', gridGap: '14px' };
  }
  if (density === 'comfortable') {
    return { s2: '10px', s3: '15px', s4: '20px', cardPad: '24px', ctrlPy: '10px', ctrlPx: '18px', cellPad: '14px 18px', gridGap: '24px' };
  }
  return { s2: '8px', s3: '12px', s4: '16px', cardPad: '18px', ctrlPy: '8px', ctrlPx: '14px', cellPad: '11px 16px', gridGap: '20px' };
}

export interface TeamMember {
  id: string;
  member: string;
  role: string;
  module: string;
  status: string;
}

export function TenantWorkspaceShell({
  config,
  routePath,
  allTenants,
  members = []
}: {
  config: TenantConfigData;
  routePath: string;
  allTenants: Array<{ slug: string; name: string; primaryColor: string }>;
  members?: TeamMember[];
}) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [darkSidebar, setDarkSidebar] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [livePrimary, setLivePrimary] = useState(config.theme?.brandPrimary || '#009b4d');
  const [liveNavy, setLiveNavy] = useState(config.theme?.brandNavy || '#0d2847');
  const router = useRouter();
  const [headerTpl, setHeaderTpl] = useState(config.headerTemplate || 'frosted-enterprise');
  const [footerTpl, setFooterTpl] = useState(config.footerTemplate || 'enterprise-columns');
  const [sidebarTpl, setSidebarTpl] = useState(config.sidebarTemplate || 'classic-card');
  const [resolvedHeaderId, setResolvedHeaderId] = useState('');
  const [resolvedFooterId, setResolvedFooterId] = useState('');
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [randomRollKey, setRandomRollKey] = useState(0);
  // Per-group open state chosen by the user this session; unset → group's defaultOpen.
  const [groupOpen, setGroupOpen] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setHeaderTpl(config.headerTemplate || 'frosted-enterprise');
    setFooterTpl(config.footerTemplate || 'enterprise-columns');
    setSidebarTpl(config.sidebarTemplate || 'classic-card');
    setLivePrimary(config.theme?.brandPrimary || '#009b4d');
    setLiveNavy(config.theme?.brandNavy || '#0d2847');
  }, [config.slug, config.headerTemplate, config.footerTemplate, config.sidebarTemplate, config.theme?.brandPrimary, config.theme?.brandNavy]);

  useEffect(() => {
    const families = new Set<string>();
    const extract = (stack?: string) => {
      if (!stack || stack === 'inherit') return;
      const first = stack.split(',')[0].replace(/['"]/g, '').trim();
      if (!first || first.startsWith('-') || ['sans-serif', 'serif', 'monospace', 'ui-monospace'].includes(first.toLowerCase())) {
        return;
      }
      families.add(first);
    };
    extract(config.theme?.fontFamily);
    extract(config.theme?.fontHeading);
    if (families.size === 0) return;
    const query = Array.from(families)
      .map((name) => `family=${encodeURIComponent(name).replace(/%20/g, '+')}:wght@400;500;600;700`)
      .join('&');
    const href = `https://fonts.googleapis.com/css2?${query}&display=swap`;
    let link = document.getElementById('ds-runtime-google-fonts') as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement('link');
      link.id = 'ds-runtime-google-fonts';
      link.rel = 'stylesheet';
      document.head.appendChild(link);
    }
    if (link.href !== href) link.href = href;
  }, [config.theme?.fontFamily, config.theme?.fontHeading]);

  async function persistTenantUpdate(
    nextHeader: string,
    nextFooter: string,
    extraTheme?: { brandPrimary: string; brandNavy: string },
    nextSidebar: string = sidebarTpl
  ) {
    setHeaderTpl(nextHeader);
    setFooterTpl(nextFooter);
    setSidebarTpl(nextSidebar);
    setSaveStatus('saving');
    try {
      const apiHost = typeof window !== 'undefined' ? (window.location.hostname || '127.0.0.1') : '127.0.0.1';
      const targetId = config.id || config.slug;
      const body: Record<string, unknown> = {
        headerTemplate: nextHeader,
        footerTemplate: nextFooter,
        sidebarTemplate: nextSidebar
      };
      if (extraTheme) {
        body.theme = {
          ...(config.theme || {}),
          brandPrimary: extraTheme.brandPrimary,
          brandNavy: extraTheme.brandNavy
        };
      }
      const res = await fetch(`http://${apiHost}:3456/api/projects/${encodeURIComponent(targetId)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      if (!res.ok) throw new Error('Save failed');
      setSaveStatus('saved');
      router.refresh();
      setTimeout(() => setSaveStatus('idle'), 2200);
    } catch {
      setSaveStatus('error');
      setTimeout(() => setSaveStatus('idle'), 3000);
    }
  }

  function handleRandomizeAndSave() {
    const hPool = HEADER_TEMPLATE_CATALOG.filter((t) => t.id !== (resolvedHeaderId || headerTpl));
    const fPool = FOOTER_TEMPLATE_CATALOG.filter((t) => t.id !== (resolvedFooterId || footerTpl));
    const sPool = SIDEBAR_TEMPLATE_CATALOG.filter((t) => t.id !== sidebarTpl);
    const hPick = (hPool.length ? hPool : HEADER_TEMPLATE_CATALOG)[
      Math.floor(Math.random() * (hPool.length ? hPool.length : HEADER_TEMPLATE_CATALOG.length))
    ].id;
    const fPick = (fPool.length ? fPool : FOOTER_TEMPLATE_CATALOG)[
      Math.floor(Math.random() * (fPool.length ? fPool.length : FOOTER_TEMPLATE_CATALOG.length))
    ].id;
    const sPick = (sPool.length ? sPool : SIDEBAR_TEMPLATE_CATALOG)[
      Math.floor(Math.random() * (sPool.length ? sPool.length : SIDEBAR_TEMPLATE_CATALOG.length))
    ].id;
    setRandomRollKey((k) => k + 1);
    void persistTenantUpdate(hPick, fPick, undefined, sPick);
  }

  const rawRoutes = Array.isArray(config.routes) && config.routes.length > 0 ? config.routes : ['/'];
  const menuMeta = config.menuMeta || {};
  const routes = rawRoutes.filter((r) => {
    const vis = menuMeta[r]?.visibility || 'both';
    return vis === 'both' || vis === 'sidebar';
  });

  useEffect(() => {
    const favHref = config.slug === 'hellob2c' ? '/tenants/hellob2c/favicon.png' : `/tenants/${config.slug}/favicon.svg`;
    let link = document.querySelector("link[rel~='icon']") as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.head.appendChild(link);
    }
    link.href = favHref;
    document.title = `${config.name} — Enterprise Design System`;
  }, [config.slug, config.name]);

  const liveTenant: TenantConfigData = {
    ...config,
    headerTemplate: headerTpl,
    footerTemplate: footerTpl,
    sidebarTemplate: sidebarTpl,
    theme: {
      ...(config.theme || {}),
      brandPrimary: livePrimary,
      brandNavy: liveNavy
    }
  };

  const statusOptions = Array.from(new Set(members.map((m) => m.status).filter(Boolean)));

  const filteredRows = members.filter((r) => {
    const q = search.toLowerCase().trim();
    const matchQ = !q || r.member.toLowerCase().includes(q) || r.role.toLowerCase().includes(q) || r.module.toLowerCase().includes(q);
    const matchStatus = statusFilter === 'all' || r.status === statusFilter;
    return matchQ && matchStatus;
  });

  const theme = config.theme || {};
  const dens = resolveDensityVars(theme.density);
  const studioHost = typeof window !== 'undefined' ? (window.location.hostname || '127.0.0.1') : '127.0.0.1';
  const tokensStudioUrl = `http://${studioHost}:3456/tokens.html?project=${encodeURIComponent(config.name)}&tenant=${encodeURIComponent(config.id || config.slug)}`;

  const themeVars: React.CSSProperties = {
    ['--ds-brand-primary' as string]: livePrimary,
    ['--ds-brand-primary-hover' as string]: theme.brandPrimaryHover || livePrimary,
    ['--ds-brand-primary-light' as string]: theme.brandPrimaryLight || '#eaf8f0',
    ['--ds-brand-primary-border' as string]: theme.brandPrimaryBorder || '#bbf7d0',
    ['--ds-on-brand-primary' as string]: readableTextOn(livePrimary),
    ['--ds-brand-navy' as string]: liveNavy,
    ['--ds-brand-navy-subtle' as string]: theme.brandNavySubtle || '#eaf0f6',
    ['--ds-accent-blue' as string]: theme.accentBlue || '#2563eb',
    ['--ds-border-focus' as string]: theme.borderFocus || livePrimary,
    ['--ds-bg-page' as string]: theme.bgPage || '#f8fafc',
    ['--ds-bg-surface' as string]: theme.bgSurface || '#ffffff',
    ['--ds-bg-subtle' as string]: theme.bgSubtle || '#f1f5f9',
    ['--ds-border-default' as string]: theme.borderDefault || '#e2e8f0',
    ['--ds-text-main' as string]: theme.textMain || '#0f172a',
    ['--ds-text-muted' as string]: theme.textMuted || '#64748b',
    ['--ds-state-success' as string]: theme.stateSuccess || '#16a34a',
    ['--ds-state-warning' as string]: theme.stateWarning || '#d97706',
    ['--ds-state-danger' as string]: theme.stateDanger || '#dc2626',
    ['--ds-state-info' as string]: theme.stateInfo || '#0284c7',
    ['--ds-font-family' as string]: theme.fontFamily || '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    ['--ds-font-heading' as string]: theme.fontHeading && theme.fontHeading !== 'inherit' ? theme.fontHeading : (theme.fontFamily || '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'),
    ['--ds-font-mono' as string]: theme.fontMono || 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
    ['--ds-font-size-base' as string]: theme.fontBase || '14px',
    ['--ds-font-size-xs' as string]: `${Math.round((parseFloat(theme.fontBase || '14') || 14) * 0.785)}px`,
    ['--ds-font-size-sm' as string]: `${Number(((parseFloat(theme.fontBase || '14') || 14) * 0.89).toFixed(1))}px`,
    ['--ds-font-size-md' as string]: `${Math.round((parseFloat(theme.fontBase || '14') || 14) * 1.14)}px`,
    ['--ds-font-size-lg' as string]: `${Math.round((parseFloat(theme.fontBase || '14') || 14) * 1.285)}px`,
    ['--ds-font-size-xl' as string]: `${Math.round((parseFloat(theme.fontBase || '14') || 14) * 1.57)}px`,
    ['--ds-font-size-2xl' as string]: `${Math.round((parseFloat(theme.fontBase || '14') || 14) * 2)}px`,
    ['--ds-line-height-base' as string]: theme.lineHeightBase || '1.5',
    ['--ds-letter-spacing-heading' as string]: theme.letterSpacingHeading || '-0.02em',
    ['--ds-radius-md' as string]: theme.radiusMd || '8px',
    ['--ds-radius-lg' as string]: theme.radiusLg || '12px',
    ['--ds-shadow-card' as string]: resolveShadowCard(theme.shadowStyle),
    ['--ds-space-2' as string]: dens.s2,
    ['--ds-space-3' as string]: dens.s3,
    ['--ds-space-4' as string]: dens.s4,
    ['--ds-card-pad' as string]: dens.cardPad,
    ['--ds-control-py' as string]: dens.ctrlPy,
    ['--ds-control-px' as string]: dens.ctrlPx,
    ['--ds-cell-pad' as string]: dens.cellPad,
    backgroundColor: theme.bgPage || '#f3f6fa',
    color: theme.textMain || '#0f172a',
    fontFamily: theme.fontFamily || '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontSize: theme.fontBase || '14px',
    lineHeight: theme.lineHeightBase || '1.5'
  };

  return (
    <div className="min-h-screen flex flex-col" style={themeVars}>
      {/* Dynamic Header Template from @enterprise/ds-ui */}
      {config.brandingEnabled !== false && (
      <SiteHeader
        tenant={liveTenant}
        templateId={headerTpl}
        activeRoute={routePath}
        allTenants={allTenants}
        onQuickAction={() => setModalOpen(true)}
        onInspectSpecs={() => setDrawerOpen(true)}
        randomRollKey={randomRollKey}
        onTemplateResolved={(id) => {
          setResolvedHeaderId(id);
        }}
      />
      )}

      {/* Main Tenant Shell */}
      {(() => {
        const effectiveSidebarTpl = config.routeLayouts?.[routePath]?.sidebarTemplate || sidebarTpl;
        const effectiveRightSidebarTpl = config.routeLayouts?.[routePath]?.rightSidebarTemplate ?? config.rightSidebarTemplate ?? 'none';
        const resolvedSidebar = resolveSidebarTemplateId(effectiveSidebarTpl, `${config.slug}-${randomRollKey}`);
        const isNoSidebar = resolvedSidebar === 'none';
        const isDarkModeSidebar = darkSidebar || resolvedSidebar === 'dark-rail';
        const isNavySidebar = !darkSidebar && resolvedSidebar === 'navy-brand-panel';
        const isSlimRail = !darkSidebar && resolvedSidebar === 'slim-icon-rail';
        const isBorderless = !darkSidebar && resolvedSidebar === 'floating-pill-nav';
        const isGroupedTree = !darkSidebar && resolvedSidebar === 'grouped-workspace-tree';
        const initials = (config.name || 'DS')
          .split(/\s+/)
          .map((p) => p[0] || '')
          .join('')
          .slice(0, 2)
          .toUpperCase() || 'DS';
        const asideColClass = isSlimRail ? 'lg:col-span-1' : 'lg:col-span-3';
        const mainColClass = isSlimRail ? 'lg:col-span-11' : 'lg:col-span-9';
        const asideStyle: React.CSSProperties = isDarkModeSidebar
          ? { backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#ffffff', borderRadius: 'var(--ds-radius-lg)', boxShadow: 'var(--ds-shadow-card)', padding: 'var(--ds-card-pad)' }
          : isNavySidebar
            ? { background: `linear-gradient(180deg, ${liveNavy} 0%, #071936 100%)`, borderColor: 'rgba(255,255,255,0.14)', color: '#ffffff', borderRadius: 'var(--ds-radius-lg)', boxShadow: 'var(--ds-shadow-card)', padding: 'var(--ds-card-pad)' }
            : isBorderless
              ? { backgroundColor: 'transparent', borderColor: 'transparent', boxShadow: 'none', padding: '6px 4px', color: 'var(--ds-text-main)' }
              : { backgroundColor: 'var(--ds-bg-surface)', borderColor: 'var(--ds-border-default)', borderRadius: 'var(--ds-radius-lg)', boxShadow: 'var(--ds-shadow-card)', padding: isSlimRail ? '12px 8px' : 'var(--ds-card-pad)', color: 'var(--ds-text-main)' };

        return (
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-12 items-start" style={{ gap: dens.gridGap }}>
        {/* Left Route Navigation */}
        {!isNoSidebar && (
        <aside className={`${asideColClass} ${config.sidebarPosition === 'right' ? 'lg:order-last' : ''} border space-y-4`} style={asideStyle}>
          {isSlimRail ? (
            <div className="flex lg:flex-col items-center justify-between gap-3">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center text-xs font-extrabold text-white shrink-0" style={{ backgroundColor: liveNavy }}>{initials}</div>
              <nav className="flex lg:flex-col items-center gap-1.5">
                {routes.map((r, idx) => {
                  const href = r === '/' ? `/${config.slug}` : `/${config.slug}${r}`;
                  const isActive = routePath === r;
                  const glyphs = ['⌂', '▤', '◉', '⚙'];
                  return (
                    <Link
                      key={r}
                      href={href}
                      title={formatRouteLabel(r)}
                      className="w-9 h-9 flex items-center justify-center text-sm font-bold transition"
                      style={{
                        borderRadius: 'var(--ds-radius-md)',
                        ...(isActive ? { backgroundColor: livePrimary, color: '#ffffff' } : { backgroundColor: 'var(--ds-bg-subtle)', color: 'var(--ds-text-main)' })
                      }}
                    >
                      {glyphs[idx % glyphs.length]}
                    </Link>
                  );
                })}
              </nav>
              <a href={tokensStudioUrl} title="Edit Tokens" className="w-7 h-7 rounded-full border border-slate-200 block shrink-0" style={{ backgroundColor: livePrimary }} />
            </div>
          ) : (
          <>
            {isNavySidebar && (
              <div className="flex items-center gap-2.5 pb-2 border-b border-white/15">
                <span className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-extrabold text-white shrink-0" style={{ backgroundColor: livePrimary }}>{initials}</span>
                <div className="min-w-0">
                  <div className="text-xs font-bold truncate">{config.name}</div>
                  <div className="text-[10.5px] text-white/70 truncate">{routes.length} Active Routes</div>
                </div>
              </div>
            )}
            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="text-[11px] font-bold uppercase tracking-wider" style={{ color: isDarkModeSidebar || isNavySidebar ? 'rgba(226,232,240,0.75)' : 'var(--ds-text-muted)' }}>
                  {isGroupedTree ? 'Workspace Tree' : 'Tenant Routes'}
                </p>
                {isGroupedTree && <span className="px-1.5 py-0.5 rounded bg-slate-100 text-[10px] font-bold text-slate-600">{routes.length}</span>}
              </div>
              <nav className={`space-y-1 ${isGroupedTree ? 'pl-2 border-l-2 border-slate-200' : ''}`}>
                {(() => {
                  const renderLink = (link: { route: string; label: string; badge: string }, indented: boolean) => {
                    const r = link.route;
                    const href = r === '/' ? `/${config.slug}` : `/${config.slug}${r}`;
                    const isActive = routePath === r;
                    return (
                      <Link
                        key={r}
                        href={href}
                        className={`flex items-center justify-between px-3 py-2 text-sm font-semibold transition ${indented ? 'ml-3 border-l-2 border-slate-300/60' : ''} ${
                          isActive
                            ? isBorderless ? '' : 'text-white shadow-sm'
                            : isDarkModeSidebar || isNavySidebar
                              ? 'text-slate-200 hover:bg-white/10'
                              : 'hover:bg-[var(--ds-bg-subtle)]'
                        }`}
                        style={{
                          borderRadius: isBorderless ? '9999px' : 'var(--ds-radius-md)',
                          ...(isActive
                            ? isBorderless
                              ? { backgroundColor: `color-mix(in srgb, ${livePrimary} 14%, transparent)`, color: livePrimary, borderLeft: `3px solid ${livePrimary}` }
                              : { backgroundColor: isGroupedTree ? liveNavy : livePrimary, color: '#ffffff' }
                            : !isDarkModeSidebar && !isNavySidebar
                              ? { color: 'var(--ds-text-main)' }
                              : {})
                        }}
                      >
                        <span className="flex items-center gap-1.5 truncate">
                          <span className="truncate">{link.label}</span>
                          {link.badge && <span className="px-1.5 py-0.5 rounded bg-white/20 text-[9px] font-bold">{link.badge}</span>}
                        </span>
                        <span className="text-xs opacity-75">→</span>
                      </Link>
                    );
                  };

                  const nodes = buildMenuNodes(menuMeta, rawRoutes, 'sidebar', (r) => formatRouteLabel(r));
                  return nodes.map((node) => {
                    if (node.type === 'link') return renderLink(node, false);
                    // Closed unless the builder set "Open", or the current page is inside this group.
                    const containsActive = node.children.some((ch) => ch.route === routePath);
                    const isOpen = groupOpen[node.key] ?? (node.defaultOpen || containsActive);
                    const headingColor = isDarkModeSidebar || isNavySidebar ? 'rgba(226,232,240,0.65)' : 'var(--ds-text-muted)';
                    return (
                      <div key={node.key} className="space-y-1">
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => setGroupOpen((s) => ({ ...s, [node.key]: !isOpen }))}
                          className="w-full pt-2.5 pb-1 px-2 flex items-center justify-between text-[10px] font-extrabold uppercase tracking-wider cursor-pointer"
                          style={{ color: headingColor }}
                        >
                          <span>{node.label}</span>
                          <span className="flex items-center gap-1.5">
                            <span className="normal-case font-bold opacity-70">{node.children.length}</span>
                            <span aria-hidden="true">{isOpen ? '▾' : '▸'}</span>
                          </span>
                        </button>
                        {isOpen && node.children.map((ch) => renderLink(ch, true))}
                      </div>
                    );
                  });
                })()}
              </nav>
            </div>

            <div className="pt-3 border-t space-y-2" style={{ borderColor: isDarkModeSidebar ? '#1e293b' : isNavySidebar ? 'rgba(255,255,255,0.15)' : 'var(--ds-border-default)' }}>
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-bold uppercase tracking-wider" style={{ color: isDarkModeSidebar || isNavySidebar ? 'rgba(226,232,240,0.75)' : 'var(--ds-text-muted)' }}>Tenant Tokens</p>
                <a href={tokensStudioUrl} className="text-[11px] font-semibold hover:underline" style={{ color: isNavySidebar ? '#93c5fd' : 'var(--ds-accent-blue)' }}>
                  Edit Tokens ↗
                </a>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span>Primary</span>
                <span className="font-mono font-bold px-2 py-0.5 text-white" style={{ backgroundColor: livePrimary, borderRadius: 'var(--ds-radius-md)' }}>
                  {livePrimary}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span>Navy</span>
                <span className="font-mono font-bold px-2 py-0.5 text-white" style={{ backgroundColor: liveNavy, borderRadius: 'var(--ds-radius-md)' }}>
                  {liveNavy}
                </span>
              </div>
              <div className="flex items-center justify-between text-[11px]" style={{ color: isDarkModeSidebar || isNavySidebar ? '#cbd5e1' : 'var(--ds-text-muted)' }}>
                <span>Shape / Density</span>
                <span className="font-mono font-semibold">{theme.radiusMd || '8px'} · {theme.density || 'standard'}</span>
              </div>
              <div className="pt-1">
                <Switch checked={darkSidebar} onChange={setDarkSidebar} label="Dark Sidebar Rail" />
              </div>
            </div>
          </>
          )}
        </aside>
        )}

        {/* Right Workspace Canvas */}
        <main className={`${(isNoSidebar && (!effectiveRightSidebarTpl || effectiveRightSidebarTpl === 'none')) ? 'lg:col-span-12' : (!isNoSidebar && effectiveRightSidebarTpl && effectiveRightSidebarTpl !== 'none') ? 'lg:col-span-6' : mainColClass} space-y-5`}>
          {Array.isArray(config.routeSections?.[routePath]) && config.routeSections[routePath].length > 0 ? (
            <SaasSections
              sections={config.routeSections[routePath]}
              tenantName={config.name}
              tenantDescription={config.description}
              version={config.version}
              onPrimaryAction={() => setModalOpen(true)}
            />
          ) : config.slug === 'barcode-management' && ['/', '/assets', '/maintenance', '/scan'].includes(routePath) ? (
            <BarcodeTenantRouter routePath={routePath} />
          ) : routePath !== '/' && (!config.routeSections?.[routePath] || config.routeSections[routePath].length === 0) ? (
            <div className="rounded-[var(--ds-radius-lg)] border border-dashed border-slate-300 bg-white p-12 text-center space-y-2">
              <div className="text-sm font-bold text-[var(--ds-brand-navy)]">Blank Page ({routePath})</div>
              <p className="text-xs text-slate-500">Add sections or Grid/Flex layouts to this page in the Page Designer.</p>
            </div>
          ) : routePath === '/' && Array.isArray(config.sections) && config.sections.length > 0 ? (
            <SaasSections
              sections={config.sections}
              tenantName={config.name}
              tenantDescription={config.description}
              version={config.version}
              onPrimaryAction={() => setModalOpen(true)}
            />
          ) : (
            <>
          <Breadcrumbs
            items={[
              { label: 'Multi-Tenant Runtime', href: '/' },
              { label: config.name, href: `/${config.slug}` },
              { label: routePath }
            ]}
          />

          {/* Branded Tenant Hero Card */}
          <section
            className="text-white relative overflow-hidden"
            style={{
              borderRadius: 'var(--ds-radius-lg)',
              padding: dens.cardPad === '13px' ? '20px' : dens.cardPad === '24px' ? '32px' : '26px',
              boxShadow: 'var(--ds-shadow-card)',
              background: `linear-gradient(135deg, ${liveNavy} 0%, ${livePrimary} 140%)`
            }}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-white/15 border border-white/25 mb-2">
                  @enterprise/ds-ui Connected • Route {routePath}
                </span>
                <h1 className="text-2xl sm:text-3xl font-extrabold" style={{ fontFamily: 'var(--ds-font-heading)', letterSpacing: 'var(--ds-letter-spacing-heading)' }}>{config.name}</h1>
                <p className="text-white/85 text-sm mt-1.5 max-w-2xl">
                  {config.description || 'Enterprise React + Next.js tenant workspace styled dynamically with project-specific Design System tokens.'}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 shrink-0">
                <Button variant="primary" onClick={() => setDrawerOpen(true)}>
                  Inspect Tenant Specs
                </Button>
                <Button variant="neutral" onClick={() => setModalOpen(true)}>
                  Open DS Modal
                </Button>
              </div>
            </div>
          </section>

          {/* Route-Specific Content */}
          {routePath === '/login' ? (
            <Card className="max-w-md mx-auto space-y-4">
              <h2 className="text-lg font-extrabold text-[var(--ds-brand-navy)]">Sign in to {config.name}</h2>
              <p className="text-xs text-slate-500">Tenant-themed authentication view powered by shared @enterprise/ds-ui.</p>
              <div className="space-y-3">
                <input type="email" placeholder="user@enterprise.io" className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" />
                <input type="password" placeholder="••••••••" className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" />
                <Button variant="primary" className="w-full" onClick={() => setModalOpen(true)}>Sign In</Button>
              </div>
            </Card>
          ) : routePath === '/settings' ? (
            <Card className="space-y-4">
              <h2 className="text-lg font-extrabold text-[var(--ds-brand-navy)]">Tenant Theme &amp; Runtime Settings</h2>
              <Alert tone="info" title="Live Theme Preview" message="Adjust the colors below to preview @enterprise/ds-ui tokens in real time for this tenant." />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-3 rounded-xl border border-slate-200 bg-slate-50">
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">Primary Brand Color</label>
                  <input type="color" value={livePrimary} onChange={(e) => setLivePrimary(e.target.value)} className="w-full h-10 rounded cursor-pointer" />
                </div>
                <div className="p-3 rounded-xl border border-slate-200 bg-slate-50">
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">Navy Anchor Color</label>
                  <input type="color" value={liveNavy} onChange={(e) => setLiveNavy(e.target.value)} className="w-full h-10 rounded cursor-pointer" />
                </div>
                <div className="p-3 rounded-xl border border-slate-200 bg-slate-50">
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">Header Template</label>
                  <select value={headerTpl} onChange={(e) => void persistTenantUpdate(e.target.value, footerTpl)} className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm">
                    <option value="random">Random (Auto-Pick)</option>
                    {HEADER_TEMPLATE_CATALOG.map((t) => (
                      <option key={t.id} value={t.id}>{t.name}</option>
                    ))}
                  </select>
                </div>
                <div className="p-3 rounded-xl border border-slate-200 bg-slate-50">
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">Footer Template</label>
                  <select value={footerTpl} onChange={(e) => void persistTenantUpdate(headerTpl, e.target.value)} className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm">
                    <option value="random">Random (Auto-Pick)</option>
                    {FOOTER_TEMPLATE_CATALOG.map((t) => (
                      <option key={t.id} value={t.id}>{t.name}</option>
                    ))}
                  </select>
                </div>
                <div className="p-3 rounded-xl border border-slate-200 bg-slate-50 sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">Sidebar Template</label>
                  <select value={sidebarTpl} onChange={(e) => void persistTenantUpdate(headerTpl, footerTpl, undefined, e.target.value)} className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm">
                    <option value="random">Random (Auto-Pick)</option>
                    {SIDEBAR_TEMPLATE_CATALOG.map((t) => (
                      <option key={t.id} value={t.id}>{t.name}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-end gap-2">
                <Button variant="neutral" size="sm" onClick={handleRandomizeAndSave}>
                  Randomize &amp; Save Layout
                </Button>
                <Button variant="primary" size="sm" onClick={() => void persistTenantUpdate(headerTpl, footerTpl, { brandPrimary: livePrimary, brandNavy: liveNavy }, sidebarTpl)}>
                  {saveStatus === 'saving' ? 'Saving...' : saveStatus === 'saved' ? 'Saved ✓' : 'Save Theme & Layout'}
                </Button>
              </div>
            </Card>
          ) : (
            <>
              {/* 4 KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                <KpiCard title="Shared Library" value="@enterprise/ds-ui" trend="25 Components Linked" />
                <KpiCard title="Active Routes" value={routes.length} trend={`Current: ${routePath}`} />
                <KpiCard title="Architecture" value={config.architecture || 'hybrid'} trend={config.router || 'App Router'} />
                <KpiCard title="Owner" value={config.owner || 'Platform Team'} trend={`v${config.version || '1.0.0'}`} />
              </div>

              {/* Filterable Enterprise Data Table */}
              <Card className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-base font-extrabold text-[var(--ds-brand-navy)]">
                      {routePath === '/users' ? 'Tenant Team Directory' : 'Tenant Workspace Activity'}
                    </h2>
                    <p className="text-xs" style={{ color: 'var(--ds-text-muted)' }}>Powered by shared DataTable, SearchBar, Select, Avatar &amp; StatusPill from @enterprise/ds-ui</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="w-52">
                      <SearchBar value={search} onChange={setSearch} placeholder="Filter members..." />
                    </div>
                    <div className="w-36">
                      <Select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        options={[
                          { label: 'All Statuses', value: 'all' },
                          ...statusOptions.map((s) => ({ label: s, value: s }))
                        ]}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pb-1">
                  {filteredRows.map((r) => (
                    <div
                      key={r.id}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border"
                      style={{
                        backgroundColor: 'var(--ds-bg-subtle)',
                        borderColor: 'var(--ds-border-default)',
                        color: 'var(--ds-text-main)'
                      }}
                    >
                      <Avatar name={r.member} size="sm" />
                      <span className="text-xs font-semibold">{r.member}</span>
                      <StatusPill tone={r.status === 'Active' ? 'success' : 'warning'} label={r.status} />
                    </div>
                  ))}
                </div>

                {members.length === 0 ? (
                  <EmptyState title="No team members yet" description="Add members when creating this project, or in the Project Studio." />
                ) : (
                  <DataTable
                    columns={[
                      { key: 'id', header: 'ID' },
                      { key: 'member', header: 'Member' },
                      { key: 'role', header: 'Role' },
                      { key: 'module', header: 'Module' },
                      { key: 'status', header: 'Status' }
                    ]}
                    rows={filteredRows}
                  />
                )}
              </Card>
            </>
          )}
            </>
          )}
        </main>

        {effectiveRightSidebarTpl && effectiveRightSidebarTpl !== 'none' && (
          <aside className="lg:col-span-3 border space-y-4" style={asideStyle}>
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Right Sidebar · {effectiveRightSidebarTpl}
            </div>
            <nav className="space-y-1.5">
              {(config.routes || ['/']).map((r) => (
                <a
                  key={`r-${r}`}
                  href={`/${config.slug}${r === '/' ? '' : r}`}
                  className="block px-3 py-2 rounded-[var(--ds-radius-md)] text-xs font-semibold text-slate-700 hover:bg-slate-100"
                >
                  {formatRouteLabel(r)}
                </a>
              ))}
            </nav>
            <div className="pt-2 border-t border-slate-200/70 space-y-1.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Primary</span>
                <span className="font-mono font-bold" style={{ color: 'var(--ds-brand-primary)' }}>{livePrimary}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Navy</span>
                <span className="font-mono font-bold" style={{ color: 'var(--ds-brand-navy)' }}>{liveNavy}</span>
              </div>
            </div>
          </aside>
        )}
      </div>
        );
      })()}

      {/* Shared Dynamic Footer Template from @enterprise/ds-ui */}
      {config.brandingEnabled !== false && (
      <SiteFooter
        tenant={liveTenant}
        templateId={footerTpl}
        allTenants={allTenants}
        onQuickAction={() => setModalOpen(true)}
        randomRollKey={randomRollKey}
        onTemplateResolved={(id) => {
          setResolvedFooterId(id);
        }}
      />
      )}

      {/* Shared DS Modal */}
      <Modal open={modalOpen} title={`${config.name} — Quick Action`} onClose={() => setModalOpen(false)}>
        <div className="space-y-4">
          <Alert
            tone="success"
            title="Multi-Tenant Isolation Active"
            message={`You are interacting with tenant "${config.slug}" using shared @enterprise/ds-ui components and tenant theme color ${livePrimary}.`}
          />
          <div className="flex justify-end gap-2">
            <Button variant="neutral" onClick={() => setModalOpen(false)}>Close</Button>
            <Button variant="primary" onClick={() => setModalOpen(false)}>Confirm</Button>
          </div>
        </div>
      </Modal>

      {/* Shared DS Drawer */}
      <Drawer open={drawerOpen} title={`Tenant Config: ${config.slug}`} onClose={() => setDrawerOpen(false)}>
        <pre className="text-xs font-mono bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto">
          {JSON.stringify(config, null, 2)}
        </pre>
      </Drawer>
    </div>
  );
}
