/**
 * Enterprise Design System - Component Explorer & Header/Footer Studio Controller (components.html)
 */

(function () {
  const api = window.DesignSystemAPI;
  const { escapeHtml, toast, copyText, openOrRefreshTenantPage, initSharedLayout } = window.DSLayout;
  const DEPT_TEAMS = window.DS_DEPARTMENT_TEAMS;
  const TPL = window.DS_LAYOUT_TEMPLATES;

  const params = new URLSearchParams(window.location.search);
  const rawCat = String(params.get('category') || 'all').trim();
  let activeCategory = rawCat.toLowerCase() === 'templates' ? 'Templates' : rawCat;
  let searchFilter = '';
  let projectsList = [];
  let selectedTenantId = null;

  const tplState = {
    kind: ['footer', 'sidebar', 'sections'].includes(params.get('kind')) ? params.get('kind') : 'header',
    styleFilter: 'all',
    listSearch: '',
    viewport: 'desktop',
    previewHeaderId: null,
    previewSidebarId: null,
    previewFooterId: null,
    previewSections: null
  };

  const TEMPLATE_HIGHLIGHTS = {
    'random': [
      'Automatically rotates from the 6 built-in layouts on tenant build or randomize actions',
      'Keeps brand primary, navy, routes, owner, and status metadata dynamically populated',
      'Switch back to any fixed template anytime with zero code changes'
    ],
    'frosted-enterprise': [
      'Sticky frosted header that stays visible while scrolling long enterprise tables',
      'Shows tenant monogram, live status pill, and key route navigation links',
      'Includes a prominent primary CTA for quick actions and tenant context'
    ],
    'centered-brand': [
      'Balances navigation routes on the left with centered tenant monogram & identity',
      'Displays version chip and live environment badge clearly in view',
      'Clean dual-sided split layout ideal for product portals and hubs'
    ],
    'command-navy': [
      'Brand-navy telemetry top bar showing owner, architecture, router, and status',
      'Crisp secondary navigation strip for high-contrast enterprise clarity',
      'Engineered for ERP, multi-tenant consoles, and operations dashboards'
    ],
    'announcement-banner': [
      'Dynamic primary-colored announcement strip auto-populated from tenant description',
      'Pairs launch messaging cleanly with primary navigation and action button',
      'Great for product updates, release notes, and onboarding portals'
    ],
    'floating-pill-dock': [
      'Elevated rounded floating container with soft depth shadow',
      'Pill-shaped active route navigation synced with tenant primary color',
      'Compact owner badge keeps identity lightweight for modern SaaS sites'
    ],
    'editorial-masthead': [
      'Two-tier classic masthead showcasing full tenant identity and compliance score',
      'Underlined route tabs below the identity header for clean hierarchy',
      'Ideal for documentation hubs, knowledge portals, and multi-route apps'
    ],
    'enterprise-columns': [
      '4-column enterprise grid auto-populated with brand summary and route directory',
      'Includes live stack metadata, owner credit, and copyright notice',
      'Provides structured navigation clarity across large portals'
    ],
    'minimal-single-bar': [
      'Compact single-row footprint keeps focus cleanly on main workspace content',
      'Inline route links paired with live status pill and version tag',
      'Ideal for focused internal tools and data-dense ERP applications'
    ],
    'navy-cta-footer': [
      'Brand-navy footer featuring a prominent workspace call-to-action banner',
      'Includes route exploration links and live theme color swatches',
      'Creates strong visual closure for public and multi-tenant portals'
    ],
    'centered-stack': [
      'Centered tenant emblem and description tagline for balanced presentation',
      'Pill route buttons paired with owner and version metadata chips',
      'Minimal vertical clutter suited for landing pages and client hubs'
    ],
    'telemetry-bar': [
      'Surfaces live CSS token hex values, route count, and architecture metadata',
      'Developer-friendly crisp bordered bar for platform & sandbox sites',
      'Quickly communicates active tenant slug and build configuration'
    ],
    'newsletter-split': [
      'Left release-updates card auto-addressed to tenant and workspace owner',
      'Right directory columns listing live routes and multi-tenant links',
      'Interactive two-column layout suited for SaaS release portals'
    ],
    'classic-card': [
      'Matches the Classic Route Card with highlighted TENANT ROUTES navigation pills',
      'Displays live Tenant Tokens readout chips (Primary, Navy, Shape & Density)',
      'Includes an Edit Tokens shortcut and integrated Dark Sidebar Rail switch'
    ],
    'dark-rail': [
      'High-contrast Slate 900 sidebar card framing bright tenant primary active pills',
      'Ideal contrast separation against light ERP workspaces and data tables',
      'Preserves full Tenant Tokens metadata chips in dark executive styling'
    ],
    'navy-brand-panel': [
      'Deep Brand Navy gradient rail anchored with tenant monogram and name header',
      'Frosted semi-transparent route pills with primary brand active selection',
      'Cohesive branded left column pairing cleanly with dark or frosted headers'
    ],
    'slim-icon-rail': [
      'Ultra-compact 64px vertical icon dock maximizing main workspace width',
      'Shows active primary icon tile and route tooltips with compact token swatch',
      'Ideal for wide tables, code editors, and multi-column operations grids'
    ],
    'floating-pill-nav': [
      'Minimal borderless vertical menu with rounded active route indicator bar',
      'Keeps sidebar chrome visual weight low for modern SaaS and customer portals',
      'Surfaces inline token dot summary directly below the route links'
    ],
    'grouped-workspace-tree': [
      'Structured tree hierarchy with route count badge and bordered tree connector',
      'Pairs @enterprise/ds-ui library status pill with active token readout',
      'Designed for multi-section enterprise consoles with growing route trees'
    ]
  };

  const DEMO_TENANT = {
    id: null,
    name: 'Enterprise Demo Portal',
    slug: 'enterprise-demo',
    owner: 'Platform Team',
    version: '2.0.0',
    status: 'Active',
    architecture: 'hybrid',
    router: 'App Router',
    description: 'Dynamic tenant portal adapting headers, footers, and routes automatically.',
    routes: ['/', '/dashboard', '/users', '/settings'],
    headerTemplate: 'random',
    footerTemplate: 'random',
    theme: { brandPrimary: '#009b4d', brandNavy: '#0d2847', radiusMd: '8px' }
  };

  function findProjectMatch(list, query) {
    const q = String(query || '').trim();
    if (!q || !Array.isArray(list)) return null;
    const lower = q.toLowerCase();
    return list.find((p) =>
      p.id === q ||
      p.slug === q ||
      p.name === q ||
      String(p.name || '').trim().toLowerCase() === lower ||
      String(p.slug || '').trim().toLowerCase() === lower
    ) || null;
  }

  function getActivePreviewTenant() {
    return projectsList.find((p) => p.id === selectedTenantId) || DEMO_TENANT;
  }

  function getTemplatePool(kind) {
    if (!TPL) return [];
    if (kind === 'footer') return TPL.footers || [];
    if (kind === 'sidebar') return TPL.sidebars || [];
    if (kind === 'sections') return TPL.sections || [];
    return TPL.headers || [];
  }

  function getTemplateLabel(kind, id) {
    if (!id || id === 'random') return 'Random (Auto)';
    return getTemplatePool(kind).find((t) => t.id === id)?.name || id;
  }

  function getTemplateItem(kind, id) {
    if (!id || id === 'random') {
      const label = kind === 'footer' ? 'Footer' : kind === 'sidebar' ? 'Sidebar' : 'Header';
      return {
        id: 'random',
        name: `Random ${label} (Auto-Pick)`,
        badge: 'Dynamic Auto',
        description: `Automatically chooses a ${kind} layout from the 6 built-in templates.`
      };
    }
    const pool = getTemplatePool(kind);
    return pool.find((t) => t.id === id) || pool[0];
  }

  function populateStyleDropdown() {
    const styleSel = document.getElementById('tplStyleFilterSelect');
    if (!styleSel || !TPL) return;
    const pool = getTemplatePool(tplState.kind);
    const badges = Array.from(new Set(pool.map((t) => t.badge).filter(Boolean)));
    const prev = tplState.styleFilter;
    styleSel.innerHTML = [
      `<option value="all">All styles</option>`,
      ...badges.map((b) => `<option value="${escapeHtml(b)}">${escapeHtml(b)}</option>`)
    ].join('');
    tplState.styleFilter = badges.includes(prev) ? prev : 'all';
    styleSel.value = tplState.styleFilter;
  }

  function renderLayoutTemplatesSection() {
    const section = document.getElementById('layoutTemplatesSection');
    const topBar = document.getElementById('componentTopBar');
    const explorerHeading = document.getElementById('componentExplorerHeading');
    if (!section || !TPL) return;

    const showTemplates = activeCategory === 'all' || activeCategory === 'Templates';
    section.classList.toggle('hidden', !showTemplates);
    if (explorerHeading) {
      explorerHeading.classList.toggle('hidden', activeCategory === 'Templates');
    }
    if (topBar) {
      topBar.classList.toggle('py-1.5', activeCategory === 'Templates');
      topBar.classList.toggle('py-2.5', activeCategory !== 'Templates');
    }
    const searchInput = document.getElementById('componentSearchInput');
    if (searchInput) {
      searchInput.classList.toggle('hidden', activeCategory === 'Templates');
    }
    if (!showTemplates) return;

    const tenant = getActivePreviewTenant();
    const appliedHeader = tenant.headerTemplate || 'random';
    const appliedSidebar = tenant.sidebarTemplate || 'classic-card';
    const appliedFooter = tenant.footerTemplate || 'random';

    if (!tplState.previewHeaderId) tplState.previewHeaderId = appliedHeader;
    if (!tplState.previewSidebarId) tplState.previewSidebarId = appliedSidebar;
    if (!tplState.previewFooterId) tplState.previewFooterId = appliedFooter;

    const studioLink = document.getElementById('compOpenStudioLink');
    if (studioLink) {
      studioLink.href = tenant.id
        ? `./project-editor.html?id=${encodeURIComponent(tenant.id)}&project=${encodeURIComponent(tenant.name)}&tab=templates`
        : './projects.html';
    }
    const siteLink = document.getElementById('compOpenSiteLink');
    if (siteLink) {
      const runtimeHost = window.location.hostname || '127.0.0.1';
      siteLink.href = tenant.slug ? `http://${runtimeHost}:3100/${encodeURIComponent(tenant.slug)}` : `http://${runtimeHost}:3100`;
      siteLink.target = tenant.slug ? `wb_site_${tenant.slug}` : '_blank';
    }

    const hTag = document.getElementById('compActiveHeaderTag');
    const sTag = document.getElementById('compActiveSidebarTag');
    const fTag = document.getElementById('compActiveFooterTag');
    if (hTag) hTag.textContent = getTemplateLabel('header', appliedHeader);
    if (sTag) sTag.textContent = getTemplateLabel('sidebar', appliedSidebar);
    if (fTag) fTag.textContent = getTemplateLabel('footer', appliedFooter);

    const kind = tplState.kind;
    const isHeader = kind === 'header';
    const isSidebar = kind === 'sidebar';
    const isFooter = kind === 'footer';
    const isSections = kind === 'sections';

    const hBtn = document.getElementById('tplKindHeadersBtn');
    const sBtn = document.getElementById('tplKindSidebarsBtn');
    const fBtn = document.getElementById('tplKindFootersBtn');
    const secBtn = document.getElementById('tplKindSectionsBtn');
    const tabCls = (on) => on
      ? 'py-1.5 px-1.5 rounded-lg text-[11px] font-bold transition cursor-pointer bg-[var(--ds-brand-primary)] text-white shadow-sm truncate'
      : 'py-1.5 px-1.5 rounded-lg text-[11px] font-bold transition cursor-pointer text-slate-600 hover:text-[var(--ds-brand-navy)] truncate';
    if (hBtn && sBtn && fBtn) {
      hBtn.textContent = `Headers (${TPL.headers.length})`;
      sBtn.textContent = `Sidebars (${(TPL.sidebars || []).length})`;
      fBtn.textContent = `Footers (${TPL.footers.length})`;
      if (secBtn) secBtn.textContent = `Sections (${(TPL.sections || []).length})`;
      hBtn.className = tabCls(isHeader);
      sBtn.className = tabCls(isSidebar);
      fBtn.className = tabCls(isFooter);
      if (secBtn) secBtn.className = tabCls(isSections);
      hBtn.setAttribute('aria-selected', isHeader ? 'true' : 'false');
      sBtn.setAttribute('aria-selected', isSidebar ? 'true' : 'false');
      fBtn.setAttribute('aria-selected', isFooter ? 'true' : 'false');
      if (secBtn) secBtn.setAttribute('aria-selected', isSections ? 'true' : 'false');
    }

    const listSearchEl = document.getElementById('tplListSearchInput');
    if (listSearchEl) {
      listSearchEl.placeholder = `Search ${kind}s...`;
    }
    const autoRandText = document.getElementById('tplAutoRandomText');
    if (autoRandText) {
      autoRandText.textContent = `Auto-select a random ${kind}`;
    }

    const pool = getTemplatePool(kind);
    const appliedId = isFooter ? appliedFooter : isSidebar ? appliedSidebar : appliedHeader;
    const selectedId = isFooter ? tplState.previewFooterId : isSidebar ? tplState.previewSidebarId : tplState.previewHeaderId;
    const q = (tplState.listSearch || searchFilter || '').toLowerCase().trim();

    const filteredPool = pool.filter((tpl) => {
      const matchQ = !q ||
        tpl.name.toLowerCase().includes(q) ||
        tpl.description.toLowerCase().includes(q) ||
        tpl.badge.toLowerCase().includes(q);
      const matchStyle = tplState.styleFilter === 'all' || tpl.badge === tplState.styleFilter;
      return matchQ && matchStyle;
    });

    const masterList = document.getElementById('tplMasterList');
    if (masterList) {
      if (filteredPool.length === 0) {
        masterList.innerHTML = `<div class="p-6 text-center text-xs text-slate-400 border border-dashed border-slate-200 rounded-xl">No ${kind} templates match your filter.</div>`;
      } else {
        masterList.innerHTML = filteredPool.map((tpl) => {
          const isApplied = appliedId === tpl.id;
          const isSelected = selectedId === tpl.id;
          const previewHtml = isFooter
            ? TPL.renderFooterPreview(tpl.id, tenant)
            : isSidebar
              ? TPL.renderSidebarPreview(tpl.id, tenant)
              : TPL.renderHeaderPreview(tpl.id, tenant);
          return `
            <div
              role="button"
              tabindex="0"
              data-select-tpl="${escapeHtml(tpl.id)}"
              class="p-3 rounded-xl border transition cursor-pointer space-y-2 ${
                isSelected
                  ? 'border-violet-400 bg-violet-50/55 ring-1 ring-violet-300/60'
                  : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
              }"
            >
              <div class="flex items-start justify-between gap-2">
                <div class="flex items-start gap-2.5 min-w-0">
                  <span class="mt-0.5 w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                    isSelected ? 'border-violet-600' : 'border-slate-300'
                  }">
                    ${isSelected ? '<span class="w-2 h-2 rounded-full bg-violet-600"></span>' : ''}
                  </span>
                  <div class="min-w-0">
                    <div class="flex items-center gap-1.5 flex-wrap">
                      <span class="text-xs font-extrabold text-[var(--ds-brand-navy)]">${escapeHtml(tpl.name)}</span>
                      <span class="px-1.5 py-0.5 rounded bg-slate-100 text-[10px] font-semibold text-slate-500">${escapeHtml(tpl.badge)}</span>
                    </div>
                    <p class="text-[11px] text-slate-500 mt-0.5 leading-snug">${escapeHtml(tpl.description)}</p>
                  </div>
                </div>
                ${isApplied ? '<span class="px-2 py-0.5 rounded-full text-[10.5px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200 shrink-0">✓ Applied</span>' : ''}
              </div>
              <div class="pointer-events-none select-none overflow-hidden rounded-lg border border-slate-100 bg-slate-50/40">
                ${previewHtml}
              </div>
            </div>
          `;
        }).join('');
      }
    }

    // Right Full-Site Composition Preview (Header + Sidebar + Content Area + Footer)
    const previewMeta = getTemplateItem(kind, selectedId);
    const titleEl = document.getElementById('tplPreviewTitle');
    const badgeEl = document.getElementById('tplPreviewBadge');
    if (titleEl) titleEl.textContent = previewMeta.name;
    if (badgeEl) badgeEl.textContent = previewMeta.badge || 'Template';

    const deskBtn = document.getElementById('tplViewportDesktopBtn');
    const mobBtn = document.getElementById('tplViewportMobileBtn');
    deskBtn?.classList.toggle('active', tplState.viewport === 'desktop');
    mobBtn?.classList.toggle('active', tplState.viewport === 'mobile');

    const stage = document.getElementById('tplPreviewStage');
    if (stage) {
      const ctx = TPL.buildTenantContext(tenant);
      const renderedHeader = TPL.renderHeaderPreview(tplState.previewHeaderId || appliedHeader, tenant);
      const renderedSidebar = TPL.renderSidebarPreview(tplState.previewSidebarId || appliedSidebar, tenant);
      const renderedFooter = TPL.renderFooterPreview(tplState.previewFooterId || appliedFooter, tenant);
      const zoneRing = (zone) => kind === zone
        ? 'ring-2 ring-violet-400/80 ring-offset-1 rounded-xl relative'
        : 'relative opacity-95';
      const zonePill = (label, zone) => `
        <span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[9.5px] font-bold uppercase tracking-wider mb-1 ${
          kind === zone ? 'bg-violet-600 text-white' : 'bg-slate-200/80 text-slate-600'
        }">${label}</span>
      `;
      const contentWorkspace = `
        <div class="space-y-2.5 min-w-0">
          <div class="rounded-xl p-3 text-white shadow-sm" style="background:linear-gradient(135deg, ${escapeHtml(ctx.navy)} 0%, ${escapeHtml(ctx.primary)} 140%);">
            <div class="text-[9.5px] font-bold uppercase tracking-wider text-white/75">@enterprise/ds-ui · Content Workspace</div>
            <div class="text-xs font-extrabold mt-0.5">${escapeHtml(ctx.name)}</div>
            <div class="text-[10px] text-white/80 mt-0.5 line-clamp-1">${escapeHtml(ctx.description)}</div>
          </div>
          <div class="grid ${tplState.viewport === 'mobile' ? 'grid-cols-2' : 'grid-cols-3'} gap-2">
            <div class="p-2 rounded-lg bg-white border border-slate-200"><div class="text-[9px] font-bold uppercase text-slate-400">Routes</div><div class="text-xs font-extrabold text-[var(--ds-brand-navy)]">${ctx.routes.length}</div></div>
            <div class="p-2 rounded-lg bg-white border border-slate-200"><div class="text-[9px] font-bold uppercase text-slate-400">Status</div><div class="text-xs font-extrabold text-emerald-600">${escapeHtml(ctx.status)}</div></div>
            ${tplState.viewport === 'mobile' ? '' : `<div class="p-2 rounded-lg bg-white border border-slate-200"><div class="text-[9px] font-bold uppercase text-slate-400">Version</div><div class="text-xs font-extrabold text-[var(--ds-brand-navy)]">v${escapeHtml(ctx.version)}</div></div>`}
          </div>
          <div class="p-2.5 rounded-xl bg-white border border-slate-200 space-y-1.5">
            <div class="flex items-center justify-between">
              <span class="h-2.5 w-24 rounded bg-slate-200"></span>
              <span class="h-4 w-14 rounded" style="background:${escapeHtml(ctx.primary)}"></span>
            </div>
            <div class="h-2 rounded bg-slate-100 w-full"></div>
            <div class="h-2 rounded bg-slate-100 w-5/6"></div>
            <div class="h-2 rounded bg-slate-100 w-2/3"></div>
          </div>
        </div>
      `;

      const activeSections = Array.isArray(tplState.previewSections)
        ? tplState.previewSections
        : (Array.isArray(tenant?.sections) && tenant.sections.length ? tenant.sections : (TPL.blueprints?.[0]?.sections || []));

      const finalContentWorkspace = tplState.kind === 'sections' && activeSections.length && typeof TPL.renderSectionPreview === 'function'
        ? `<div class="space-y-2.5">${activeSections.map((s) => TPL.renderSectionPreview(s.type, s.variant, tenant)).join('')}</div>`
        : contentWorkspace;

      const isNoSidebar = tplState.previewSidebarId === 'none' || tplState.kind === 'sections';
      const isSlimSidebar = tplState.previewSidebarId === 'slim-icon-rail';
      const bodyLayout = isNoSidebar
        ? `<div class="p-3 bg-[#f3f6fa] space-y-2.5">
             <div>${zonePill('Content Area (Full-Width)', 'content')}${finalContentWorkspace}</div>
           </div>`
        : tplState.viewport === 'mobile'
          ? `<div class="p-2.5 space-y-2.5 bg-[#f3f6fa]">
               <div class="${zoneRing('sidebar')}">${zonePill('Sidebar', 'sidebar')}${renderedSidebar}</div>
               <div>${zonePill('Content Area', 'content')}${finalContentWorkspace}</div>
             </div>`
          : `<div class="p-3 bg-[#f3f6fa] grid grid-cols-12 gap-3 items-start">
               <div class="${isSlimSidebar ? 'col-span-4' : 'col-span-5'} min-w-0 ${zoneRing('sidebar')}">${zonePill('Sidebar', 'sidebar')}${renderedSidebar}</div>
               <div class="${isSlimSidebar ? 'col-span-8' : 'col-span-7'} min-w-0">${zonePill('Content Area', 'content')}${finalContentWorkspace}</div>
             </div>`;

      stage.innerHTML = `
        <div class="${tplState.viewport === 'mobile' ? 'w-full max-w-[390px]' : 'w-full'} transition-all duration-200 rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
          <div class="p-2 bg-white border-b border-slate-100 ${zoneRing('header')}">
            <div class="flex items-center justify-between px-1">${zonePill('Header', 'header')}</div>
            ${renderedHeader}
          </div>
          ${bodyLayout}
          <div class="p-2 bg-white border-t border-slate-100 ${zoneRing('footer')}">
            <div class="flex items-center justify-between px-1">${zonePill('Footer', 'footer')}</div>
            ${renderedFooter}
          </div>
        </div>
      `;
    }

    const aboutHeading = document.getElementById('tplAboutHeading');
    const aboutList = document.getElementById('tplAboutList');
    if (aboutHeading) {
      aboutHeading.textContent = `About this ${kind}`;
    }
    if (aboutList) {
      const bullets = TEMPLATE_HIGHLIGHTS[selectedId] || [
        previewMeta.description,
        'Automatically themed using this tenant primary, navy, and radius tokens',
        'Updates tenant.config.json cleanly across all dynamic routes'
      ];
      aboutList.innerHTML = bullets.map((item) => `
        <li class="flex items-start gap-2">
          <svg class="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
          <span>${escapeHtml(item)}</span>
        </li>
      `).join('');
    }

    // Sticky Bottom Bar
    const barName = document.getElementById('tplBarPreviewName');
    const barHint = document.getElementById('tplBarStatusHint');
    const applyBtn = document.getElementById('tplApplySelectedBtn');
    const isAlreadyApplied = appliedId === selectedId;
    if (barName) barName.textContent = previewMeta.name;
    if (barHint) {
      barHint.querySelector('span').textContent = isAlreadyApplied
        ? `This ${kind} is currently active on ${tenant.name}.`
        : `Your current ${kind} stays active until you apply.`;
    }
    if (applyBtn) {
      applyBtn.disabled = false;
      applyBtn.textContent = isAlreadyApplied ? `✓ Re-apply ${kind}` : `✓ Apply ${kind}`;
    }
  }

  function renderComponents() {
    renderLayoutTemplatesSection();

    const container = document.getElementById('componentsCatalogGrid');
    if (!container) return;

    document.querySelectorAll('#componentCategoryPills button').forEach((b) => {
      b.className = b.dataset.compCat === activeCategory
        ? 'ds-btn ds-btn-primary ds-btn-sm py-1 px-2.5 text-xs'
        : 'ds-btn ds-btn-neutral-hover ds-btn-sm py-1 px-2.5 text-xs';
    });

    if (activeCategory === 'Templates') {
      container.innerHTML = '';
      return;
    }

    const q = searchFilter.toLowerCase().trim();
    const filtered = window.DS_COMPONENTS_CATALOG.filter((c) => {
      const matchCat = activeCategory === 'all' || c.category === activeCategory;
      const matchQ = !q || c.name.toLowerCase().includes(q) || c.description.toLowerCase().includes(q);
      return matchCat && matchQ;
    });

    if (filtered.length === 0) {
      container.innerHTML = `<div class="ds-card p-10 text-center text-slate-400">No components match your filter.</div>`;
      return;
    }

    container.innerHTML = filtered.map((comp) => `
      <article class="ds-card overflow-hidden">
        <div class="px-5 py-3.5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2 bg-slate-50/60">
          <div>
            <div class="flex items-center gap-2">
              <h3 class="text-sm font-bold text-[var(--ds-brand-navy)]">${escapeHtml(comp.name)}</h3>
              <span class="ds-pill ds-pill-info">${escapeHtml(comp.phase)}</span>
            </div>
            <p class="text-xs text-slate-500 mt-0.5">${escapeHtml(comp.description)}</p>
          </div>
          <span class="ds-pill ds-pill-neutral">${escapeHtml(comp.category)}</span>
        </div>

        <div class="p-5 border-b border-slate-100 bg-white">
          <div class="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3">Live Interactive Preview</div>
          ${comp.previewHtml}
        </div>

        <div class="p-4 bg-slate-900 text-slate-100">
          <div class="flex items-center justify-between mb-2">
            <div class="flex gap-2">
              <button type="button" class="text-xs font-bold px-2.5 py-1 rounded bg-white/15 text-white" onclick="window.DSApp.toggleCodeTab('${comp.id}', 'tw', this)">HTML + Tailwind</button>
              <button type="button" class="text-xs font-bold px-2.5 py-1 rounded bg-transparent text-slate-400 hover:text-white" onclick="window.DSApp.toggleCodeTab('${comp.id}', 'tsx', this)">React / Next.js TSX</button>
              <button type="button" class="text-xs font-bold px-2.5 py-1 rounded bg-transparent text-slate-400 hover:text-white" onclick="window.DSApp.toggleCodeTab('${comp.id}', 'css', this)">CSS Tokens</button>
            </div>
            <button type="button" class="text-xs font-semibold px-2.5 py-1 rounded bg-emerald-600 hover:bg-emerald-500 text-white" onclick="window.DSApp.copyComponentCode('${comp.id}')">
              Copy Code
            </button>
          </div>
          <pre id="code-${comp.id}" data-mode="tw" class="font-mono text-xs overflow-x-auto leading-relaxed text-slate-200">${escapeHtml(comp.tailwindCode)}</pre>
        </div>
      </article>
    `).join('');
  }

  // Compatibility bridge for inline preview handlers in components-data.js
  window.DSApp = {
    toast,
    toggleCodeTab: (compId, mode, btn) => {
      const comp = window.DS_COMPONENTS_CATALOG.find((c) => c.id === compId);
      const pre = document.getElementById(`code-${compId}`);
      if (!comp || !pre) return;
      pre.dataset.mode = mode;
      pre.textContent = mode === 'tw' ? comp.tailwindCode : mode === 'tsx' ? (comp.tsxCode || comp.tailwindCode) : comp.cssCode;
      btn.parentElement.querySelectorAll('button').forEach((b) => {
        b.className = 'text-xs font-bold px-2.5 py-1 rounded bg-transparent text-slate-400 hover:text-white';
      });
      btn.className = 'text-xs font-bold px-2.5 py-1 rounded bg-white/15 text-white';
    },
    copyComponentCode: (compId) => {
      const pre = document.getElementById(`code-${compId}`);
      if (pre) copyText(pre.textContent, 'Snippet copied to clipboard');
    },
    updateDemoSubTeams: (dept) => {
      const subSelect = document.getElementById('demoSubTeamSelect');
      if (!subSelect) return;
      const teams = DEPT_TEAMS[dept] || ['General'];
      subSelect.innerHTML = teams.map((t) => `<option value="${escapeHtml(t)}">${escapeHtml(t)}</option>`).join('');
      toast(`Cascaded Sub-Teams for ${dept}`);
    },
    openRecordModal: () => {
      window.location.href = './adoption.html?new=1';
    },
    openFirstDrawerDemo: () => {
      window.location.href = './adoption.html?inspect=first';
    }
  };

  function finalizeTenantTemplateUpdate(tenant, res, actionLabel) {
    const idx = projectsList.findIndex((p) => p.id === tenant.id);
    if (idx >= 0 && res?.project) projectsList[idx] = res.project;
    const updatedTenant = (idx >= 0 ? projectsList[idx] : res?.project) || tenant;
    tplState.previewHeaderId = updatedTenant.headerTemplate || tplState.previewHeaderId;
    tplState.previewSidebarId = updatedTenant.sidebarTemplate || tplState.previewSidebarId;
    tplState.previewFooterId = updatedTenant.footerTemplate || tplState.previewFooterId;
    renderLayoutTemplatesSection();
    const openedOrRefreshed = openOrRefreshTenantPage(updatedTenant);
    toast(
      openedOrRefreshed
        ? `${actionLabel} "${updatedTenant.name}" layout & opened/refreshed live app!`
        : `${actionLabel} "${updatedTenant.name}" layout (allow popups to auto-open :3100/${updatedTenant.slug}).`,
      'success'
    );
  }

  async function applyTemplateToSelectedTenant(patch) {
    const tenant = getActivePreviewTenant();
    if (!tenant.id) {
      Object.assign(DEMO_TENANT, patch);
      if (patch.headerTemplate) tplState.previewHeaderId = patch.headerTemplate;
      if (patch.sidebarTemplate) tplState.previewSidebarId = patch.sidebarTemplate;
      if (patch.footerTemplate) tplState.previewFooterId = patch.footerTemplate;
      renderLayoutTemplatesSection();
      toast('Applied to demo preview. Create a tenant project in Projects to persist to a website!', 'warning');
      return;
    }
    try {
      const res = await api.updateProject(tenant.id, patch);
      finalizeTenantTemplateUpdate(tenant, res, 'Updated');
    } catch (err) {
      toast(err.message || 'Failed to update tenant layout.', 'error');
    }
  }

  document.addEventListener('DOMContentLoaded', async () => {
    await initSharedLayout();
    try {
      const res = await api.getProjects();
      projectsList = res.projects || [];
      const urlMatch =
        findProjectMatch(projectsList, params.get('tenant')) ||
        findProjectMatch(projectsList, params.get('project')) ||
        findProjectMatch(projectsList, params.get('name')) ||
        findProjectMatch(projectsList, params.get('id'));
      if (urlMatch) {
        selectedTenantId = urlMatch.id;
      } else if (projectsList.length > 0) {
        selectedTenantId = projectsList[0].id;
      }
    } catch {
      projectsList = [];
    }

    const activeTenant = getActivePreviewTenant();
    tplState.previewHeaderId = activeTenant.headerTemplate || 'random';
    tplState.previewSidebarId = activeTenant.sidebarTemplate || 'classic-card';
    tplState.previewFooterId = activeTenant.footerTemplate || 'random';

    const tenantSel = document.getElementById('tplTargetTenantSelect');
    if (tenantSel) {
      tenantSel.innerHTML = projectsList.length > 0
        ? projectsList.map((p) => `<option value="${escapeHtml(p.id)}">${escapeHtml(p.name)}</option>`).join('')
        : `<option value="">Demo Tenant Preview</option>`;
      if (selectedTenantId) tenantSel.value = selectedTenantId;
      tenantSel.addEventListener('change', (e) => {
        selectedTenantId = e.target.value || null;
        const matched = projectsList.find((p) => p.id === selectedTenantId);
        tplState.previewHeaderId = matched?.headerTemplate || 'random';
        tplState.previewSidebarId = matched?.sidebarTemplate || 'classic-card';
        tplState.previewFooterId = matched?.footerTemplate || 'random';
        if (matched) {
          const next = new URLSearchParams(window.location.search);
          next.set('category', activeCategory === 'Templates' ? 'templates' : activeCategory);
          next.set('project', matched.name);
          next.set('tenant', matched.id);
          window.history.replaceState(null, '', `${window.location.pathname}?${next.toString()}`);
        }
        renderLayoutTemplatesSection();
      });
    }

    populateStyleDropdown();

    document.querySelectorAll('[data-tpl-kind]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextKind = btn.dataset.tplKind;
        tplState.kind = ['footer', 'sidebar', 'sections'].includes(nextKind) ? nextKind : 'header';
        tplState.styleFilter = 'all';
        tplState.listSearch = '';
        const listSearchEl = document.getElementById('tplListSearchInput');
        if (listSearchEl) listSearchEl.value = '';
        populateStyleDropdown();
        renderLayoutTemplatesSection();
      });
    });

    document.getElementById('tplListSearchInput')?.addEventListener('input', (e) => {
      tplState.listSearch = e.target.value;
      renderLayoutTemplatesSection();
    });

    document.getElementById('tplStyleFilterSelect')?.addEventListener('change', (e) => {
      tplState.styleFilter = e.target.value || 'all';
      renderLayoutTemplatesSection();
    });

    const selectCardFromTarget = (target) => {
      const card = target.closest('[data-select-tpl]');
      if (!card) return;
      const picked = card.dataset.selectTpl;
      if (tplState.kind === 'footer') {
        tplState.previewFooterId = picked;
      } else if (tplState.kind === 'sidebar') {
        tplState.previewSidebarId = picked;
      } else {
        tplState.previewHeaderId = picked;
      }
      renderLayoutTemplatesSection();
    };

    document.getElementById('tplMasterList')?.addEventListener('click', (e) => selectCardFromTarget(e.target));
    document.getElementById('tplMasterList')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectCardFromTarget(e.target);
      }
    });

    document.getElementById('tplAutoRandomSelectBtn')?.addEventListener('click', () => {
      if (!TPL) return;
      if (tplState.kind === 'footer') {
        tplState.previewFooterId = TPL.pickRandomId('footer', tplState.previewFooterId);
      } else if (tplState.kind === 'sidebar') {
        tplState.previewSidebarId = TPL.pickRandomId('sidebar', tplState.previewSidebarId);
      } else {
        tplState.previewHeaderId = TPL.pickRandomId('header', tplState.previewHeaderId);
      }
      renderLayoutTemplatesSection();
    });

    document.querySelectorAll('[data-tpl-viewport]').forEach((btn) => {
      btn.addEventListener('click', () => {
        tplState.viewport = btn.dataset.tplViewport === 'mobile' ? 'mobile' : 'desktop';
        renderLayoutTemplatesSection();
      });
    });

    document.getElementById('tplApplySelectedBtn')?.addEventListener('click', async () => {
      const btn = document.getElementById('tplApplySelectedBtn');
      if (btn) btn.disabled = true;
      try {
        if (tplState.kind === 'footer') {
          await applyTemplateToSelectedTenant({ footerTemplate: tplState.previewFooterId || 'random' });
        } else if (tplState.kind === 'sidebar') {
          const pickedSidebar = tplState.previewSidebarId || 'classic-card';
          await applyTemplateToSelectedTenant({
            sidebarTemplate: pickedSidebar,
            ...(pickedSidebar !== 'none' ? { sections: [] } : {})
          });
        } else if (tplState.kind === 'sections') {
          const blueprint = TPL?.blueprints?.[0];
          const sectionsToSave = Array.isArray(tplState.previewSections) ? tplState.previewSections : (blueprint ? blueprint.sections : []);
          await applyTemplateToSelectedTenant({
            sidebarTemplate: 'none',
            sections: sectionsToSave
          });
        } else {
          await applyTemplateToSelectedTenant({ headerTemplate: tplState.previewHeaderId || 'random' });
        }
      } finally {
        if (btn) btn.disabled = false;
      }
    });

    document.getElementById('compRandomizeTplBtn')?.addEventListener('click', async () => {
      const tenant = getActivePreviewTenant();
      if (tenant.id) {
        try {
          const res = await api.randomizeProjectLayout(tenant.id, 'pick');
          finalizeTenantTemplateUpdate(tenant, res, 'Randomized');
        } catch (err) {
          toast(err.message || 'Failed to randomize tenant layout.', 'error');
        }
      } else if (TPL) {
        await applyTemplateToSelectedTenant({
          headerTemplate: TPL.pickRandomId('header'),
          sidebarTemplate: TPL.pickRandomId('sidebar'),
          footerTemplate: TPL.pickRandomId('footer')
        });
      }
    });

    renderComponents();

    document.getElementById('componentSearchInput')?.addEventListener('input', (e) => {
      searchFilter = e.target.value;
      renderComponents();
    });
    document.getElementById('componentCategoryPills')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-comp-cat]');
      if (!btn) return;
      activeCategory = btn.dataset.compCat;
      const next = new URLSearchParams(window.location.search);
      next.set('category', activeCategory === 'Templates' ? 'templates' : activeCategory);
      window.history.replaceState(null, '', `${window.location.pathname}?${next.toString()}`);
      renderComponents();
    });
  });
})();
