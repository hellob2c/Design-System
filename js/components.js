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
    kind: ['footer', 'sidebar', 'sections', 'layout', 'elements'].includes(params.get('kind')) ? params.get('kind') : 'header',
    editElIdx: null,
    elementVariantPick: {},
    styleFilter: 'all',
    listSearch: '',
    viewport: 'desktop',
    previewHeaderId: null,
    previewSidebarId: null,
    previewRightSidebarId: null,
    sidebarSlot: 'left',
    previewSidebarPosition: null,
    previewFooterId: null,
    previewSections: null,
    activeRoute: '/'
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
    if (kind === 'layout') return (TPL.sections || []).filter((s) => LAYOUT_SECTION_IDS.includes(s.id));
    if (kind === 'sections') return (TPL.sections || []).filter((s) => !LAYOUT_SECTION_IDS.includes(s.id) && !isElementType(s.id));
    if (kind === 'elements') return TPL.elements || [];
    return TPL.headers || [];
  }

  const LAYOUT_SECTION_IDS = ['grid-system', 'flex-system'];
  const SECTION_KINDS = ['sections', 'layout', 'elements'];
  function isElementType(type) {
    return String(type || '').startsWith('el-');
  }
  function getElementDef(type) {
    return (TPL?.elements || []).find((e) => e.id === type) || null;
  }
  function makeNewElement(type, variant) {
    const def = getElementDef(type);
    const validVariant = def?.variants?.some((v) => v.id === variant) ? variant : def?.variants?.[0]?.id || 'default';
    return { type, variant: validVariant, props: { ...(def?.defaults || {}) } };
  }

  // One block in the page-preview content area. Index-based so the same
  // element type can appear many times.
  function renderStageItem(s, idx, tenant) {
    const isEl = isElementType(s.type);
    const tool = (attrs, label, title, cls = 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200') =>
      `<button type="button" ${attrs} class="w-5 h-5 rounded-full ${cls} text-[10px] font-bold flex items-center justify-center shadow-sm cursor-pointer" title="${title}">${label}</button>`;
    const tools = isEl
      ? [
          tool(`data-el-edit="${idx}"`, '✎', 'Edit content'),
          tool(`data-el-move="up" data-el-idx="${idx}"`, '↑', 'Move up'),
          tool(`data-el-move="down" data-el-idx="${idx}"`, '↓', 'Move down'),
          tool(`data-el-dup="${idx}"`, '⧉', 'Duplicate')
        ]
      : [];
    tools.push(tool(`data-sec-delete-idx="${idx}"`, '✕', isEl ? 'Remove element' : 'Delete section', 'bg-red-600 hover:bg-red-700 text-white'));
    const editing = isEl && tplState.editElIdx === idx;
    return `<div draggable="true" data-sec-stage-drag-idx="${idx}" data-sec-drop-idx="${idx}" ${isEl ? `data-el-select="${idx}"` : ''} class="group relative cursor-grab active:cursor-grabbing rounded-xl transition ${editing ? 'ring-2 ring-violet-400 ring-offset-1' : ''}">
      <div class="opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition absolute top-1.5 right-1.5 z-10 flex gap-1">${tools.join('')}</div>
      ${TPL.renderSectionPreview(s.type, s.variant, tenant, s.props || {}, idx)}
    </div>${editing ? renderElementEditor(s, idx) : ''}`;
  }

  // Inline content editor shown under the selected element. Kept outside the
  // draggable wrapper so selecting text in the inputs doesn't start a drag.
  function renderElementEditor(s, idx) {
    const def = getElementDef(s.type);
    if (!def) return '';
    const pr = { ...(def.defaults || {}), ...(s.props || {}) };
    const label = (text) => `<span class="block text-[10px] font-bold text-slate-500 mb-0.5">${escapeHtml(text)}</span>`;
    const inputCls = 'w-full rounded-md border border-slate-200 bg-white px-2 py-1 text-[11px] text-slate-800 focus:outline-none focus:ring-2 focus:ring-violet-300';
    const parts = [];
    if ((def.variants || []).length > 1) {
      parts.push(`<label class="block">${label('Style')}<select data-el-field="__variant" data-el-idx="${idx}" class="${inputCls}">
        ${def.variants.map((v) => `<option value="${escapeHtml(v.id)}" ${v.id === s.variant ? 'selected' : ''}>${escapeHtml(v.name)}</option>`).join('')}
      </select></label>`);
    }
    (def.fields || [])
      .filter((f) => !f.variants || f.variants.includes(s.variant))
      .forEach((f) => {
        const attrs = `data-el-field="${escapeHtml(f.key)}" data-el-idx="${idx}"`;
        const val = pr[f.key] ?? '';
        if (f.type === 'textarea') {
          const isCode = s.type === 'el-code';
          parts.push(`<label class="block md:col-span-2">${label(f.label)}<textarea ${attrs} rows="${isCode ? 7 : 4}" spellcheck="${isCode ? 'false' : 'true'}" class="${inputCls} ${isCode ? 'font-mono' : ''}">${escapeHtml(val)}</textarea></label>`);
        } else if (f.type === 'select') {
          const cur = val || f.options[0];
          parts.push(`<label class="block">${label(f.label)}<select ${attrs} class="${inputCls}">${f.options.map((o) => `<option value="${escapeHtml(o)}" ${o === cur ? 'selected' : ''}>${escapeHtml(o)}</option>`).join('')}</select></label>`);
        } else {
          parts.push(`<label class="block">${label(f.label)}<input type="text" ${attrs} value="${escapeHtml(val)}" class="${inputCls}" /></label>`);
        }
      });
    return `<div data-el-editor="${idx}" class="rounded-xl border border-violet-200 bg-violet-50/70 p-2.5 space-y-2 cursor-auto">
      <div class="flex items-center justify-between gap-2">
        <span class="text-[11px] font-extrabold text-violet-800">Edit ${escapeHtml(def.name)}</span>
        <button type="button" data-el-edit-close class="px-2 py-0.5 rounded-md text-[10px] font-bold bg-white border border-violet-200 text-violet-700 hover:bg-violet-100 cursor-pointer">Done</button>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-2">${parts.join('')}</div>
      <div class="text-[10px] text-slate-400">Changes save automatically when you leave a field.</div>
    </div>`;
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
    const isSections = kind === 'sections' || kind === 'layout';
    const isLayout = kind === 'layout';
    const isElements = kind === 'elements';

    const hBtn = document.getElementById('tplKindHeadersBtn');
    const sBtn = document.getElementById('tplKindSidebarsBtn');
    const fBtn = document.getElementById('tplKindFootersBtn');
    const secBtn = document.getElementById('tplKindSectionsBtn');
    const layBtn = document.getElementById('tplKindLayoutsBtn');
    const elBtn = document.getElementById('tplKindElementsBtn');
    const tabCls = (on) => on
      ? 'relative p-2.5 rounded-lg transition cursor-pointer bg-[var(--ds-brand-primary)] text-white shadow-sm flex items-center justify-center'
      : 'relative p-2.5 rounded-lg transition cursor-pointer text-slate-600 hover:bg-slate-100 hover:text-[var(--ds-brand-navy)] flex items-center justify-center';
    const setTabState = (btn, label, count, on) => {
      if (!btn) return;
      btn.title = `${label} (${count})`;
      btn.setAttribute('aria-label', `${label} (${count})`);
      btn.className = tabCls(on);
      btn.setAttribute('aria-selected', on ? 'true' : 'false');
      const badge = btn.querySelector('.tpl-count');
      if (badge) {
        badge.textContent = String(count);
        badge.className = on
          ? 'tpl-count absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-full bg-white text-[var(--ds-brand-primary)] text-[9px] font-bold flex items-center justify-center shadow-xs'
          : 'tpl-count absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-full bg-slate-200 text-slate-700 text-[9px] font-bold flex items-center justify-center';
      }
    };
    if (hBtn && sBtn && fBtn) {
      const contentSectionsCount = getTemplatePool('sections').length;
      const layoutCount = getTemplatePool('layout').length;
      setTabState(layBtn, 'Layouts', layoutCount, isLayout);
      setTabState(hBtn, 'Headers', TPL.headers.length, isHeader);
      setTabState(sBtn, 'Sidebars', (TPL.sidebars || []).length, isSidebar);
      setTabState(secBtn, 'Sections', contentSectionsCount, kind === 'sections');
      setTabState(elBtn, 'Elements', getTemplatePool('elements').length, isElements);
      setTabState(fBtn, 'Footers', TPL.footers.length, isFooter);
      fBtn.setAttribute('aria-selected', isFooter ? 'true' : 'false');
      if (secBtn) secBtn.setAttribute('aria-selected', kind === 'sections' ? 'true' : 'false');
      if (layBtn) layBtn.setAttribute('aria-selected', isLayout ? 'true' : 'false');
    }

    const listSearchEl = document.getElementById('tplListSearchInput');
    if (listSearchEl) {
      listSearchEl.placeholder = `Search ${kind.endsWith('s') ? kind : `${kind}s`}...`;
    }
    document.getElementById('tplAutoRandomSelectBtn')?.classList.toggle('hidden', SECTION_KINDS.includes(kind));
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
    const activeTag = document.activeElement?.tagName;
    const isTypingInList = masterList && masterList.contains(document.activeElement) && ['INPUT', 'TEXTAREA', 'SELECT'].includes(activeTag);
    if (masterList && !isTypingInList) {
      if (isElements) {
        const currentSections = Array.isArray(tplState.previewSections)
          ? tplState.previewSections
          : (Array.isArray(tenant?.sections) ? tenant.sections : []);
        const picks = tplState.elementVariantPick || (tplState.elementVariantPick = {});
        const hint = `
          <div class="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100 text-[11px] text-slate-500">
            <span>Click <b class="text-slate-700">+ Add</b> or drag an element onto the page preview. Elements can be added as many times as you like. Hover one in the preview to edit its text, move, duplicate or remove it.</span>
            <span class="px-2 py-0.5 rounded-full bg-slate-100 font-semibold text-slate-600">Route: ${escapeHtml(tplState.activeRoute || '/')}</span>
          </div>`;
        const cardsHtml = filteredPool.map((tpl) => {
          const onPage = currentSections.filter((s) => s.type === tpl.id).length;
          const variants = Array.isArray(tpl.variants) ? tpl.variants : [];
          const pick = variants.some((v) => v.id === picks[tpl.id]) ? picks[tpl.id] : variants[0]?.id;
          return `
            <div draggable="true" data-sec-drag="${escapeHtml(tpl.id)}" class="w-full p-2.5 rounded-xl border transition space-y-2 cursor-grab active:cursor-grabbing ${onPage ? 'border-violet-300 bg-violet-50/30' : 'border-slate-200 bg-white hover:border-slate-300'}">
              <div class="flex items-start justify-between gap-2">
                <div class="flex items-start gap-2 min-w-0">
                  <span class="mt-0.5 text-slate-400 select-none text-xs leading-none" title="Drag onto page preview">⋮⋮</span>
                  <div class="min-w-0">
                    <div class="flex items-center gap-1.5 flex-wrap">
                      <span class="text-xs font-extrabold text-[var(--ds-brand-navy)]">${escapeHtml(tpl.name)}</span>
                      <span class="px-1.5 py-0.5 rounded bg-slate-100 text-[10px] font-semibold text-slate-500">${escapeHtml(tpl.badge)}</span>
                      ${onPage ? `<span class="px-1.5 py-0.5 rounded bg-violet-100 text-[10px] font-bold text-violet-700">${onPage} on page</span>` : ''}
                    </div>
                    <p class="text-[11px] text-slate-500 mt-0.5 leading-snug">${escapeHtml(tpl.description)}</p>
                  </div>
                </div>
                <button type="button" data-el-add="${escapeHtml(tpl.id)}" class="shrink-0 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-[var(--ds-brand-primary)] text-[var(--ds-on-brand-primary,#fff)] hover:opacity-90 cursor-pointer">+ Add</button>
              </div>
              ${variants.length > 1 ? `
                <div class="flex items-center gap-2">
                  <span class="text-[10px] font-semibold text-slate-500">Style:</span>
                  <select data-el-pick="${escapeHtml(tpl.id)}" class="text-[11px] rounded-md border border-slate-200 bg-white px-2 py-0.5 text-slate-700">
                    ${variants.map((v) => `<option value="${escapeHtml(v.id)}" ${v.id === pick ? 'selected' : ''}>${escapeHtml(v.name)}</option>`).join('')}
                  </select>
                </div>` : ''}
              <div class="pointer-events-none select-none overflow-hidden rounded-lg border border-slate-100 bg-slate-50/40 p-1.5">
                ${TPL.renderSectionPreview(tpl.id, pick, tenant)}
              </div>
            </div>`;
        }).join('');
        masterList.innerHTML = hint + `<div class="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-1">${cardsHtml || '<div class="p-6 text-center text-xs text-slate-400">No elements match your filter.</div>'}</div>`;
      } else if (isSections) {
        const currentSections = Array.isArray(tplState.previewSections)
          ? tplState.previewSections
          : (Array.isArray(tenant?.sections) ? tenant.sections : []);
        const presetBar = `
          <div class="flex flex-wrap items-center gap-1.5 pb-2 border-b border-slate-100">
            <button type="button" data-sec-preset="saas" class="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-[var(--ds-brand-primary)] text-white cursor-pointer">Load SaaS Preset</button>
            <button type="button" data-sec-preset="workspace" class="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 cursor-pointer">Workspace (KPI + Table)</button>
          </div>`;
        const cardsHtml = filteredPool.map((tpl) => {
          const activeIdx = currentSections.findIndex((s) => s.type === tpl.id);
          const isEnabled = activeIdx !== -1;
          const activeVariant = isEnabled ? currentSections[activeIdx].variant : (tpl.variants?.[0]?.id || 'default');
          const variants = Array.isArray(tpl.variants) ? tpl.variants : [];
          return `
            <div draggable="true" data-sec-drag="${escapeHtml(tpl.id)}" data-sec-card="${escapeHtml(tpl.id)}" class="w-full p-2.5 rounded-xl border transition space-y-2 cursor-grab active:cursor-grabbing ${isEnabled ? 'border-violet-400 bg-violet-50/45' : 'border-slate-200 bg-white hover:border-slate-300'}">
              <div class="flex items-start justify-between gap-2">
                <label class="flex items-start gap-2 cursor-pointer min-w-0">
                  <span class="mt-0.5 text-slate-400 select-none text-xs leading-none" title="Drag onto page preview">⋮⋮</span>
                  <input type="checkbox" data-sec-toggle="${escapeHtml(tpl.id)}" ${isEnabled ? 'checked' : ''} class="mt-0.5 rounded border-slate-300 text-violet-600" />
                  <div class="min-w-0">
                    <div class="flex items-center gap-1.5 flex-wrap">
                      <span class="text-xs font-extrabold text-[var(--ds-brand-navy)]">${escapeHtml(tpl.name)}</span>
                      <span class="px-1.5 py-0.5 rounded bg-slate-100 text-[10px] font-semibold text-slate-500">${escapeHtml(tpl.badge)}</span>
                    </div>
                    <p class="text-[11px] text-slate-500 mt-0.5 leading-snug">${escapeHtml(tpl.description)}</p>
                  </div>
                </label>
                ${isEnabled ? `
                  <div class="flex items-center gap-1 shrink-0">
                    <button type="button" data-sec-move="up" data-sec-type="${escapeHtml(tpl.id)}" class="px-1.5 py-0.5 rounded border border-slate-200 bg-white text-[10px] font-bold hover:bg-slate-50 cursor-pointer" title="Move up">↑</button>
                    <button type="button" data-sec-move="down" data-sec-type="${escapeHtml(tpl.id)}" class="px-1.5 py-0.5 rounded border border-slate-200 bg-white text-[10px] font-bold hover:bg-slate-50 cursor-pointer" title="Move down">↓</button>
                    <button type="button" data-sec-delete="${escapeHtml(tpl.id)}" class="px-1.5 py-0.5 rounded border border-red-200 bg-white text-red-600 text-[10px] font-bold hover:bg-red-50 cursor-pointer" title="Remove section">✕</button>
                  </div>` : ''}
              </div>
              ${variants.length > 1 ? `
                <div class="flex items-center gap-2 pt-1">
                  <span class="text-[10px] font-semibold text-slate-500">Variant:</span>
                  <select data-sec-variant="${escapeHtml(tpl.id)}" class="text-[11px] rounded-md border border-slate-200 bg-white px-2 py-0.5 text-slate-700">
                    ${variants.map((v) => `<option value="${escapeHtml(v.id)}" ${v.id === activeVariant ? 'selected' : ''}>${escapeHtml(v.name)}</option>`).join('')}
                  </select>
                </div>` : ''}
              ${typeof TPL?.renderSectionPreview === 'function' ? `
                <div class="pointer-events-none select-none overflow-hidden rounded-lg border border-slate-100 bg-slate-50/40 p-1.5">
                  <div class="origin-top-left scale-[0.85] w-[117%]">
                    ${TPL.renderSectionPreview(tpl.id, activeVariant, tenant)}
                  </div>
                </div>` : ''}
            </div>`;
        }).join('');
        masterList.innerHTML = presetBar + `<div class="space-y-2.5 pt-1">${cardsHtml || '<div class="p-6 text-center text-xs text-slate-400">No sections match your filter.</div>'}</div>`;
      } else if (filteredPool.length === 0) {
        masterList.innerHTML = `<div class="p-6 text-center text-xs text-slate-400 border border-dashed border-slate-200 rounded-xl">No ${kind} templates match your filter.</div>`;
      } else {
        const slot = tplState.sidebarSlot === 'right' ? 'right' : 'left';
        const posBar = isSidebar ? `
          <div class="sticky top-0 z-10 bg-white flex items-center justify-between gap-2 pb-2 pt-0.5 border-b border-slate-100">
            <span class="text-[11px] font-bold text-slate-600">Editing Slot</span>
            <div class="inline-flex p-0.5 rounded-lg bg-slate-100 border border-slate-200 gap-0.5">
              <button type="button" data-sidebar-slot="left" class="px-2.5 py-0.5 rounded-md text-[11px] font-bold cursor-pointer ${slot === 'left' ? 'bg-white text-[var(--ds-brand-navy)] shadow-sm' : 'text-slate-500'}">Left Sidebar</button>
              <button type="button" data-sidebar-slot="right" class="px-2.5 py-0.5 rounded-md text-[11px] font-bold cursor-pointer ${slot === 'right' ? 'bg-white text-[var(--ds-brand-navy)] shadow-sm' : 'text-slate-500'}">Right Sidebar</button>
            </div>
          </div>` : '';
        const isWideVertical = isHeader || isFooter;
        masterList.innerHTML = posBar + `<div class="${isWideVertical ? 'space-y-2.5 pt-1' : 'flex overflow-x-auto snap-x gap-2.5 pb-2 pt-1'}">` + filteredPool.map((tpl) => {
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
              class="relative ${isWideVertical ? 'w-full' : 'w-56 shrink-0 snap-start'} p-2 rounded-xl border transition cursor-pointer ${
                isSelected
                  ? 'border-violet-400 bg-violet-50/55 ring-1 ring-violet-300/60'
                  : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
              }"
            >
              ${isApplied ? '<span class="absolute top-1.5 right-1.5 z-10 px-1.5 py-0.5 rounded-full text-[9.5px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200 shadow-sm">✓ Applied</span>' : ''}
              <div class="pointer-events-none select-none overflow-hidden rounded-lg border border-slate-100 bg-slate-50/40">
                ${previewHtml}
              </div>
            </div>
          `;
        }).join('') + `</div>`;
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
        <div class="rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-8 text-center space-y-1.5 min-w-0">
          <div class="text-xs font-extrabold text-[var(--ds-brand-navy)]">Blank Page (${escapeHtml(tplState.activeRoute || '/')})</div>
          <div class="text-[11px] text-slate-500">Add sections or Grid/Flex layouts to this page in the Page Designer.</div>
        </div>
      `;

      const activeSections = Array.isArray(tplState.previewSections)
        ? tplState.previewSections
        : (Array.isArray(tenant?.sections) ? tenant.sections : []);

      const finalContentWorkspace = activeSections.length && typeof TPL.renderSectionPreview === 'function'
        ? `<div data-sec-dropzone="1" class="space-y-2.5 min-h-[120px] rounded-xl transition">${activeSections.map((s, idx) => renderStageItem(s, idx, tenant)).join('')}</div>`
        : `<div data-sec-dropzone="1" class="min-h-[120px] rounded-xl transition">${contentWorkspace}</div>`;

      const leftId = tplState.previewSidebarId || appliedSidebar || 'classic-card';
      const rightId = tplState.previewRightSidebarId !== null ? tplState.previewRightSidebarId : (tenant?.rightSidebarTemplate || 'none');
      const hasLeft = leftId !== 'none';
      const hasRight = rightId !== 'none';
      const renderedRightSidebar = hasRight ? TPL.renderSidebarPreview(rightId, tenant) : '';
      const isSlimSidebar = leftId === 'slim-icon-rail';
      const bodyLayout = (!hasLeft && !hasRight)
        ? `<div class="p-3 bg-[#f3f6fa] space-y-2.5">
             <div>${zonePill('Content Area (Full-Width)', 'content')}${finalContentWorkspace}</div>
           </div>`
        : tplState.viewport === 'mobile'
          ? `<div class="p-2.5 space-y-2.5 bg-[#f3f6fa]">
               ${hasLeft ? `<div class="${zoneRing('sidebar')}">${zonePill('Left Sidebar', 'sidebar')}${renderedSidebar}</div>` : ''}
               <div>${zonePill('Content Area', 'content')}${finalContentWorkspace}</div>
               ${hasRight ? `<div class="${zoneRing('sidebar')}">${zonePill('Right Sidebar', 'sidebar')}${renderedRightSidebar}</div>` : ''}
             </div>`
          : (hasLeft && hasRight)
            ? `<div class="p-3 bg-[#f3f6fa] grid grid-cols-12 gap-2.5 items-start">
                 <div class="col-span-3 min-w-0 ${zoneRing('sidebar')}">${zonePill('Left', 'sidebar')}${renderedSidebar}</div>
                 <div class="col-span-6 min-w-0">${zonePill('Content Area', 'content')}${finalContentWorkspace}</div>
                 <div class="col-span-3 min-w-0 ${zoneRing('sidebar')}">${zonePill('Right', 'sidebar')}${renderedRightSidebar}</div>
               </div>`
            : hasRight
              ? `<div class="p-3 bg-[#f3f6fa] grid grid-cols-12 gap-3 items-start">
                   <div class="col-span-9 min-w-0">${zonePill('Content Area', 'content')}${finalContentWorkspace}</div>
                   <div class="col-span-3 min-w-0 ${zoneRing('sidebar')}">${zonePill('Right Sidebar', 'sidebar')}${renderedRightSidebar}</div>
                 </div>`
              : `<div class="p-3 bg-[#f3f6fa] grid grid-cols-12 gap-3 items-start">
                   <div class="${isSlimSidebar ? 'col-span-2' : 'col-span-3'} min-w-0 ${zoneRing('sidebar')}">${zonePill('Left Sidebar', 'sidebar')}${renderedSidebar}</div>
                   <div class="${isSlimSidebar ? 'col-span-10' : 'col-span-9'} min-w-0">${zonePill('Content Area', 'content')}${finalContentWorkspace}</div>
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

  function buildRouteSectionsPatch(tenant, sectionsList) {
    const route = tplState.activeRoute || '/';
    const nextRouteSections = { ...(tenant?.routeSections || {}), [route]: sectionsList };
    const patch = { routeSections: nextRouteSections };
    if (route === '/') patch.sections = sectionsList;
    return patch;
  }

  function finalizeTenantTemplateUpdate(tenant, res, actionLabel) {
    const idx = projectsList.findIndex((p) => p.id === tenant.id);
    if (idx >= 0 && res?.project) projectsList[idx] = res.project;
    const updatedTenant = (idx >= 0 ? projectsList[idx] : res?.project) || tenant;
    tplState.previewHeaderId = updatedTenant.headerTemplate || tplState.previewHeaderId;
    tplState.previewSidebarId = updatedTenant.sidebarTemplate || tplState.previewSidebarId;
    tplState.previewFooterId = updatedTenant.footerTemplate || tplState.previewFooterId;
    renderLayoutTemplatesSection();
    const openedOrRefreshed = openOrRefreshTenantPage(updatedTenant, tplState.activeRoute || '/');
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
      const syncRouteSelect = (t) => {
        const routeSel = document.getElementById('tplTargetRouteSelect');
        if (!routeSel) return;
        const routes = Array.isArray(t?.routes) && t.routes.length ? t.routes : ['/'];
        if (!routes.includes(tplState.activeRoute)) tplState.activeRoute = routes[0];
        routeSel.innerHTML = routes.map((r) => `<option value="${escapeHtml(r)}">${escapeHtml(r === '/' ? '/ (Home)' : r)}</option>`).join('');
        routeSel.value = tplState.activeRoute;
        const routeSecs = t?.routeSections?.[tplState.activeRoute];
        tplState.previewSections = Array.isArray(routeSecs) ? routeSecs : (tplState.activeRoute === '/' && Array.isArray(t?.sections) ? t.sections : []);
      };
      syncRouteSelect(activeTenant);
      tenantSel.addEventListener('change', (e) => {
        selectedTenantId = e.target.value || null;
        const matched = projectsList.find((p) => p.id === selectedTenantId);
        tplState.previewHeaderId = matched?.headerTemplate || 'random';
        tplState.previewSidebarId = matched?.sidebarTemplate || 'classic-card';
        syncRouteSelect(matched);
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
        const normalized = ['footer', 'sidebar', ...SECTION_KINDS].includes(nextKind) ? nextKind : 'header';
        const drawer = document.getElementById('tplFlyoutDrawer');
        if (drawer) {
          const isSame = tplState.kind === normalized && !drawer.classList.contains('hidden');
          drawer.classList.toggle('hidden', isSame);
          const titleEl = document.getElementById('tplFlyoutTitle');
          if (titleEl) titleEl.textContent = `Choose ${normalized.charAt(0).toUpperCase() + normalized.slice(1)}`;
        }
        tplState.kind = normalized;
        tplState.styleFilter = 'all';
        tplState.listSearch = '';
        const listSearchEl = document.getElementById('tplListSearchInput');
        if (listSearchEl) listSearchEl.value = '';
        populateStyleDropdown();
        renderLayoutTemplatesSection();
        const ml = document.getElementById('tplMasterList');
        if (ml) { ml.scrollLeft = 0; ml.scrollTop = 0; }
      });
    });

    document.getElementById('tplFlyoutCloseBtn')?.addEventListener('click', () => {
      document.getElementById('tplFlyoutDrawer')?.classList.add('hidden');
    });

    document.addEventListener('click', (e) => {
      const drawer = document.getElementById('tplFlyoutDrawer');
      if (!drawer || drawer.classList.contains('hidden')) return;
      if (drawer.contains(e.target) || e.target.closest('[data-tpl-kind]')) return;
      drawer.classList.add('hidden');
    });

    document.getElementById('tplListSearchInput')?.addEventListener('input', (e) => {
      tplState.listSearch = e.target.value;
      renderLayoutTemplatesSection();
    });

    document.getElementById('tplStyleFilterSelect')?.addEventListener('change', (e) => {
      tplState.styleFilter = e.target.value || 'all';
      renderLayoutTemplatesSection();
    });

    const selectCardFromTarget = async (target) => {
      const card = target.closest('[data-select-tpl]');
      if (!card) return;
      const picked = card.dataset.selectTpl;
      if (tplState.kind === 'footer') {
        tplState.previewFooterId = picked;
        renderLayoutTemplatesSection();
        await applyTemplateToSelectedTenant({ footerTemplate: picked });
      } else if (tplState.kind === 'sidebar') {
        const tenant = getActivePreviewTenant();
        if (tplState.sidebarSlot === 'right') {
          const route = tplState.activeRoute || '/';
          tplState.previewRightSidebarId = picked;
          renderLayoutTemplatesSection();
          const nextRouteLayouts = {
            ...(tenant?.routeLayouts || {}),
            [route]: {
              ...(tenant?.routeLayouts?.[route] || {}),
              rightSidebarTemplate: picked
            }
          };
          await applyTemplateToSelectedTenant({
            routeLayouts: nextRouteLayouts
          });
        } else {
          const route = tplState.activeRoute || '/';
          tplState.previewSidebarId = picked;
          renderLayoutTemplatesSection();
          const nextRouteLayouts = {
            ...(tenant?.routeLayouts || {}),
            [route]: {
              ...(tenant?.routeLayouts?.[route] || {}),
              sidebarTemplate: picked
            }
          };
          await applyTemplateToSelectedTenant({
            routeLayouts: nextRouteLayouts,
            rightSidebarTemplate: tplState.previewRightSidebarId || tenant?.rightSidebarTemplate || 'none'
          });
        }
      } else {
        tplState.previewHeaderId = picked;
        renderLayoutTemplatesSection();
        await applyTemplateToSelectedTenant({ headerTemplate: picked });
      }
    };

    document.getElementById('tplMasterList')?.addEventListener('click', async (e) => {
      const slotBtn = e.target.closest('[data-sidebar-slot]');
      if (slotBtn) {
        tplState.sidebarSlot = slotBtn.dataset.sidebarSlot === 'right' ? 'right' : 'left';
        renderLayoutTemplatesSection();
        return;
      }
      const addElBtn = e.target.closest('[data-el-add]');
      if (addElBtn) {
        const type = addElBtn.dataset.elAdd;
        const list = getEditableSectionsList();
        list.push(makeNewElement(type, tplState.elementVariantPick?.[type]));
        tplState.previewSections = list;
        tplState.editElIdx = list.length - 1;
        renderLayoutTemplatesSection();
        toast(`Added ${getElementDef(type)?.name || 'element'} to ${tplState.activeRoute || '/'} — edit it in the preview.`, 'success');
        await silentSaveSections(list);
        return;
      }
      const presetBtn = e.target.closest('[data-sec-preset]');
      if (presetBtn) {
        const mode = presetBtn.dataset.secPreset;
        if (mode === 'saas') {
          tplState.previewSections = (TPL?.blueprints?.[0]?.sections || []).map((s) => ({ ...s }));
        } else {
          tplState.previewSections = [];
        }
        renderLayoutTemplatesSection();
        await applyTemplateToSelectedTenant(buildRouteSectionsPatch(getActivePreviewTenant(), tplState.previewSections));
        return;
      }
      const moveBtn = e.target.closest('[data-sec-move]');
      if (moveBtn) {
        const dir = moveBtn.dataset.secMove;
        const type = moveBtn.dataset.secType;
        const tenant = getActivePreviewTenant();
        const list = Array.isArray(tplState.previewSections)
          ? [...tplState.previewSections]
          : [...(Array.isArray(tenant?.sections) ? tenant.sections : [])];
        const idx = list.findIndex((s) => s.type === type);
        if (idx !== -1) {
          const targetIdx = dir === 'up' ? idx - 1 : idx + 1;
          if (targetIdx >= 0 && targetIdx < list.length) {
            const [item] = list.splice(idx, 1);
            list.splice(targetIdx, 0, item);
            tplState.previewSections = list;
            renderLayoutTemplatesSection();
            await applyTemplateToSelectedTenant(buildRouteSectionsPatch(tenant, list));
          }
        }
        return;
      }
      await selectCardFromTarget(e.target);
    });

    document.getElementById('tplMasterList')?.addEventListener('change', async (e) => {
      const pickSel = e.target.closest('[data-el-pick]');
      if (pickSel) {
        tplState.elementVariantPick[pickSel.dataset.elPick] = pickSel.value;
        renderLayoutTemplatesSection();
        return;
      }
      const toggle = e.target.closest('[data-sec-toggle]');
      if (toggle) {
        const type = toggle.dataset.secToggle;
        const tenant = getActivePreviewTenant();
        const list = Array.isArray(tplState.previewSections)
          ? [...tplState.previewSections]
          : [...(Array.isArray(tenant?.sections) ? tenant.sections : [])];
        if (toggle.checked) {
          if (!list.some((s) => s.type === type)) {
            const def = (TPL?.sections || []).find((s) => s.id === type);
            list.push({ type, variant: def?.variants?.[0]?.id || 'default' });
          }
        } else {
          const next = list.filter((s) => s.type !== type);
          tplState.previewSections = next;
          renderLayoutTemplatesSection();
          await applyTemplateToSelectedTenant(buildRouteSectionsPatch(tenant, next));
          return;
        }
        tplState.previewSections = list;
        renderLayoutTemplatesSection();
        await applyTemplateToSelectedTenant(buildRouteSectionsPatch(tenant, list));
        return;
      }
      const varSel = e.target.closest('[data-sec-variant]');
      if (varSel) {
        const type = varSel.dataset.secVariant;
        const tenant = getActivePreviewTenant();
        const list = Array.isArray(tplState.previewSections)
          ? [...tplState.previewSections]
          : [...(Array.isArray(tenant?.sections) ? tenant.sections : [])];
        const idx = list.findIndex((s) => s.type === type);
        if (idx !== -1) {
          list[idx] = { ...list[idx], variant: varSel.value };
          tplState.previewSections = list;
          renderLayoutTemplatesSection();
          await applyTemplateToSelectedTenant(buildRouteSectionsPatch(tenant, list));
        }
      }
    });
    let draggedSecType = null;
    const clearDropIndicators = () => {
      document.querySelectorAll('#tplMasterList [data-sec-card]').forEach((el) => {
        el.style.borderTop = '';
        el.style.borderBottom = '';
        el.classList.remove('opacity-50');
      });
    };

    const masterListEl = document.getElementById('tplMasterList');
    masterListEl?.addEventListener('dragstart', (e) => {
      const card = e.target.closest('[data-sec-card][draggable="true"]');
      if (!card) return;
      draggedSecType = card.dataset.secCard;
      card.classList.add('opacity-50');
      if (e.dataTransfer) e.dataTransfer.effectAllowed = 'move';
    });

    masterListEl?.addEventListener('dragover', (e) => {
      if (!draggedSecType) return;
      const card = e.target.closest('[data-sec-card][draggable="true"]');
      if (!card || card.dataset.secCard === draggedSecType) return;
      e.preventDefault();
      clearDropIndicators();
      const rect = card.getBoundingClientRect();
      const isTopHalf = e.clientY < rect.top + rect.height / 2;
      if (isTopHalf) {
        card.style.borderTop = '3px solid var(--ds-brand-primary)';
      } else {
        card.style.borderBottom = '3px solid var(--ds-brand-primary)';
      }
    });

    masterListEl?.addEventListener('drop', (e) => {
      if (!draggedSecType) return;
      const card = e.target.closest('[data-sec-card][draggable="true"]');
      if (!card || card.dataset.secCard === draggedSecType) {
        clearDropIndicators();
        draggedSecType = null;
        return;
      }
      e.preventDefault();
      const targetType = card.dataset.secCard;
      const rect = card.getBoundingClientRect();
      const insertBefore = e.clientY < rect.top + rect.height / 2;
      const tenant = getActivePreviewTenant();
      const list = Array.isArray(tplState.previewSections)
        ? [...tplState.previewSections]
        : [...(Array.isArray(tenant?.sections) ? tenant.sections : [])];
      const fromIdx = list.findIndex((s) => s.type === draggedSecType);
      const toIdx = list.findIndex((s) => s.type === targetType);
      if (fromIdx !== -1 && toIdx !== -1) {
        const [moved] = list.splice(fromIdx, 1);
        const newToIdx = list.findIndex((s) => s.type === targetType);
        list.splice(insertBefore ? newToIdx : newToIdx + 1, 0, moved);
        tplState.previewSections = list;
      }
      clearDropIndicators();
      draggedSecType = null;
      renderLayoutTemplatesSection();
    });

    masterListEl?.addEventListener('dragend', () => {
      clearDropIndicators();
      draggedSecType = null;
    });

    document.getElementById('tplMasterList')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectCardFromTarget(e.target);
      }
    });

    // Drag-and-drop sections (including Grid System & Flex System) onto the page preview or to reorder
    let draggedSectionType = null;

    function getEditableSectionsList() {
      const tenant = getActivePreviewTenant();
      return Array.isArray(tplState.previewSections)
        ? [...tplState.previewSections]
        : [...(Array.isArray(tenant?.sections) ? tenant.sections : [])];
    }

    // src: { fromIdx } to move an item already on the stage, or { type } for a
    // catalog card. targetIdx: insert position in the current list (null = end).
    // Elements from the catalog always add a new instance; sections stay unique.
    async function dropSectionAt(src, targetIdx) {
      if (!src) return;
      const list = getEditableSectionsList();
      let item;
      let removedAt = -1;
      if (Number.isInteger(src.fromIdx)) {
        if (!list[src.fromIdx]) return;
        removedAt = src.fromIdx;
        [item] = list.splice(removedAt, 1);
      } else if (isElementType(src.type)) {
        item = makeNewElement(src.type, tplState.elementVariantPick?.[src.type]);
      } else if (src.type) {
        removedAt = list.findIndex((s) => s.type === src.type);
        if (removedAt !== -1) {
          [item] = list.splice(removedAt, 1);
        } else {
          const def = (TPL?.sections || []).find((s) => s.id === src.type);
          item = { type: src.type, variant: def?.variants?.[0]?.id || 'default' };
        }
      } else {
        return;
      }
      let at = Number.isInteger(targetIdx) ? targetIdx : list.length;
      if (removedAt !== -1 && at > removedAt) at -= 1;
      at = Math.max(0, Math.min(list.length, at));
      list.splice(at, 0, item);
      if (isElementType(item.type)) tplState.editElIdx = at;
      tplState.previewSections = list;
      renderLayoutTemplatesSection();
      await applyTemplateToSelectedTenant(buildRouteSectionsPatch(getActivePreviewTenant(), list));
    }

    document.addEventListener('click', async (e) => {
      const delIdxBtn = e.target.closest('[data-sec-delete-idx]');
      if (delIdxBtn) {
        e.preventDefault();
        e.stopPropagation();
        const idx = Number(delIdxBtn.dataset.secDeleteIdx);
        const list = getEditableSectionsList();
        if (!list[idx]) return;
        list.splice(idx, 1);
        if (tplState.editElIdx === idx) tplState.editElIdx = null;
        else if (tplState.editElIdx !== null && tplState.editElIdx > idx) tplState.editElIdx -= 1;
        tplState.previewSections = list;
        renderLayoutTemplatesSection();
        await applyTemplateToSelectedTenant(buildRouteSectionsPatch(getActivePreviewTenant(), list));
        return;
      }
      const delBtn = e.target.closest('[data-sec-delete]');
      if (!delBtn) return;
      e.preventDefault();
      e.stopPropagation();
      const type = delBtn.dataset.secDelete;
      if (!type) return;
      const nextSections = getEditableSectionsList().filter((s) => s.type !== type);
      tplState.previewSections = nextSections;
      renderLayoutTemplatesSection();
      await applyTemplateToSelectedTenant(buildRouteSectionsPatch(getActivePreviewTenant(), nextSections));
    });

    document.addEventListener('dragstart', (e) => {
      if (e.target.closest?.('[data-el-editor]')) return;
      const card = e.target.closest('[data-sec-drag], [data-sec-stage-drag-idx]');
      if (!card) return;
      draggedSectionType = card.dataset.secDrag
        ? { type: card.dataset.secDrag }
        : { fromIdx: Number(card.dataset.secStageDragIdx) };
      if (e.dataTransfer) {
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', card.dataset.secDrag || `stage:${card.dataset.secStageDragIdx}`);
      }
    });

    document.addEventListener('dragover', (e) => {
      if (!draggedSectionType) return;
      const dropEl = e.target.closest('[data-sec-dropzone], [data-sec-drag], [data-sec-drop-idx]');
      if (!dropEl) return;
      e.preventDefault();
      if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
      const zone = e.target.closest('[data-sec-dropzone]');
      if (zone) zone.classList.add('ring-2', 'ring-dashed', 'ring-violet-500', 'bg-violet-50/30');
    });

    document.addEventListener('dragleave', (e) => {
      const zone = e.target.closest('[data-sec-dropzone]');
      if (zone && !zone.contains(e.relatedTarget)) {
        zone.classList.remove('ring-2', 'ring-dashed', 'ring-violet-500', 'bg-violet-50/30');
      }
    });

    document.addEventListener('drop', (e) => {
      if (!draggedSectionType) return;
      const dropTarget = e.target.closest('[data-sec-drop-idx], [data-sec-drag], [data-sec-dropzone]');
      if (!dropTarget) return;
      e.preventDefault();
      document.querySelectorAll('[data-sec-dropzone]').forEach((z) => {
        z.classList.remove('ring-2', 'ring-dashed', 'ring-violet-500', 'bg-violet-50/30');
      });
      let targetIdx = null;
      if (dropTarget.dataset.secDropIdx !== undefined) {
        // Drop on a stage block: before it on the top half, after it on the bottom half.
        const rect = dropTarget.getBoundingClientRect();
        targetIdx = Number(dropTarget.dataset.secDropIdx) + (e.clientY > rect.top + rect.height / 2 ? 1 : 0);
      } else if (dropTarget.dataset.secDrag && !isElementType(dropTarget.dataset.secDrag)) {
        const at = getEditableSectionsList().findIndex((s) => s.type === dropTarget.dataset.secDrag);
        targetIdx = at === -1 ? null : at;
      }
      const src = draggedSectionType;
      draggedSectionType = null;
      if (dropTarget.dataset.secDrag && (isElementType(dropTarget.dataset.secDrag) || isElementType(src?.type))) return;
      if (Number.isInteger(src?.fromIdx) && (targetIdx === src.fromIdx || targetIdx === src.fromIdx + 1)) return;
      dropSectionAt(src, targetIdx);
    });

    document.addEventListener('dragend', () => {
      draggedSectionType = null;
      document.querySelectorAll('[data-sec-dropzone]').forEach((z) => {
        z.classList.remove('ring-2', 'ring-dashed', 'ring-violet-500', 'bg-violet-50/30');
      });
    });

    document.getElementById('tplAutoRandomSelectBtn')?.addEventListener('click', async () => {
      if (!TPL) return;
      if (tplState.kind === 'footer') {
        tplState.previewFooterId = TPL.pickRandomId('footer', tplState.previewFooterId);
        renderLayoutTemplatesSection();
        await applyTemplateToSelectedTenant({ footerTemplate: tplState.previewFooterId });
      } else if (tplState.kind === 'sidebar') {
        tplState.previewSidebarId = TPL.pickRandomId('sidebar', tplState.previewSidebarId);
        renderLayoutTemplatesSection();
        const tenant = getActivePreviewTenant();
        await applyTemplateToSelectedTenant({
          sidebarTemplate: tplState.previewSidebarId,
          sidebarPosition: tplState.previewSidebarPosition || tenant?.sidebarPosition || 'left'
        });
      } else {
        tplState.previewHeaderId = TPL.pickRandomId('header', tplState.previewHeaderId);
        renderLayoutTemplatesSection();
        await applyTemplateToSelectedTenant({ headerTemplate: tplState.previewHeaderId });
      }
    });

    const silentSaveSections = async (sectionsList) => {
      const t = getActivePreviewTenant();
      if (!t || !t.id || !api?.updateProject) return;
      try {
        const route = tplState.activeRoute || '/';
        const nextRouteSections = { ...(t.routeSections || {}), [route]: sectionsList };
        const patch = { routeSections: nextRouteSections };
        if (route === '/') patch.sections = sectionsList;
        t.routeSections = nextRouteSections;
        if (route === '/') t.sections = sectionsList;
        const res = await api.updateProject(t.id, patch);
        if (res?.project) Object.assign(t, res.project);
        openOrRefreshTenantPage(t, route, { focus: false });
      } catch (err) {
        console.warn('Auto-save sections failed:', err);
      }
    };

    document.getElementById('tplTargetRouteSelect')?.addEventListener('change', (e) => {
      tplState.activeRoute = e.target.value || '/';
      tplState.editElIdx = null;
      const t = getActivePreviewTenant();
      const routeSecs = t?.routeSections?.[tplState.activeRoute];
      tplState.previewSections = Array.isArray(routeSecs) ? routeSecs : (tplState.activeRoute === '/' && Array.isArray(t?.sections) ? t.sections : []);
      const routeLayout = t?.routeLayouts?.[tplState.activeRoute];
      tplState.previewSidebarId = routeLayout?.sidebarTemplate || t?.sidebarTemplate || 'classic-card';
      tplState.previewRightSidebarId = routeLayout?.rightSidebarTemplate ?? t?.rightSidebarTemplate ?? 'none';
      renderLayoutTemplatesSection();
    });

    const stepRoute = (delta) => {
      const sel = document.getElementById('tplTargetRouteSelect');
      if (!sel || !sel.options.length) return;
      const nextIdx = (sel.selectedIndex + delta + sel.options.length) % sel.options.length;
      sel.selectedIndex = nextIdx;
      sel.dispatchEvent(new Event('change'));
    };
    document.getElementById('tplPrevRouteBtn')?.addEventListener('click', () => stepRoute(-1));
    document.getElementById('tplNextRouteBtn')?.addEventListener('click', () => stepRoute(1));

    document.getElementById('tplAddRouteBtn')?.addEventListener('click', () => {
      const box = document.getElementById('tplNewRouteBox');
      const inp = document.getElementById('tplNewRouteInput');
      if (box) {
        box.classList.remove('hidden');
        box.classList.add('flex');
      }
      if (inp) {
        inp.value = '';
        inp.focus();
      }
    });

    document.getElementById('tplNewRouteCancelBtn')?.addEventListener('click', () => {
      const box = document.getElementById('tplNewRouteBox');
      if (box) {
        box.classList.add('hidden');
        box.classList.remove('flex');
      }
    });

    const saveNewRoute = async () => {
      const t = getActivePreviewTenant();
      const inp = document.getElementById('tplNewRouteInput');
      const box = document.getElementById('tplNewRouteBox');
      const raw = inp?.value || '';
      if (!t || !raw.trim()) return;
      const clean = '/' + raw.trim().toLowerCase().replace(/^\/+/, '').replace(/[^a-z0-9-_\/]/g, '-');
      if (clean === '/') return;
      const routes = Array.isArray(t.routes) && t.routes.length ? [...t.routes] : ['/'];
      if (!routes.includes(clean)) {
        routes.push(clean);
        t.routes = routes;
        const nextRouteSections = { ...(t.routeSections || {}), [clean]: [] };
        t.routeSections = nextRouteSections;
        if (t.id && api?.updateProject) {
          try {
            const res = await api.updateProject(t.id, { routes, routeSections: nextRouteSections });
            if (res?.project) Object.assign(t, res.project);
            toast(`Created page "${clean}" on "${t.name}"!`, 'success');
          } catch (err) {
            toast(err.message || `Failed to save route ${clean}`, 'error');
          }
        }
      }
      tplState.activeRoute = clean;
      tplState.previewSections = [];
      syncAllRouteDropdowns(t, routes);
      if (box) {
        box.classList.add('hidden');
        box.classList.remove('flex');
      }
      const routeSecs = t?.routeSections?.[clean];
      tplState.previewSections = Array.isArray(routeSecs) ? routeSecs : [];
      renderLayoutTemplatesSection();
    };

    const EYE_OPEN_SVG = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
    const EYE_OFF_SVG = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>';

    const getMenuItems = (t) => {
      const meta = (t?.menuMeta && typeof t.menuMeta === 'object') ? t.menuMeta : {};
      const ordered = Array.isArray(meta.__order) && meta.__order.length
        ? meta.__order
        : (Array.isArray(t?.routes) && t.routes.length ? t.routes : ['/']);
      const routes = Array.isArray(t?.routes) && t.routes.length ? t.routes : ['/'];
      const combined = Array.from(new Set([...ordered, ...routes]));
      const groupKeys = new Set(combined.filter((k) => String(k).startsWith('group:') || meta[k]?.isGroup));
      let lastGroup = '';
      return combined.map((key) => {
        const isGroup = String(key).startsWith('group:') || Boolean(meta[key]?.isGroup);
        const m = meta[key] || {};
        // Explicit membership (`group` field). Older configs without it fall back to the
        // nearest group above the page when it was indented.
        let group = '';
        if (isGroup) {
          lastGroup = key;
        } else if (Object.prototype.hasOwnProperty.call(m, 'group')) {
          group = m.group && groupKeys.has(m.group) ? m.group : '';
        } else if (Number(m.indent || 0) > 0 && groupKeys.has(lastGroup)) {
          group = lastGroup;
        } else {
          lastGroup = '';
        }
        return {
          route: key,
          isGroup,
          label: m.label || (isGroup ? String(key).replace(/^group:/, '') : (key === '/' ? 'Home' : key.replace(/^\/+/, '').replace(/-/g, ' '))),
          visibility: m.visibility || 'both',
          ...(m.header !== undefined ? { header: Boolean(m.header) } : {}),
          ...(m.footer !== undefined ? { footer: Boolean(m.footer) } : {}),
          ...(m.sidebar !== undefined ? { sidebar: Boolean(m.sidebar) } : {}),
          badge: m.badge || '',
          group,
          indent: group ? 1 : 0,
          defaultOpen: isGroup ? Boolean(m.defaultOpen) : false
        };
      });
    };

    const syncAllRouteDropdowns = (t, routes) => {
      const routeSel = document.getElementById('tplTargetRouteSelect');
      if (routeSel) {
        if (!routes.includes(tplState.activeRoute)) tplState.activeRoute = routes[0] || '/';
        routeSel.innerHTML = routes.map((r) => `<option value="${escapeHtml(r)}">${escapeHtml(r === '/' ? '/ (Home)' : r)}</option>`).join('');
        routeSel.value = tplState.activeRoute;
      }
      const pageSel = document.getElementById('tplMenuAddPageSelect');
      if (pageSel) {
        const allPages = Array.from(new Set(['/', ...routes, ...Object.keys(t?.routeSections || {})]));
        pageSel.innerHTML = allPages.map((r) => `<option value="${escapeHtml(r)}">${escapeHtml(r === '/' ? '/ (Home)' : r)}</option>`).join('');
      }
    };

    const saveMenuItems = async (t, rawItems, extraPayload = {}) => {
      // Drop group references to groups that no longer exist, then place each group's pages
      // directly beneath it, in their current relative order.
      const groupKeys = new Set(rawItems.filter((it) => it.isGroup).map((it) => it.route));
      const cleaned = rawItems.map((it) => (it.isGroup ? it : { ...it, group: groupKeys.has(it.group) ? it.group : '' }));
      const items = [];
      cleaned.forEach((it) => {
        if (it.isGroup) {
          items.push(it);
          cleaned.forEach((child) => {
            if (!child.isGroup && child.group === it.route) items.push(child);
          });
        } else if (!it.group) {
          items.push(it);
        }
      });

      const routes = items.filter((it) => !it.isGroup).map((it) => it.route);
      if (!routes.includes('/')) routes.unshift('/');
      const menuMeta = { __order: items.map((it) => it.route) };
      items.forEach((it) => {
        menuMeta[it.route] = {
          label: it.label,
          visibility: it.visibility,
          ...(it.header !== undefined ? { header: Boolean(it.header) } : {}),
          ...(it.footer !== undefined ? { footer: Boolean(it.footer) } : {}),
          ...(it.sidebar !== undefined ? { sidebar: Boolean(it.sidebar) } : {}),
          badge: it.badge,
          group: it.isGroup ? '' : (it.group || ''),
          indent: it.group ? 1 : 0,
          isGroup: Boolean(it.isGroup),
          ...(it.isGroup ? { defaultOpen: Boolean(it.defaultOpen) } : {})
        };
      });
      t.routes = routes;
      t.menuMeta = menuMeta;
      if (t.id && api?.updateProject) {
        try {
          const res = await api.updateProject(t.id, { routes, menuMeta, ...(t.routeLayouts ? { routeLayouts: t.routeLayouts } : {}), ...extraPayload });
          if (res?.project) Object.assign(t, res.project);
        } catch (err) {
          toast(err.message || 'Failed to save menu items.', 'error');
        }
      }
      syncAllRouteDropdowns(t, routes);
      renderMenuModal();
      renderLayoutTemplatesSection();
      if (document.getElementById('tplMenuLiveSync')?.checked) {
        openOrRefreshTenantPage(t, tplState.activeRoute || '/', { focus: false });
      }
    };

    const renderMenuModal = () => {
      const listEl = document.getElementById('tplMenuModalList');
      const pageSel = document.getElementById('tplMenuAddPageSelect');
      const t = getActivePreviewTenant();
      if (!listEl || !t) return;
      const routeSelOpts = Array.from(document.getElementById('tplTargetRouteSelect')?.options || []).map((o) => o.value).filter(Boolean);
      const allPages = Array.from(new Set([
        '/',
        ...(Array.isArray(t.routes) ? t.routes : []),
        ...Object.keys(t.routeSections || {}),
        ...routeSelOpts
      ]));
      if (pageSel) {
        pageSel.innerHTML = allPages.map((r) => `<option value="${escapeHtml(r)}">${escapeHtml(r === '/' ? '/ (Home)' : r)}</option>`).join('');
      }
      const items = getMenuItems(t);
      const q = (document.getElementById('tplMenuSearchInput')?.value || '').trim().toLowerCase();
      const bulkBar = document.getElementById('tplMenuBulkBar');
      const bulkCount = document.getElementById('tplMenuBulkCount');
      if (typeof window.__selectedMenuRoutes === 'undefined') window.__selectedMenuRoutes = new Set();
      const selSet = window.__selectedMenuRoutes;
      if (bulkBar && bulkCount) {
        bulkBar.classList.toggle('hidden', selSet.size === 0);
        bulkCount.textContent = `${selSet.size} selected`;
      }
      const ICON_H = `<svg class="w-3.5 h-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="2.5" width="12" height="11" rx="1.5"/><path d="M2 6h12"/></svg>`;
      const ICON_F = `<svg class="w-3.5 h-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="2.5" width="12" height="11" rx="1.5"/><path d="M2 10h12"/></svg>`;
      const ICON_S = `<svg class="w-3.5 h-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="2.5" width="12" height="11" rx="1.5"/><path d="M6 2.5v11"/></svg>`;
      const locBtnCls = (active) => active
        ? 'p-1 rounded border border-[#233B50] bg-[#233B50]/10 text-[#233B50] cursor-pointer transition'
        : 'p-1 rounded border border-slate-200 bg-white text-slate-400 hover:text-slate-600 cursor-pointer transition';

      listEl.innerHTML = items.map((it, i) => {
        if (q) {
          const selfMatch = it.label.toLowerCase().includes(q) || it.route.toLowerCase().includes(q);
          const childMatch = it.isGroup && items.some((c) => !c.isGroup && c.group === it.route && (c.label.toLowerCase().includes(q) || c.route.toLowerCase().includes(q)));
          if (!selfMatch && !childMatch) return '';
        }
        const isH = it.header !== undefined ? Boolean(it.header) : ['both', 'header', 'all'].includes(it.visibility);
        const isF = it.footer !== undefined ? Boolean(it.footer) : ['footer', 'all'].includes(it.visibility);
        const isS = it.sidebar !== undefined ? Boolean(it.sidebar) : ['both', 'sidebar', 'all'].includes(it.visibility);
        const children = it.isGroup ? items.filter((x) => !x.isGroup && x.group === it.route) : [];
        const grpH = it.isGroup && children.length > 0 && children.every((c) => (c.header !== undefined ? c.header : ['both', 'header', 'all'].includes(c.visibility)));
        const grpF = it.isGroup && children.length > 0 && children.every((c) => (c.footer !== undefined ? c.footer : ['footer', 'all'].includes(c.visibility)));
        const grpS = it.isGroup && children.length > 0 && children.every((c) => (c.sidebar !== undefined ? c.sidebar : ['both', 'sidebar', 'all'].includes(c.visibility)));

        return `
        <div
          draggable="true"
          data-menu-drag="${i}"
          class="flex flex-wrap items-center justify-between gap-2 p-2 rounded-lg border text-xs transition cursor-grab active:cursor-grabbing ${it.isGroup ? 'bg-violet-50/70 border-violet-200' : 'bg-white border-slate-200'} ${it.group && !it.isGroup ? 'ml-6 border-l-2 border-l-violet-400' : ''}"
        >
          <div class="flex items-center gap-2 min-w-0 flex-1">
            ${!it.isGroup ? `<input type="checkbox" data-menu-select="${escapeHtml(it.route)}" ${selSet.has(it.route) ? 'checked' : ''} class="rounded border-slate-300 text-violet-600 cursor-pointer" title="Select for bulk action" />` : ''}
            <span class="text-slate-400 select-none text-xs" title="Drag to reorder">⋮⋮</span>
            ${it.isGroup
              ? `<span class="px-1.5 py-0.5 rounded bg-violet-100 text-violet-700 text-[10px] font-extrabold uppercase">Group</span>
                 <input type="text" data-menu-prop="label" data-menu-idx="${i}" value="${escapeHtml(it.label)}" class="ds-input py-0.5 px-2 text-xs w-36 bg-white font-semibold" placeholder="Group Name" />
                 <span class="text-[10px] font-bold text-violet-600 whitespace-nowrap">${children.length} page(s)</span>
                 <button type="button" data-menu-toggle-open="${i}" class="px-1.5 py-0.5 rounded border text-[10px] font-bold cursor-pointer whitespace-nowrap ${it.defaultOpen ? 'border-violet-300 bg-violet-100 text-violet-700' : 'border-slate-200 bg-white text-slate-600'}" title="How this group starts in the sidebar. Click to switch.">${it.defaultOpen ? '▾ Starts open' : '▸ Starts closed'}</button>`
              : `<div class="flex flex-col min-w-[140px] flex-1 max-w-[200px]">
                   <input type="text" data-menu-prop="label" data-menu-idx="${i}" value="${escapeHtml(it.label)}" class="ds-input py-0.5 px-1.5 text-xs bg-white font-semibold border-transparent hover:border-slate-200 focus:border-slate-300" placeholder="Label" />
                   <input type="text" data-menu-prop="route" data-menu-idx="${i}" value="${escapeHtml(it.route)}" ${it.route === '/' ? 'readonly' : ''} class="px-1.5 text-[10px] font-mono text-slate-400 bg-transparent border-0 focus:outline-none ${it.route === '/' ? 'opacity-70' : ''}" title="Route path" />
                 </div>
                 <select data-menu-prop="group" data-menu-idx="${i}" class="ds-select py-0.5 px-1.5 text-[11px] w-32 bg-white" title="Group this page belongs to">
                   <option value="">No group</option>
                   ${items.filter((g) => g.isGroup).map((g) => `<option value="${escapeHtml(g.route)}" ${it.group === g.route ? 'selected' : ''}>${escapeHtml(g.label)}</option>`).join('')}
                 </select>
                 <input type="text" data-menu-prop="badge" data-menu-idx="${i}" value="${escapeHtml(it.badge)}" class="ds-input py-0.5 px-1.5 text-[10px] w-14 bg-white" placeholder="Badge" />`
            }
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            ${it.isGroup ? `
              <div class="flex items-center gap-1 mr-1" title="Toggle all pages in group">
                <button type="button" data-menu-group-loc="header" data-menu-idx="${i}" class="${locBtnCls(grpH)}" title="Toggle Header for all pages in group">${ICON_H}</button>
                <button type="button" data-menu-group-loc="footer" data-menu-idx="${i}" class="${locBtnCls(grpF)}" title="Toggle Footer for all pages in group">${ICON_F}</button>
                <button type="button" data-menu-group-loc="sidebar" data-menu-idx="${i}" class="${locBtnCls(grpS)}" title="Toggle Sidebar for all pages in group">${ICON_S}</button>
              </div>
            ` : `
              <div class="flex items-center gap-1 mr-1">
                <button type="button" data-menu-loc-btn="header" data-menu-idx="${i}" class="${locBtnCls(isH)}" title="Visible in Header">${ICON_H}</button>
                <button type="button" data-menu-loc-btn="footer" data-menu-idx="${i}" class="${locBtnCls(isF)}" title="Visible in Footer">${ICON_F}</button>
                <button type="button" data-menu-loc-btn="sidebar" data-menu-idx="${i}" class="${locBtnCls(isS)}" title="Visible in Sidebar">${ICON_S}</button>
              </div>
            `}
            <button type="button" data-menu-toggle-vis="${i}" class="p-1 rounded border cursor-pointer flex items-center justify-center ${it.visibility === 'hidden' ? 'border-amber-300 bg-amber-50 text-amber-700' : 'border-emerald-200 bg-emerald-50 text-emerald-700'}" title="${it.visibility === 'hidden' ? 'Hidden — click to show' : 'Visible — click to hide'}">${it.visibility === 'hidden' ? EYE_OFF_SVG : EYE_OPEN_SVG}</button>
            <button type="button" data-menu-move="up" data-menu-idx="${i}" ${i === 0 ? 'disabled' : ''} class="px-1.5 py-0.5 rounded border border-slate-200 bg-white text-[10px] font-bold disabled:opacity-40 cursor-pointer">↑</button>
            <button type="button" data-menu-move="down" data-menu-idx="${i}" ${i === items.length - 1 ? 'disabled' : ''} class="px-1.5 py-0.5 rounded border border-slate-200 bg-white text-[10px] font-bold disabled:opacity-40 cursor-pointer">↓</button>
            ${it.route !== '/' ? `<button type="button" data-menu-del="${i}" class="px-1.5 py-0.5 rounded bg-red-50 text-red-600 text-[10px] font-bold cursor-pointer" title="Delete">✕</button>` : ''}
          </div>
        </div>
      `;
      }).join('');
    };

    document.getElementById('tplMenuToolBtn')?.addEventListener('click', () => {
      renderMenuModal();
      document.getElementById('tplMenuModal')?.classList.remove('hidden');
    });

    document.getElementById('tplMenuModalCloseBtn')?.addEventListener('click', () => {
      document.getElementById('tplMenuModal')?.classList.add('hidden');
    });

    document.getElementById('tplMenuSearchInput')?.addEventListener('input', () => {
      renderMenuModal();
    });

    document.getElementById('tplMenuBulkBar')?.addEventListener('click', async (e) => {
      const btn = e.target.closest('[data-bulk-act]');
      if (!btn) return;
      const act = btn.dataset.bulkAct;
      const selSet = window.__selectedMenuRoutes || new Set();
      if (act === 'clear') {
        selSet.clear();
        renderMenuModal();
        return;
      }
      const t = getActivePreviewTenant();
      if (!t || selSet.size === 0) return;
      let items = getMenuItems(t);
      let deleteRouteFolders = [];
      if (act === 'delete') {
        const toDelete = items.filter((it) => !it.isGroup && it.route !== '/' && selSet.has(it.route)).map((it) => it.route);
        if (toDelete.length === 0) return;
        const alsoDeleteFolders = window.confirm(`Remove ${toDelete.length} page(s) from the menu?\n\nClick OK to ALSO delete their Next.js route folders from disk, or Cancel to keep the folders.`);
        if (alsoDeleteFolders) deleteRouteFolders = toDelete;
        items = items.filter((it) => it.route === '/' || !selSet.has(it.route));
        selSet.clear();
      } else {
        items.forEach((it) => {
          if (it.isGroup || !selSet.has(it.route)) return;
          if (act === 'show') { it.visibility = 'both'; it.header = true; it.sidebar = true; }
          else if (act === 'hide') { it.visibility = 'hidden'; it.header = false; it.footer = false; it.sidebar = false; }
          else if (act === 'header' || act === 'footer' || act === 'sidebar') {
            const h = it.header !== undefined ? Boolean(it.header) : ['both', 'header', 'all'].includes(it.visibility);
            const f = it.footer !== undefined ? Boolean(it.footer) : ['footer', 'all'].includes(it.visibility);
            const s = it.sidebar !== undefined ? Boolean(it.sidebar) : ['both', 'sidebar', 'all'].includes(it.visibility);
            it.header = act === 'header' ? !h : h;
            it.footer = act === 'footer' ? !f : f;
            it.sidebar = act === 'sidebar' ? !s : s;
            if (!it.header && !it.footer && !it.sidebar) it.visibility = 'hidden';
            else if (it.header && it.footer && it.sidebar) it.visibility = 'all';
            else if (it.header && it.sidebar) it.visibility = 'both';
            else if (it.header) it.visibility = 'header';
            else if (it.sidebar) it.visibility = 'sidebar';
            else if (it.footer) it.visibility = 'footer';
          }
        });
      }
      await saveMenuItems(t, items, deleteRouteFolders.length ? { deleteRouteFolders } : {});
    });

    document.getElementById('tplMenuExportBtn')?.addEventListener('click', () => {
      const t = getActivePreviewTenant();
      if (!t) return;
      const items = getMenuItems(t).filter((it) => !it.isGroup);
      const groupLabels = new Map(getMenuItems(t).filter((g) => g.isGroup).map((g) => [g.route, g.label]));
      const lines = ['Route,Label,Group,Header,Footer,Sidebar,Badge,Visible'];
      items.forEach((it) => {
        const h = it.header !== undefined ? Boolean(it.header) : ['both', 'header', 'all'].includes(it.visibility);
        const f = it.footer !== undefined ? Boolean(it.footer) : ['footer', 'all'].includes(it.visibility);
        const s = it.sidebar !== undefined ? Boolean(it.sidebar) : ['both', 'sidebar', 'all'].includes(it.visibility);
        const gName = it.group ? (groupLabels.get(it.group) || '') : '';
        const vis = it.visibility !== 'hidden';
        lines.push([it.route, it.label, gName, h, f, s, it.badge || '', vis].map((v) => `"${String(v).replace(/"/g, '""')}"`).join(','));
      });
      const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${t.slug || 'tenant'}-sitemap.csv`;
      a.click();
      URL.revokeObjectURL(url);
    });

    document.getElementById('tplMenuSaveBtn')?.addEventListener('click', async () => {
      const t = getActivePreviewTenant();
      if (!t) return;
      const items = getMenuItems(t);
      await saveMenuItems(t, items);
      openOrRefreshTenantPage(t, tplState.activeRoute || '/');
      toast('Menu saved!', 'success');
    });

    document.getElementById('tplMenuAddBtn')?.addEventListener('click', async () => {
      const t = getActivePreviewTenant();
      const pSel = document.getElementById('tplMenuAddPageSelect');
      const cInp = document.getElementById('tplMenuCustomRouteInput');
      const lInp = document.getElementById('tplMenuAddLabelInput');
      const rawCustom = (cInp?.value || '').trim();
      const clean = rawCustom
        ? '/' + rawCustom.toLowerCase().replace(/^\/+/, '').replace(/[^a-z0-9-_\/]/g, '-')
        : (pSel?.value || '');
      if (!t || !clean) return;
      const items = getMenuItems(t);
      if (!items.some((x) => x.route === clean)) {
        items.push({ route: clean, isGroup: false, label: (lInp?.value || '').trim() || (clean === '/' ? 'Home' : clean.replace(/^\/+/, '')), visibility: 'both', badge: '', indent: 0 });
        if (cInp) cInp.value = '';
        if (lInp) lInp.value = '';
        await saveMenuItems(t, items);
      }
    });

    document.getElementById('tplMenuAddGroupBtn')?.addEventListener('click', async () => {
      const t = getActivePreviewTenant();
      const lInp = document.getElementById('tplMenuAddLabelInput');
      const label = (lInp?.value || '').trim() || `Section ${Date.now().toString().slice(-3)}`;
      if (!t) return;
      const key = `group:${label.toLowerCase().replace(/[^a-z0-9-_]/g, '-')}-${Date.now().toString().slice(-3)}`;
      const items = getMenuItems(t);
      items.push({ route: key, isGroup: true, label, visibility: 'both', badge: '', indent: 0 });
      if (lInp) lInp.value = '';
      await saveMenuItems(t, items);
    });

    document.getElementById('tplMenuDownloadTplBtn')?.addEventListener('click', () => {
      const csv = [
        'Route,Label,Placement,Group,Badge,Visible',
        '/dashboard,Dashboard,Header + Side,Overview,,true',
        '/clients,Clients,Side Only,Clients & Brands,,true',
        '/content-library,Content Library,Side Only,Content & Production,,true',
        '/approvals,Approvals,Side Only,Publishing & Approvals,New,true'
      ].join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'sitemap-template.csv';
      a.click();
      URL.revokeObjectURL(url);
    });

    const parseCsvRows = (text) => {
      const lines = text.split(/\r?\n/).filter((l) => l.trim().length > 0);
      if (lines.length < 2) return [];
      const splitLine = (line) => {
        const out = [];
        let cur = '';
        let inQuotes = false;
        for (let i = 0; i < line.length; i++) {
          const ch = line[i];
          if (ch === '"') {
            if (inQuotes && line[i + 1] === '"') { cur += '"'; i++; }
            else { inQuotes = !inQuotes; }
          } else if (ch === ',' && !inQuotes) {
            out.push(cur.trim());
            cur = '';
          } else {
            cur += ch;
          }
        }
        out.push(cur.trim());
        return out;
      };
      const headers = splitLine(lines[0]).map((h) => h.toLowerCase());
      return lines.slice(1).map((line) => {
        const cols = splitLine(line);
        const obj = {};
        headers.forEach((h, idx) => { obj[h] = cols[idx] ?? ''; });
        return obj;
      });
    };

    const loadSheetJs = () => new Promise((resolve, reject) => {
      if (window.XLSX) return resolve(window.XLSX);
      const script = document.createElement('script');
      script.src = 'https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js';
      script.onload = () => resolve(window.XLSX);
      script.onerror = () => reject(new Error('Failed to load Excel parser (SheetJS).'));
      document.head.appendChild(script);
    });

    document.getElementById('tplMenuImportBtn')?.addEventListener('click', () => {
      document.getElementById('tplMenuImportInput')?.click();
    });

    document.getElementById('tplMenuImportInput')?.addEventListener('change', async (e) => {
      const input = e.target;
      const file = input?.files?.[0];
      const t = getActivePreviewTenant();
      if (!file || !t) return;
      try {
        let rawRows = [];
        if (file.name.toLowerCase().endsWith('.csv')) {
          rawRows = parseCsvRows(await file.text());
        } else {
          const XLSX = await loadSheetJs();
          const buf = await file.arrayBuffer();
          const wb = XLSX.read(buf, { type: 'array' });
          const firstSheet = wb.Sheets[wb.SheetNames[0]];
          const jsonRows = XLSX.utils.sheet_to_json(firstSheet, { defval: '' });
          rawRows = jsonRows.map((r) => {
            const norm = {};
            Object.keys(r).forEach((k) => { norm[k.toLowerCase().trim()] = String(r[k] ?? '').trim(); });
            return norm;
          });
        }

        if (!rawRows.length) {
          toast('No rows found in the uploaded file.', 'error');
          return;
        }

        const items = getMenuItems(t);
        const groupMap = new Map(items.filter((it) => it.isGroup).map((it) => [it.label.toLowerCase(), it.route]));
        let addedCount = 0;
        let updatedCount = 0;

        rawRows.forEach((row) => {
          const rawRoute = (row.route || row.path || '').trim();
          if (!rawRoute) return;
          const cleanRoute = rawRoute === '/' ? '/' : '/' + rawRoute.toLowerCase().replace(/^\/+/, '').replace(/[^a-z0-9-_\/\[\]]/g, '-');
          const label = (row.label || row['page name'] || row['label / page name'] || '').trim() || (cleanRoute === '/' ? 'Home' : cleanRoute.replace(/^\/+/, ''));
          const groupName = (row.group || row['nav group'] || '').trim();
          const badge = (row.badge || '').trim();
          const visibleRaw = (row.visible || 'true').toLowerCase();
          const toBool = (val, fallback) => {
            if (val === undefined || val === '') return fallback;
            const v = String(val).toLowerCase().trim();
            return v === 'true' || v === '1' || v === 'yes' || v === 'y';
          };

          const hasSeparateCols = row.header !== undefined || row.footer !== undefined || row.sidebar !== undefined;
          let showHeader = true;
          let showFooter = true;
          let showSidebar = true;
          let visibility = 'both';

          if (visibleRaw === 'false' || visibleRaw === '0' || visibleRaw === 'no') {
            showHeader = false;
            showFooter = false;
            showSidebar = false;
            visibility = 'hidden';
          } else if (hasSeparateCols) {
            showHeader = toBool(row.header, true);
            showFooter = toBool(row.footer, true);
            showSidebar = toBool(row.sidebar, true);
            if (!showHeader && !showFooter && !showSidebar) visibility = 'hidden';
            else if (showHeader && showSidebar && showFooter) visibility = 'all';
            else if (showHeader && showSidebar) visibility = 'both';
            else if (showHeader) visibility = 'header';
            else if (showSidebar) visibility = 'sidebar';
            else if (showFooter) visibility = 'footer';
          } else {
            const placementRaw = (row.placement || row['nav placement'] || 'both').toLowerCase();
            if (placementRaw.includes('hidden')) {
              showHeader = false; showFooter = false; showSidebar = false; visibility = 'hidden';
            } else if (placementRaw.includes('header only') || placementRaw === 'header' || placementRaw.includes('top nav')) {
              showHeader = true; showFooter = false; showSidebar = false; visibility = 'header';
            } else if (placementRaw.includes('side only') || placementRaw === 'sidebar') {
              showHeader = false; showFooter = false; showSidebar = true; visibility = 'sidebar';
            } else if (placementRaw.includes('footer')) {
              showHeader = false; showFooter = true; showSidebar = false; visibility = 'footer';
            }
          }

          let groupKey = '';
          if (groupName) {
            const gLower = groupName.toLowerCase();
            if (!groupMap.has(gLower)) {
              const newKey = `group:${gLower.replace(/[^a-z0-9-_]/g, '-')}-${Date.now().toString().slice(-3)}`;
              groupMap.set(gLower, newKey);
              items.push({ route: newKey, isGroup: true, label: groupName, visibility: 'both', badge: '', indent: 0 });
            }
            groupKey = groupMap.get(gLower);
          }

          const existingItem = items.find((x) => x.route === cleanRoute);
          if (!existingItem) {
            items.push({
              route: cleanRoute,
              isGroup: false,
              label,
              visibility,
              badge,
              group: groupKey,
              indent: groupKey ? 1 : 0
            });
            addedCount++;
          } else {
            existingItem.label = label;
            existingItem.visibility = visibility;
            existingItem.badge = badge;
            existingItem.group = groupKey;
            existingItem.indent = groupKey ? 1 : 0;
            updatedCount++;
          }

          const layoutTpl = (row['layout template'] || row.layout || '').trim().toLowerCase();
          if (layoutTpl) {
            t.routeLayouts = t.routeLayouts || {};
            t.routeLayouts[cleanRoute] = {
              ...(t.routeLayouts[cleanRoute] || {}),
              sidebarTemplate: layoutTpl.includes('no sidebar') ? 'none' : 'classic-card'
            };
          }
        });

        await saveMenuItems(t, items);
        toast(`Imported ${addedCount} new, updated ${updatedCount} existing page(s) from ${file.name}.`, 'success');
      } catch (err) {
        toast(err.message || 'Failed to import file.', 'error');
      } finally {
        input.value = '';
      }
    });

    let draggedMenuIdx = null;
    const menuListEl = document.getElementById('tplMenuModalList');
    menuListEl?.addEventListener('dragstart', (e) => {
      const row = e.target.closest('[data-menu-drag]');
      if (!row) return;
      draggedMenuIdx = Number(row.dataset.menuDrag);
      row.classList.add('opacity-50');
    });
    menuListEl?.addEventListener('dragover', (e) => {
      if (draggedMenuIdx === null) return;
      const row = e.target.closest('[data-menu-drag]');
      if (!row) return;
      e.preventDefault();
      menuListEl.querySelectorAll('[data-menu-drag]').forEach((el) => { el.style.borderTop = ''; });
      row.style.borderTop = '2px solid var(--ds-brand-primary)';
    });
    menuListEl?.addEventListener('drop', async (e) => {
      if (draggedMenuIdx === null) return;
      const row = e.target.closest('[data-menu-drag]');
      const t = getActivePreviewTenant();
      const from = draggedMenuIdx;
      draggedMenuIdx = null;
      if (!row || !t) { renderMenuModal(); return; }
      e.preventDefault();
      const to = Number(row.dataset.menuDrag);
      if (from === to) { renderMenuModal(); return; }
      const items = getMenuItems(t);
      const [moved] = items.splice(from, 1);
      items.splice(to, 0, moved);
      await saveMenuItems(t, items);
    });
    menuListEl?.addEventListener('dragend', () => {
      draggedMenuIdx = null;
      menuListEl.querySelectorAll('[data-menu-drag]').forEach((el) => { el.style.borderTop = ''; el.classList.remove('opacity-50'); });
    });

    menuListEl?.addEventListener('change', async (e) => {
      const selEl = e.target.closest('[data-menu-select]');
      if (selEl) {
        const route = selEl.dataset.menuSelect;
        if (!window.__selectedMenuRoutes) window.__selectedMenuRoutes = new Set();
        if (selEl.checked) window.__selectedMenuRoutes.add(route);
        else window.__selectedMenuRoutes.delete(route);
        renderMenuModal();
        return;
      }

      const locEl = e.target.closest('[data-menu-loc]');
      if (locEl) {
        const t = getActivePreviewTenant();
        if (!t) return;
        const items = getMenuItems(t);
        const idx = Number(locEl.dataset.menuIdx);
        const item = items[idx];
        if (!item) return;
        const row = locEl.closest('[data-menu-drag]');
        const h = Boolean(row?.querySelector('[data-menu-loc="header"]')?.checked);
        const f = Boolean(row?.querySelector('[data-menu-loc="footer"]')?.checked);
        const s = Boolean(row?.querySelector('[data-menu-loc="sidebar"]')?.checked);
        item.header = h;
        item.footer = f;
        item.sidebar = s;
        if (!h && !f && !s) item.visibility = 'hidden';
        else if (h && f && s) item.visibility = 'all';
        else if (h && s) item.visibility = 'both';
        else if (h) item.visibility = 'header';
        else if (s) item.visibility = 'sidebar';
        else if (f) item.visibility = 'footer';
        await saveMenuItems(t, items);
        return;
      }

      const el = e.target.closest('[data-menu-prop]');
      if (!el) return;
      const t = getActivePreviewTenant();
      if (!t) return;
      const items = getMenuItems(t);
      const idx = Number(el.dataset.menuIdx);
      const prop = el.dataset.menuProp;
      if (!items[idx]) return;
      if (prop === 'route') {
        const oldRoute = items[idx].route;
        if (oldRoute === '/') return;
        const clean = '/' + el.value.trim().toLowerCase().replace(/^\/+/, '').replace(/[^a-z0-9-_\/]/g, '-');
        if (!clean || clean === '/' || items.some((x, i) => i !== idx && x.route === clean)) {
          renderMenuModal();
          return;
        }
        items[idx].route = clean;
        if (t.routeSections && t.routeSections[oldRoute]) {
          t.routeSections[clean] = t.routeSections[oldRoute];
          delete t.routeSections[oldRoute];
        }
      } else {
        items[idx][prop] = el.value;
      }
      await saveMenuItems(t, items);
    });

    menuListEl?.addEventListener('click', async (e) => {
      const t = getActivePreviewTenant();
      if (!t) return;
      let items = getMenuItems(t);
      const locBtn = e.target.closest('[data-menu-loc-btn]');
      if (locBtn) {
        const idx = Number(locBtn.dataset.menuIdx);
        const loc = locBtn.dataset.menuLocBtn;
        const item = items[idx];
        if (!item) return;
        const h = item.header !== undefined ? Boolean(item.header) : ['both', 'header', 'all'].includes(item.visibility);
        const f = item.footer !== undefined ? Boolean(item.footer) : ['footer', 'all'].includes(item.visibility);
        const s = item.sidebar !== undefined ? Boolean(item.sidebar) : ['both', 'sidebar', 'all'].includes(item.visibility);
        item.header = loc === 'header' ? !h : h;
        item.footer = loc === 'footer' ? !f : f;
        item.sidebar = loc === 'sidebar' ? !s : s;
        if (!item.header && !item.footer && !item.sidebar) item.visibility = 'hidden';
        else if (item.header && item.footer && item.sidebar) item.visibility = 'all';
        else if (item.header && item.sidebar) item.visibility = 'both';
        else if (item.header) item.visibility = 'header';
        else if (item.sidebar) item.visibility = 'sidebar';
        else if (item.footer) item.visibility = 'footer';
        await saveMenuItems(t, items);
        return;
      }

      const grpLocBtn = e.target.closest('[data-menu-group-loc]');
      if (grpLocBtn) {
        const idx = Number(grpLocBtn.dataset.menuIdx);
        const loc = grpLocBtn.dataset.menuGroupLoc;
        const grp = items[idx];
        if (!grp) return;
        const children = items.filter((x) => !x.isGroup && x.group === grp.route);
        const allActive = children.length > 0 && children.every((c) => {
          if (loc === 'header') return c.header !== undefined ? c.header : ['both', 'header', 'all'].includes(c.visibility);
          if (loc === 'footer') return c.footer !== undefined ? c.footer : ['footer', 'all'].includes(c.visibility);
          return c.sidebar !== undefined ? c.sidebar : ['both', 'sidebar', 'all'].includes(c.visibility);
        });
        const nextVal = !allActive;
        children.forEach((c) => {
          const h = c.header !== undefined ? Boolean(c.header) : ['both', 'header', 'all'].includes(c.visibility);
          const f = c.footer !== undefined ? Boolean(c.footer) : ['footer', 'all'].includes(c.visibility);
          const s = c.sidebar !== undefined ? Boolean(c.sidebar) : ['both', 'sidebar', 'all'].includes(c.visibility);
          c.header = loc === 'header' ? nextVal : h;
          c.footer = loc === 'footer' ? nextVal : f;
          c.sidebar = loc === 'sidebar' ? nextVal : s;
          if (!c.header && !c.footer && !c.sidebar) c.visibility = 'hidden';
          else if (c.header && c.footer && c.sidebar) c.visibility = 'all';
          else if (c.header && c.sidebar) c.visibility = 'both';
          else if (c.header) c.visibility = 'header';
          else if (c.sidebar) c.visibility = 'sidebar';
          else if (c.footer) c.visibility = 'footer';
        });
        await saveMenuItems(t, items);
        return;
      }

      const visBtn = e.target.closest('[data-menu-toggle-vis]');
      const openBtn = e.target.closest('[data-menu-toggle-open]');
      const moveBtn = e.target.closest('[data-menu-move]');
      const delBtn = e.target.closest('[data-menu-del]');
      if (visBtn) {
        const idx = Number(visBtn.dataset.menuToggleVis);
        if (!items[idx]) return;
        items[idx].visibility = items[idx].visibility === 'hidden' ? 'both' : 'hidden';
      } else if (openBtn) {
        const idx = Number(openBtn.dataset.menuToggleOpen);
        if (!items[idx]?.isGroup) return;
        items[idx].defaultOpen = !items[idx].defaultOpen;
      } else if (moveBtn) {
        const moved = moveMenuItem(items, Number(moveBtn.dataset.menuIdx), moveBtn.dataset.menuMove);
        if (!moved) return;
        items = moved;
      } else if (delBtn) {
        const idx = Number(delBtn.dataset.menuDel);
        const item = items[idx];
        if (!item || item.route === '/') return;
        if (item.isGroup) {
          const count = items.filter((x) => !x.isGroup && x.group === item.route).length;
          if (!window.confirm(`Delete group "${item.label}"?\n\nIts ${count} page(s) are kept and become ungrouped.`)) return;
          items.splice(idx, 1);
        } else {
          await deleteMenuPage(t, item);
          return;
        }
      } else {
        return;
      }
      await saveMenuItems(t, items);
    });

    // Moves keep blocks intact: a group moves together with its pages, an ungrouped page jumps a
    // whole group, and a grouped page moves only among its own group's pages.
    // Returns the new list, or null when the move isn't possible.
    function moveMenuItem(list, idx, dir) {
      const item = list[idx];
      if (!item) return null;
      const step = dir === 'up' ? -1 : 1;

      if (!item.isGroup && item.group) {
        const siblings = list.map((x, i) => (x.group === item.group && !x.isGroup ? i : -1)).filter((i) => i >= 0);
        const pos = siblings.indexOf(idx);
        const swapWith = siblings[pos + step];
        if (swapWith === undefined) return null;
        const next = list.slice();
        [next[idx], next[swapWith]] = [next[swapWith], next[idx]];
        return next;
      }

      // Top-level blocks: [group + its pages] or [single ungrouped page].
      const blocks = [];
      list.forEach((x) => {
        if (x.isGroup || !x.group) blocks.push([x]);
        else if (blocks.length) blocks[blocks.length - 1].push(x);
      });
      const b = blocks.findIndex((blk) => blk[0] === item);
      const target = b + step;
      if (b < 0 || target < 0 || target >= blocks.length) return null;
      [blocks[b], blocks[target]] = [blocks[target], blocks[b]];
      return blocks.flat();
    }

    // Deleting a page asks first, then removes its page file, menu entry and saved sections on the server.
    async function deleteMenuPage(t, item) {
      const ok = window.confirm(
        `Delete page ${item.route}?\n\n` +
        'This removes the menu link, deletes the page file from the tenant project, and removes its saved sections.\n\n' +
        'This cannot be undone.'
      );
      if (!ok) return;
      if (!t.id || !api?.deleteProjectRoute) {
        // Unsaved/sample tenant: nothing on disk, so just drop it from the menu.
        await saveMenuItems(t, getMenuItems(t).filter((x) => x.route !== item.route));
        return;
      }
      try {
        const res = await api.deleteProjectRoute(t.id, item.route);
        if (res?.project) Object.assign(t, res.project);
        toast(`Deleted page ${item.route}${res?.deleted?.length ? ` (${res.deleted.join(', ')})` : ''}`, 'success');
      } catch (err) {
        toast(err.message || 'Failed to delete page.', 'error');
        return;
      }
      if (tplState.activeRoute === item.route) tplState.activeRoute = '/';
      syncAllRouteDropdowns(t, Array.isArray(t.routes) && t.routes.length ? t.routes : ['/']);
      renderMenuModal();
      renderLayoutTemplatesSection();
    }

    document.getElementById('tplNewRouteSaveBtn')?.addEventListener('click', saveNewRoute);

    const pageActionsBtn = document.getElementById('tplPageActionsBtn');
    const pageActionsMenu = document.getElementById('tplPageActionsMenu');
    pageActionsBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      pageActionsMenu?.classList.toggle('hidden');
    });
    pageActionsMenu?.addEventListener('click', () => pageActionsMenu.classList.add('hidden'));

    const compCatMenuBtn = document.getElementById('compCatMenuBtn');
    const compCatMenu = document.getElementById('compCatMenu');
    compCatMenuBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      compCatMenu?.classList.toggle('hidden');
    });
    compCatMenu?.addEventListener('click', () => compCatMenu.classList.add('hidden'));

    document.addEventListener('click', () => {
      pageActionsMenu?.classList.add('hidden');
      compCatMenu?.classList.add('hidden');
    });

    const normalizeRouteSlug = (raw) => {
      const cleaned = String(raw || '').trim().replace(/\s+/g, '-').toLowerCase();
      if (!cleaned) return null;
      return cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
    };

    document.getElementById('tplRenameRouteBtn')?.addEventListener('click', async () => {
      const tenant = getActivePreviewTenant();
      const oldRoute = tplState.activeRoute || '/';
      if (!tenant) return;
      if (oldRoute === '/') {
        window.alert('The Home route (/) cannot be renamed.');
        return;
      }
      const nextRaw = window.prompt(`Rename page "${oldRoute}" to:`, oldRoute);
      const newRoute = normalizeRouteSlug(nextRaw);
      if (!newRoute || newRoute === oldRoute) return;
      const routes = Array.isArray(tenant.routes) ? [...tenant.routes] : ['/'];
      if (routes.includes(newRoute)) {
        window.alert(`Page "${newRoute}" already exists.`);
        return;
      }
      const nextRoutes = routes.map((r) => (r === oldRoute ? newRoute : r));
      const nextRouteSections = { ...(tenant.routeSections || {}) };
      if (nextRouteSections[oldRoute] !== undefined) {
        nextRouteSections[newRoute] = nextRouteSections[oldRoute];
        delete nextRouteSections[oldRoute];
      }
      const nextRouteLayouts = { ...(tenant.routeLayouts || {}) };
      if (nextRouteLayouts[oldRoute] !== undefined) {
        nextRouteLayouts[newRoute] = nextRouteLayouts[oldRoute];
        delete nextRouteLayouts[oldRoute];
      }
      const nextMenuMeta = { ...(tenant.menuMeta || {}) };
      if (nextMenuMeta[oldRoute] !== undefined) {
        nextMenuMeta[newRoute] = nextMenuMeta[oldRoute];
        delete nextMenuMeta[oldRoute];
      }
      tplState.activeRoute = newRoute;
      await applyTemplateToSelectedTenant({
        routes: nextRoutes,
        routeSections: nextRouteSections,
        routeLayouts: nextRouteLayouts,
        menuMeta: nextMenuMeta
      });
    });

    document.getElementById('tplDuplicateRouteBtn')?.addEventListener('click', async () => {
      const tenant = getActivePreviewTenant();
      const srcRoute = tplState.activeRoute || '/';
      if (!tenant) return;
      const suggested = `${srcRoute === '/' ? '/home' : srcRoute}-copy`;
      const nextRaw = window.prompt(`Duplicate "${srcRoute}" as:`, suggested);
      const newRoute = normalizeRouteSlug(nextRaw);
      if (!newRoute) return;
      const routes = Array.isArray(tenant.routes) ? [...tenant.routes] : ['/'];
      if (routes.includes(newRoute)) {
        window.alert(`Page "${newRoute}" already exists.`);
        return;
      }
      const nextRoutes = [...routes, newRoute];
      const nextRouteSections = { ...(tenant.routeSections || {}) };
      const srcSections = Array.isArray(nextRouteSections[srcRoute])
        ? nextRouteSections[srcRoute]
        : (srcRoute === '/' && Array.isArray(tenant.sections) ? tenant.sections : []);
      nextRouteSections[newRoute] = JSON.parse(JSON.stringify(srcSections));
      const nextRouteLayouts = { ...(tenant.routeLayouts || {}) };
      if (nextRouteLayouts[srcRoute]) {
        nextRouteLayouts[newRoute] = { ...nextRouteLayouts[srcRoute] };
      }
      const nextMenuMeta = { ...(tenant.menuMeta || {}) };
      if (nextMenuMeta[srcRoute]) {
        nextMenuMeta[newRoute] = { ...nextMenuMeta[srcRoute] };
      }
      tplState.activeRoute = newRoute;
      await applyTemplateToSelectedTenant({
        routes: nextRoutes,
        routeSections: nextRouteSections,
        routeLayouts: nextRouteLayouts,
        menuMeta: nextMenuMeta
      });
    });

    const undoStack = [];
    const pushUndoSnapshot = () => {
      const t = getActivePreviewTenant();
      if (!t) return;
      undoStack.push({
        slug: t.slug,
        routeSections: JSON.parse(JSON.stringify(t.routeSections || {})),
        routeLayouts: JSON.parse(JSON.stringify(t.routeLayouts || {})),
        sections: JSON.parse(JSON.stringify(t.sections || []))
      });
      if (undoStack.length > 20) undoStack.shift();
      const undoBtn = document.getElementById('tplUndoBtn');
      if (undoBtn) {
        undoBtn.disabled = false;
        undoBtn.classList.remove('opacity-40');
      }
    };

    const runUndo = async () => {
      const snap = undoStack.pop();
      if (!snap) return;
      const undoBtn = document.getElementById('tplUndoBtn');
      if (undoBtn && undoStack.length === 0) {
        undoBtn.disabled = true;
        undoBtn.classList.add('opacity-40');
      }
      await applyTemplateToSelectedTenant({
        routeSections: snap.routeSections,
        routeLayouts: snap.routeLayouts,
        sections: snap.sections
      });
    };

    document.getElementById('tplUndoBtn')?.addEventListener('click', runUndo);
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) {
        if (undoStack.length > 0) {
          e.preventDefault();
          runUndo();
        }
      }
    });

    document.getElementById('tplOpenLivePageBtn')?.addEventListener('click', () => {
      const t = getActivePreviewTenant();
      const route = tplState.activeRoute || '/';
      if (!t) return;
      const url = `http://127.0.0.1:3100/${t.slug}${route === '/' ? '' : route}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    });

    const CUSTOM_TPL_KEY = 'ds_custom_global_templates_v1';
    const loadCustomTemplates = () => {
      try {
        const raw = localStorage.getItem(CUSTOM_TPL_KEY);
        const arr = raw ? JSON.parse(raw) : [];
        return Array.isArray(arr) ? arr : [];
      } catch {
        return [];
      }
    };

    const GLOBAL_PAGE_TEMPLATES = [
      {
        id: 'agency-landing',
        name: 'Agency & Digital Business Landing',
        badge: '5 Sections',
        desc: 'Centered gradient hero, 4-col stats, 6-card services grid, 3-step process, and CTA banner.',
        sidebar: 'none',
        sections: [
          { type: 'hero', variant: 'centered-gradient', props: { badge: 'DESIGN • DIGITAL • BUSINESS', title: 'Digital Products & Systems Built to Move Businesses Forward.', subtitle: 'One connected partner from brand identity and UI/UX to frontend execution.', primaryCta: 'Explore Services', secondaryCta: 'Build Your Solution' } },
          { type: 'stats', variant: '4-col', props: { items: [{ label: 'Active Projects', value: '24' }, { label: 'In Review', value: '08' }, { label: 'Delivery Rate', value: '92%' }, { label: 'Process Steps', value: '7' }] } },
          { type: 'features', variant: '3-col', props: { title: 'Specialist Capabilities', subtitle: 'Design, technology, and business understanding together.', items: [{ title: 'Brand Communication', description: 'Identity, presentations, and campaigns.' }, { title: 'UI/UX & Product Design', description: 'Research, UX strategy, and interfaces.' }, { title: 'Frontend Engineering', description: 'Responsive, accessible React & Next.js apps.' }] } },
          { type: 'cta', variant: 'banner', props: { title: 'Let’s build something that works.', subtitle: 'A clear brief. A considered solution. A dependable partner.', primaryCta: 'Start a Conversation', secondaryCta: 'View Packages' } }
        ]
      },
      {
        id: 'saas-launch',
        name: 'SaaS Product Launch',
        badge: '4 Sections',
        desc: 'Split hero, 3-col feature highlights, pricing tiers, and conversion CTA.',
        sidebar: 'none',
        sections: [
          { type: 'hero', variant: 'split', props: { badge: 'NEW RELEASE', title: 'Ship Enterprise Workflows 10x Faster', subtitle: 'Unified design tokens, multi-tenant routing, and production-ready components.', primaryCta: 'Start Free Trial', secondaryCta: 'View Pricing' } },
          { type: 'features', variant: '3-col', props: { title: 'Everything you need to ship', subtitle: 'Modular capabilities designed for high-velocity teams.', items: [{ title: 'Instant Token Sync', description: 'Update colors and typography across tenants in real time.' }, { title: 'Multi-Tenant Routing', description: 'Isolated tenant configs on a shared Next.js runtime.' }, { title: 'Enterprise Security', description: 'Role-based access, audit trails, and WCAG AA compliance.' }] } },
          { type: 'pricing', variant: '3-col', props: { title: 'Simple, transparent pricing' } },
          { type: 'cta', variant: 'banner', props: { title: 'Ready to get started?', subtitle: 'Launch your first workspace in minutes.', primaryCta: 'Create Workspace', secondaryCta: 'Book Demo' } }
        ]
      },
      {
        id: 'ops-dashboard',
        name: 'Operations & Analytics Overview',
        badge: 'With Sidebar',
        desc: 'Classic left sidebar with KPI stats and feature/module cards.',
        sidebar: 'classic-card',
        sections: [
          { type: 'stats', variant: '4-col', props: { items: [{ label: 'Total Users', value: '12,480' }, { label: 'Active Sessions', value: '1,340' }, { label: 'Uptime', value: '99.98%' }, { label: 'Open Tasks', value: '18' }] } },
          { type: 'features', variant: '3-col', props: { title: 'Workspace Modules', subtitle: 'Quick access to core operational workflows.', items: [{ title: 'User Management', description: 'Roles, permissions, and team invites.' }, { title: 'Billing & Usage', description: 'Invoices, quotas, and plan upgrades.' }, { title: 'Audit Logs', description: 'Real-time activity and compliance history.' }] } }
        ]
      },
      {
        id: 'data-table-filters',
        name: 'Workspace Shell (Data Table + Filters)',
        badge: 'With Sidebar',
        desc: 'Left sidebar with searchable, filterable data table and action bar.',
        sidebar: 'classic-card',
        sections: [
          { type: 'features', variant: '3-col', props: { title: 'Directory & Filters', subtitle: 'Filterable records with status, owner, and quick actions.', items: [{ title: 'Search & Filters', description: 'Filter by status, industry, plan, or assignee.' }, { title: 'Bulk Actions', description: 'Archive, restore, or export selected rows.' }, { title: 'Detail Drawer', description: 'Click any row to inspect or edit.' }] } }
        ]
      },
      {
        id: 'split-inbox-preview',
        name: 'Workspace Shell (Split Inbox + Preview)',
        badge: 'With Sidebar',
        desc: 'Approval inbox with queue list on the left and side-by-side creative preview.',
        sidebar: 'classic-card',
        sections: [
          { type: 'stats', variant: '4-col', props: { items: [{ label: 'Pending', value: '12' }, { label: 'Overdue', value: '2' }, { label: 'Approved', value: '38' }, { label: 'Changes Requested', value: '4' }] } },
          { type: 'features', variant: '3-col', props: { title: 'Approval Workflow', subtitle: 'Review creative, caption, CTA, and platform variants.', items: [{ title: 'Creative Preview', description: 'Side-by-side post preview.' }, { title: 'Approve / Reject', description: 'One-click decision with audit trail.' }, { title: 'Share Link', description: 'Token-gated client approval link.' }] } }
        ]
      },
      {
        id: 'tabbed-settings',
        name: 'Workspace Shell (Tabbed Settings)',
        badge: 'With Sidebar',
        desc: 'Tabbed workspace settings for profile, branding, integrations, and audit logs.',
        sidebar: 'classic-card',
        sections: [
          { type: 'features', variant: '3-col', props: { title: 'Workspace Configuration', subtitle: 'Manage team, branding, and connected accounts.', items: [{ title: 'General & Branding', description: 'Logo, colors, and custom domain.' }, { title: 'Integrations', description: 'OAuth connections and webhooks.' }, { title: 'Audit Logs', description: 'Security and activity history.' }] } }
        ]
      },
      {
        id: 'blank-canvas',
        name: 'Blank Canvas',
        badge: 'Empty',
        desc: 'Clear all sections on the current page to build from scratch.',
        sidebar: 'classic-card',
        sections: []
      }
    ];

    const galleryModal = document.getElementById('tplGalleryModal');
    const galleryGrid = document.getElementById('tplGalleryGrid');
    const renderGallery = () => {
      if (!galleryGrid) return;
      const allTemplates = [...loadCustomTemplates(), ...GLOBAL_PAGE_TEMPLATES];
      const renderTemplateWireframe = (tpl) => {
        const secs = Array.isArray(tpl.sections) ? tpl.sections : [];
        const hasSidebar = tpl.sidebar && tpl.sidebar !== 'none';
        if (secs.length === 0) {
          return `<div class="h-24 rounded-lg border border-dashed border-slate-300 bg-white flex items-center justify-center text-[10px] font-semibold text-slate-400">Empty Canvas</div>`;
        }
        const blocks = secs.slice(0, 4).map((s) => {
          if (s.type === 'hero') {
            return s.variant === 'centered-gradient'
              ? `<div class="h-6 rounded bg-gradient-to-r from-[#0d2847] to-[#009b4d] flex items-center justify-center"><span class="w-12 h-1.5 rounded bg-white/80"></span></div>`
              : `<div class="h-6 rounded bg-white border border-slate-200 px-1.5 flex items-center justify-between gap-1"><span class="w-10 h-1.5 rounded bg-slate-700"></span><span class="w-6 h-3.5 rounded bg-emerald-500"></span></div>`;
          }
          if (s.type === 'stats' || s.type === 'kpi') {
            return `<div class="grid grid-cols-4 gap-1">${'<span class="h-3 rounded bg-white border border-slate-200"></span>'.repeat(4)}</div>`;
          }
          if (s.type === 'features' || s.type === 'pricing') {
            return `<div class="grid grid-cols-3 gap-1">${'<span class="h-4 rounded bg-white border border-slate-200"></span>'.repeat(3)}</div>`;
          }
          return `<div class="h-3.5 rounded bg-[#0d2847] flex items-center justify-between px-1.5"><span class="w-10 h-1 rounded bg-white/60"></span><span class="w-4 h-1.5 rounded bg-emerald-400"></span></div>`;
        }).join('');
        return `
          <div class="h-24 rounded-lg border border-slate-200 bg-slate-100/80 p-1.5 flex gap-1.5 overflow-hidden">
            ${hasSidebar ? `<div class="w-7 rounded bg-white border border-slate-200 p-1 space-y-1 shrink-0"><div class="h-1.5 rounded bg-emerald-500"></div><div class="h-1 rounded bg-slate-200"></div><div class="h-1 rounded bg-slate-200"></div></div>` : ''}
            <div class="flex-1 flex flex-col justify-center gap-1 min-w-0">${blocks}</div>
          </div>
        `;
      };
      galleryGrid.innerHTML = allTemplates.map((tpl) => `
        <div class="rounded-xl border border-slate-200 p-4 flex flex-col justify-between gap-3 hover:border-[var(--ds-brand-primary)] transition bg-slate-50/50">
          <div class="space-y-2">
            <div class="flex items-center justify-between gap-2">
              <h4 class="text-xs font-extrabold text-[var(--ds-brand-navy)]">${escapeHtml(tpl.name)}</h4>
              <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">${escapeHtml(tpl.badge)}</span>
            </div>
            ${renderTemplateWireframe(tpl)}
            <p class="text-[11px] text-slate-500 leading-relaxed">${escapeHtml(tpl.desc)}</p>
          </div>
          <button type="button" data-apply-global-tpl="${escapeHtml(tpl.id)}" class="ds-btn ds-btn-primary ds-btn-sm text-xs w-full">Apply to ${escapeHtml(tplState.activeRoute || '/')}</button>
        </div>
      `).join('');
      galleryGrid.querySelectorAll('[data-apply-global-tpl]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const allTemplates = [...loadCustomTemplates(), ...GLOBAL_PAGE_TEMPLATES];
          const tpl = allTemplates.find((t) => t.id === btn.dataset.applyGlobalTpl);
          const tenant = getActivePreviewTenant();
          const route = tplState.activeRoute || '/';
          if (!tpl || !tenant) return;
          const nextRouteLayouts = {
            ...(tenant.routeLayouts || {}),
            [route]: { ...(tenant.routeLayouts?.[route] || {}), sidebarTemplate: tpl.sidebar }
          };
          tplState.previewSidebarId = tpl.sidebar;
          const patch = { routeLayouts: nextRouteLayouts };
          pushUndoSnapshot();
          galleryModal?.classList.add('hidden');
          await applyTemplateToSelectedTenant(patch);
        });
      });
    };
    document.getElementById('tplGalleryBtn')?.addEventListener('click', () => {
      renderGallery();
      galleryModal?.classList.remove('hidden');
    });
    document.getElementById('tplSaveAsGlobalBtn')?.addEventListener('click', () => {
      const tenant = getActivePreviewTenant();
      const route = tplState.activeRoute || '/';
      if (!tenant) return;
      const name = window.prompt('Name for this reusable template:', `${tenant.name} (${route})`);
      if (!name || !name.trim()) return;
      const sidebar = tenant.routeLayouts?.[route]?.sidebarTemplate || tenant.sidebarTemplate || 'classic-card';
      const custom = loadCustomTemplates();
      custom.unshift({
        id: `custom-${Date.now()}`,
        name: name.trim(),
        badge: `Layout: ${sidebar}`,
        desc: `Saved layout from ${tenant.name} (${route}) — no content`,
        sidebar,
        sections: []
      });
      localStorage.setItem(CUSTOM_TPL_KEY, JSON.stringify(custom.slice(0, 20)));
      renderGallery();
    });
    document.getElementById('tplGalleryCloseBtn')?.addEventListener('click', () => galleryModal?.classList.add('hidden'));
    galleryModal?.addEventListener('click', (e) => {
      if (e.target === galleryModal) galleryModal.classList.add('hidden');
    });

    const mediaModal = document.getElementById('tplMediaModal');
    const mediaGrid = document.getElementById('tplMediaGrid');
    const mediaSearchInput = document.getElementById('tplMediaSearchInput');
    let cachedMediaFiles = [];
    const renderMediaGrid = () => {
      if (!mediaGrid) return;
      const q = String(mediaSearchInput?.value || '').trim().toLowerCase();
      const files = q
        ? cachedMediaFiles.filter((f) => f.name.toLowerCase().includes(q))
        : cachedMediaFiles;
      if (!files.length) {
        mediaGrid.innerHTML = `<p class="text-xs text-slate-500 text-center py-6">No matching media files.</p>`;
        return;
      }
      mediaGrid.innerHTML = files.map((f) => {
        const isImg = /\.(png|jpe?g|svg|webp|gif|ico)$/i.test(f.name);
        const isVid = /\.(mp4|webm)$/i.test(f.name);
        const previewUrl = `/projects/shared/runtime/public${f.url}`;
        const preview = isImg
          ? `<img src="${escapeHtml(previewUrl)}" alt="${escapeHtml(f.name)}" class="w-full h-auto max-h-48 object-contain rounded-lg bg-white border border-slate-100 p-1" />`
          : isVid
            ? `<div class="w-full h-28 rounded-lg bg-slate-900 text-white text-xl flex items-center justify-center">🎬</div>`
            : `<div class="w-full h-24 rounded-lg bg-slate-100 text-slate-600 text-xl flex items-center justify-center">📄</div>`;
        return `
          <div class="break-inside-avoid mb-3 rounded-xl border border-slate-200 p-2.5 bg-slate-50/60 space-y-2">
            ${preview}
            <div class="flex items-center justify-between gap-2">
              <div class="min-w-0">
                <div class="text-xs font-bold text-[var(--ds-brand-navy)] truncate">${escapeHtml(f.name)}</div>
                <div class="text-[10px] font-mono text-slate-400 truncate">${escapeHtml(f.url)}</div>
              </div>
              <div class="flex items-center gap-1 shrink-0">
                <button type="button" data-copy-media="${escapeHtml(f.url)}" title="Copy URL" aria-label="Copy URL" class="ds-btn ds-btn-neutral-hover ds-btn-sm py-1 px-1.5 text-xs">📋</button>
                <button type="button" data-replace-media="${escapeHtml(f.name)}" title="Replace file" aria-label="Replace file" class="ds-btn ds-btn-neutral-hover ds-btn-sm py-1 px-1.5 text-xs">🔄</button>
                <button type="button" data-delete-media="${escapeHtml(f.name)}" title="Delete file" aria-label="Delete file" class="ds-btn ds-btn-ghost ds-btn-sm py-1 px-1.5 text-xs text-rose-600 hover:bg-rose-50">🗑️</button>
              </div>
            </div>
          </div>
        `;
      }).join('');
      mediaGrid.querySelectorAll('[data-copy-media]').forEach((b) => {
        b.addEventListener('click', () => {
          navigator.clipboard?.writeText(b.dataset.copyMedia);
          toast(`Copied ${b.dataset.copyMedia}`, 'success');
        });
      });
      mediaGrid.querySelectorAll('[data-replace-media]').forEach((b) => {
        b.addEventListener('click', () => {
          const inp = document.createElement('input');
          inp.type = 'file';
          inp.accept = 'image/*,video/*,.html,.svg';
          inp.onchange = () => {
            const file = inp.files?.[0];
            const tenant = getActivePreviewTenant();
            if (!file || !tenant) return;
            const reader = new FileReader();
            reader.onload = async () => {
              const res = await fetch(`/api/tenants/${encodeURIComponent(tenant.slug)}/media`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ filename: b.dataset.replaceMedia, dataBase64: reader.result })
              });
              if (res.ok) {
                toast(`Replaced ${b.dataset.replaceMedia}`, 'success');
                loadTenantMedia();
              } else {
                toast('Replace failed', 'error');
              }
            };
            reader.readAsDataURL(file);
          };
          inp.click();
        });
      });
      mediaGrid.querySelectorAll('[data-delete-media]').forEach((b) => {
        b.addEventListener('click', async () => {
          const tenant = getActivePreviewTenant();
          if (!tenant || !window.confirm(`Delete "${b.dataset.deleteMedia}"?`)) return;
          const res = await fetch(`/api/tenants/${encodeURIComponent(tenant.slug)}/media?name=${encodeURIComponent(b.dataset.deleteMedia)}`, { method: 'DELETE' });
          if (res.ok) {
            toast(`Deleted ${b.dataset.deleteMedia}`, 'success');
            loadTenantMedia();
          } else {
            toast('Delete failed', 'error');
          }
        });
      });
    };
    mediaSearchInput?.addEventListener('input', renderMediaGrid);
    const loadTenantMedia = async () => {
      if (!mediaGrid) return;
      const tenant = getActivePreviewTenant();
      if (!tenant) return;
      mediaGrid.innerHTML = `<p class="text-xs text-slate-400 text-center py-6">Loading media…</p>`;
      try {
        const res = await fetch(`/api/tenants/${encodeURIComponent(tenant.slug)}/media`);
        const data = await res.json();
        cachedMediaFiles = Array.isArray(data?.files) ? data.files : [];
        renderMediaGrid();
      } catch (err) {
        mediaGrid.innerHTML = `<p class="text-xs text-rose-600 text-center py-6">Failed to load media.</p>`;
      }
    };
    document.getElementById('tplMediaBtn')?.addEventListener('click', () => {
      mediaModal?.classList.remove('hidden');
      loadTenantMedia();
    });
    document.getElementById('tplMediaCloseBtn')?.addEventListener('click', () => mediaModal?.classList.add('hidden'));
    mediaModal?.addEventListener('click', (e) => {
      if (e.target === mediaModal) mediaModal.classList.add('hidden');
    });
    document.getElementById('tplMediaUploadInput')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      const tenant = getActivePreviewTenant();
      if (!file || !tenant) return;
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          const res = await fetch(`/api/tenants/${encodeURIComponent(tenant.slug)}/media`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ filename: file.name, dataBase64: reader.result })
          });
          if (!res.ok) throw new Error('Upload failed');
          toast(`Uploaded ${file.name}`, 'success');
          loadTenantMedia();
        } catch (err) {
          toast(err.message || 'Upload failed', 'error');
        }
      };
      reader.readAsDataURL(file);
      e.target.value = '';
    });

    document.getElementById('tplSeoRouteBtn')?.addEventListener('click', async () => {
      const tenant = getActivePreviewTenant();
      const route = tplState.activeRoute || '/';
      if (!tenant) return;
      const cur = tenant.routeSeo?.[route] || {};
      const title = window.prompt(`SEO Title for "${route}":`, cur.title || `${tenant.name} — ${route === '/' ? 'Home' : route.replace('/', '')}`);
      if (title === null) return;
      const description = window.prompt(`Meta Description for "${route}":`, cur.description || tenant.description || '');
      if (description === null) return;
      const nextRouteSeo = {
        ...(tenant.routeSeo || {}),
        [route]: { title: title.trim(), description: description.trim() }
      };
      await applyTemplateToSelectedTenant({ routeSeo: nextRouteSeo });
    });

    const sectionsModal = document.getElementById('tplSectionsModal');
    const sectionsList = document.getElementById('tplSectionsList');
    const renderSectionsInspector = () => {
      if (!sectionsList) return;
      const tenant = getActivePreviewTenant();
      const route = tplState.activeRoute || '/';
      const secs = Array.isArray(tenant?.routeSections?.[route])
        ? [...tenant.routeSections[route]]
        : (route === '/' && Array.isArray(tenant?.sections) ? [...tenant.sections] : []);
      if (!secs.length) {
        sectionsList.innerHTML = `<p class="text-xs text-slate-500 text-center py-6">No sections on "${escapeHtml(route)}" yet.</p>`;
        return;
      }
      const saveSecs = async (nextSecs) => {
        pushUndoSnapshot();
        const nextRouteSections = { ...(tenant?.routeSections || {}), [route]: nextSecs };
        const patch = { routeSections: nextRouteSections };
        if (route === '/') patch.sections = nextSecs;
        await applyTemplateToSelectedTenant(patch);
        renderSectionsInspector();
      };
      sectionsList.innerHTML = secs.map((s, idx) => {
        const title = s?.props?.title || s?.props?.text || s?.type || `Section ${idx + 1}`;
        return `
          <div class="rounded-xl border border-slate-200 p-3 bg-slate-50/60 flex items-center justify-between gap-3">
            <div class="min-w-0">
              <div class="text-xs font-extrabold text-[var(--ds-brand-navy)] truncate">${idx + 1}. ${escapeHtml(title)}</div>
              <div class="text-[10.5px] font-mono text-slate-400">${escapeHtml(s.type || 'section')} • ${escapeHtml(s.variant || 'default')}</div>
            </div>
            <div class="flex items-center gap-1 shrink-0">
              <button type="button" data-sec-up="${idx}" ${idx === 0 ? 'disabled' : ''} class="ds-btn ds-btn-ghost ds-btn-sm py-0.5 px-1.5 text-xs ${idx === 0 ? 'opacity-30' : ''}">↑</button>
              <button type="button" data-sec-down="${idx}" ${idx === secs.length - 1 ? 'disabled' : ''} class="ds-btn ds-btn-ghost ds-btn-sm py-0.5 px-1.5 text-xs ${idx === secs.length - 1 ? 'opacity-30' : ''}">↓</button>
              <button type="button" data-sec-edit="${idx}" class="ds-btn ds-btn-neutral-hover ds-btn-sm py-0.5 px-2 text-xs">Edit</button>
              <button type="button" data-sec-del="${idx}" class="ds-btn ds-btn-ghost ds-btn-sm py-0.5 px-1.5 text-xs text-rose-600">🗑️</button>
            </div>
          </div>
        `;
      }).join('');
      sectionsList.querySelectorAll('[data-sec-up]').forEach((b) => b.addEventListener('click', () => {
        const i = Number(b.dataset.secUp);
        if (i <= 0) return;
        const next = [...secs];
        [next[i - 1], next[i]] = [next[i], next[i - 1]];
        saveSecs(next);
      }));
      sectionsList.querySelectorAll('[data-sec-down]').forEach((b) => b.addEventListener('click', () => {
        const i = Number(b.dataset.secDown);
        if (i >= secs.length - 1) return;
        const next = [...secs];
        [next[i], next[i + 1]] = [next[i + 1], next[i]];
        saveSecs(next);
      }));
      sectionsList.querySelectorAll('[data-sec-del]').forEach((b) => b.addEventListener('click', () => {
        const i = Number(b.dataset.secDel);
        if (!window.confirm('Remove this section?')) return;
        saveSecs(secs.filter((_, idx) => idx !== i));
      }));
      sectionsList.querySelectorAll('[data-sec-edit]').forEach((b) => b.addEventListener('click', () => {
        const i = Number(b.dataset.secEdit);
        const target = secs[i];
        if (!target) return;
        const p = { ...(target.props || {}) };
        if (target.type === 'iframe') {
          const nextSrc = window.prompt('Iframe src URL:', p.src || '');
          if (nextSrc !== null) p.src = nextSrc.trim();
        } else {
          const nextTitle = window.prompt('Section Title:', p.title || p.text || '');
          if (nextTitle !== null) {
            if (p.text !== undefined && p.title === undefined) p.text = nextTitle;
            else p.title = nextTitle;
          }
          const nextSub = window.prompt('Section Subtitle:', p.subtitle || '');
          if (nextSub !== null) p.subtitle = nextSub;
        }
        const next = [...secs];
        next[i] = { ...target, props: p };
        saveSecs(next);
      }));
    };
    document.getElementById('tplSectionsBtn')?.addEventListener('click', () => {
      renderSectionsInspector();
      sectionsModal?.classList.remove('hidden');
    });
    document.getElementById('tplSectionsCloseBtn')?.addEventListener('click', () => sectionsModal?.classList.add('hidden'));
    sectionsModal?.addEventListener('click', (e) => {
      if (e.target === sectionsModal) sectionsModal.classList.add('hidden');
    });

    document.getElementById('tplCopyFromRouteBtn')?.addEventListener('click', async () => {
      const tenant = getActivePreviewTenant();
      const targetRoute = tplState.activeRoute || '/';
      if (!tenant) return;
      const routes = (Array.isArray(tenant.routes) ? tenant.routes : ['/']).filter((r) => r !== targetRoute);
      if (!routes.length) {
        window.alert('No other pages in this tenant to copy from.');
        return;
      }
      const srcRaw = window.prompt(`Copy layout & sections into "${targetRoute}" from which page?\nAvailable: ${routes.join(', ')}`, routes[0]);
      const srcRoute = normalizeRouteSlug(srcRaw);
      if (!srcRoute || !routes.includes(srcRoute)) return;
      const srcSections = Array.isArray(tenant.routeSections?.[srcRoute])
        ? tenant.routeSections[srcRoute]
        : (srcRoute === '/' && Array.isArray(tenant.sections) ? tenant.sections : []);
      const nextRouteSections = {
        ...(tenant.routeSections || {}),
        [targetRoute]: JSON.parse(JSON.stringify(srcSections))
      };
      const nextRouteLayouts = { ...(tenant.routeLayouts || {}) };
      if (nextRouteLayouts[srcRoute]) {
        nextRouteLayouts[targetRoute] = { ...nextRouteLayouts[srcRoute] };
      }
      tplState.previewSections = nextRouteSections[targetRoute];
      if (nextRouteLayouts[targetRoute]) {
        tplState.previewSidebarId = nextRouteLayouts[targetRoute].sidebarTemplate || tplState.previewSidebarId;
        tplState.previewRightSidebarId = nextRouteLayouts[targetRoute].rightSidebarTemplate ?? tplState.previewRightSidebarId;
      }
      const patch = {
        routeSections: nextRouteSections,
        routeLayouts: nextRouteLayouts
      };
      if (targetRoute === '/') patch.sections = nextRouteSections[targetRoute];
      await applyTemplateToSelectedTenant(patch);
    });

    document.getElementById('tplResetRouteBtn')?.addEventListener('click', async () => {
      const tenant = getActivePreviewTenant();
      const route = tplState.activeRoute || '/';
      if (!tenant) return;
      if (!window.confirm(`Reset sections and sidebar override for "${route}"?`)) return;
      const nextRouteSections = { ...(tenant.routeSections || {}) };
      delete nextRouteSections[route];
      const nextRouteLayouts = { ...(tenant.routeLayouts || {}) };
      delete nextRouteLayouts[route];
      const patch = {
        routeSections: nextRouteSections,
        routeLayouts: nextRouteLayouts
      };
      if (route === '/') patch.sections = [];
      await applyTemplateToSelectedTenant(patch);
    });

    document.getElementById('tplDeleteRouteBtn')?.addEventListener('click', async () => {
      const tenant = getActivePreviewTenant();
      const route = tplState.activeRoute || '/';
      if (!tenant) return;
      if (route === '/') {
        window.alert('The Home route (/) cannot be deleted.');
        return;
      }
      if (!window.confirm(`Delete page "${route}" from ${tenant.name}?`)) return;
      const routes = Array.isArray(tenant.routes) ? tenant.routes : ['/'];
      const nextRoutes = routes.filter((r) => r !== route);
      const nextRouteSections = { ...(tenant.routeSections || {}) };
      delete nextRouteSections[route];
      const nextRouteLayouts = { ...(tenant.routeLayouts || {}) };
      delete nextRouteLayouts[route];
      const nextMenuMeta = { ...(tenant.menuMeta || {}) };
      delete nextMenuMeta[route];
      tplState.activeRoute = '/';
      await applyTemplateToSelectedTenant({
        routes: nextRoutes.length ? nextRoutes : ['/'],
        routeSections: nextRouteSections,
        routeLayouts: nextRouteLayouts,
        menuMeta: nextMenuMeta
      });
    });
    document.getElementById('tplNewRouteInput')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        saveNewRoute();
      }
    });

    const stageEl = document.getElementById('tplPreviewStage');
    let draggedCell = null;
    stageEl?.addEventListener('dragstart', (e) => {
      const cell = e.target.closest('[data-fg-select-cell][draggable="true"]');
      if (!cell) return;
      e.stopPropagation();
      draggedCell = { secIdx: Number(cell.dataset.fgIdx), cellIdx: Number(cell.dataset.fgSelectCell) };
      cell.classList.add('opacity-50');
    });

    stageEl?.addEventListener('dragover', (e) => {
      if (!draggedCell) return;
      const cell = e.target.closest('[data-fg-select-cell]');
      if (!cell || Number(cell.dataset.fgIdx) !== draggedCell.secIdx) return;
      e.preventDefault();
      e.stopPropagation();
    });

    stageEl?.addEventListener('drop', (e) => {
      if (!draggedCell) return;
      const cell = e.target.closest('[data-fg-select-cell]');
      if (!cell || Number(cell.dataset.fgIdx) !== draggedCell.secIdx) {
        draggedCell = null;
        return;
      }
      e.preventDefault();
      e.stopPropagation();
      const targetIdx = Number(cell.dataset.fgSelectCell);
      const { secIdx, cellIdx } = draggedCell;
      draggedCell = null;
      if (targetIdx === cellIdx) return;
      const tenant = getActivePreviewTenant();
      const list = Array.isArray(tplState.previewSections)
        ? [...tplState.previewSections]
        : [...(Array.isArray(tenant?.sections) ? tenant.sections : [])];
      if (!list[secIdx]) return;
      const count = Number(list[secIdx].props?.count || list[secIdx].props?.cols || 2);
      const curItems = Array.isArray(list[secIdx].props?.items) ? [...list[secIdx].props.items] : [];
      while (curItems.length < count) curItems.push({});
      const [moved] = curItems.splice(cellIdx, 1);
      curItems.splice(targetIdx, 0, moved);
      list[secIdx] = { ...list[secIdx], props: { ...(list[secIdx].props || {}), items: curItems, _selectedCell: targetIdx } };
      tplState.previewSections = list;
      renderLayoutTemplatesSection();
      silentSaveSections(list);
    });

    stageEl?.addEventListener('dragend', () => {
      draggedCell = null;
    });

    stageEl?.addEventListener('change', (e) => {
      const elField = e.target.closest('[data-el-field]');
      if (elField) {
        const idx = Number(elField.dataset.elIdx);
        const key = elField.dataset.elField;
        const list = getEditableSectionsList();
        if (!list[idx]) return;
        list[idx] = key === '__variant'
          ? { ...list[idx], variant: elField.value }
          : { ...list[idx], props: { ...(list[idx].props || {}), [key]: elField.value } };
        tplState.previewSections = list;
        silentSaveSections(list);
        // Re-render after focus has moved, then restore focus to whichever
        // editor field the user tabbed/clicked into.
        setTimeout(() => {
          const ae = document.activeElement;
          const nextKey = ae?.dataset?.elField;
          const nextIdx = ae?.dataset?.elIdx;
          renderLayoutTemplatesSection();
          if (nextKey) {
            stageEl.querySelector(`[data-el-idx="${nextIdx}"][data-el-field="${nextKey}"]`)?.focus();
          }
        }, 0);
        return;
      }
      const sel = e.target.closest('[data-fg-prop]');
      if (sel) {
        const idx = Number(sel.dataset.fgIdx);
        const prop = sel.dataset.fgProp;
        const tenant = getActivePreviewTenant();
        const list = Array.isArray(tplState.previewSections)
          ? [...tplState.previewSections]
          : [...(Array.isArray(tenant?.sections) ? tenant.sections : [])];
        if (!list[idx]) return;
        list[idx] = { ...list[idx], props: { ...(list[idx].props || {}), [prop]: sel.value } };
        tplState.previewSections = list;
        renderLayoutTemplatesSection();
        silentSaveSections(list);
        return;
      }
      const cellSel = e.target.closest('[data-fg-cell-prop]');
      if (cellSel) {
        const idx = Number(cellSel.dataset.fgIdx);
        const cellIdx = Number(cellSel.dataset.fgCell);
        const prop = cellSel.dataset.fgCellProp;
        const tenant = getActivePreviewTenant();
        const list = Array.isArray(tplState.previewSections)
          ? [...tplState.previewSections]
          : [...(Array.isArray(tenant?.sections) ? tenant.sections : [])];
        if (!list[idx]) return;
        const curItems = Array.isArray(list[idx].props?.items) ? [...list[idx].props.items] : [];
        while (curItems.length <= cellIdx) curItems.push({});
        curItems[cellIdx] = { ...(curItems[cellIdx] || {}), [prop]: cellSel.value };
        list[idx] = { ...list[idx], props: { ...(list[idx].props || {}), items: curItems, _selectedCell: cellIdx } };
        tplState.previewSections = list;
        renderLayoutTemplatesSection();
        silentSaveSections(list);
        return;
      }
      const blockElSel = e.target.closest('[data-fg-block-elprop]');
      if (blockElSel) {
        const idx = Number(blockElSel.dataset.fgIdx);
        const cellIdx = Number(blockElSel.dataset.fgCell);
        const bIdx = Number(blockElSel.dataset.fgBidx);
        const list = getEditableSectionsList();
        if (!list[idx]) return;
        const curItems = Array.isArray(list[idx].props?.items) ? [...list[idx].props.items] : [];
        while (curItems.length <= cellIdx) curItems.push({});
        const curCell = curItems[cellIdx] || {};
        const blocks = Array.isArray(curCell.blocks) ? [...curCell.blocks] : [];
        if (!blocks[bIdx]) return;
        blocks[bIdx] = { ...blocks[bIdx], props: { ...(blocks[bIdx].props || {}), [blockElSel.dataset.fgBlockElprop]: blockElSel.value } };
        curItems[cellIdx] = { ...curCell, blocks };
        list[idx] = { ...list[idx], props: { ...(list[idx].props || {}), items: curItems, _selectedCell: cellIdx } };
        tplState.previewSections = list;
        renderLayoutTemplatesSection();
        silentSaveSections(list);
        return;
      }
      const blockSel = e.target.closest('[data-fg-block-prop]');
      if (blockSel) {
        const idx = Number(blockSel.dataset.fgIdx);
        const cellIdx = Number(blockSel.dataset.fgCell);
        const bIdx = Number(blockSel.dataset.fgBidx);
        const prop = blockSel.dataset.fgBlockProp;
        const tenant = getActivePreviewTenant();
        const list = Array.isArray(tplState.previewSections)
          ? [...tplState.previewSections]
          : [...(Array.isArray(tenant?.sections) ? tenant.sections : [])];
        if (!list[idx]) return;
        const curItems = Array.isArray(list[idx].props?.items) ? [...list[idx].props.items] : [];
        while (curItems.length <= cellIdx) curItems.push({});
        const curCell = curItems[cellIdx] || {};
        const blocks = Array.isArray(curCell.blocks) && curCell.blocks.length
          ? [...curCell.blocks]
          : [{ component: curCell.component || 'card', title: curCell.title || '', html: '' }];
        const prevBlock = blocks[bIdx] || {};
        if (prop === 'component' && isElementType(blockSel.value) && prevBlock.component !== blockSel.value) {
          // Switching to a basic UI element: start from its default style + content.
          const fresh = makeNewElement(blockSel.value);
          blocks[bIdx] = { ...prevBlock, component: blockSel.value, variant: fresh.variant, props: fresh.props };
        } else {
          blocks[bIdx] = { ...prevBlock, [prop]: blockSel.value };
        }
        curItems[cellIdx] = { ...curCell, blocks };
        list[idx] = { ...list[idx], props: { ...(list[idx].props || {}), items: curItems, _selectedCell: cellIdx } };
        tplState.previewSections = list;
        renderLayoutTemplatesSection();
        silentSaveSections(list);
      }
    });

    stageEl?.addEventListener('click', async (e) => {
      if (e.target.closest('[data-el-editor]') && !e.target.closest('[data-el-edit-close]')) return;
      if (e.target.closest('[data-el-edit-close]')) {
        tplState.editElIdx = null;
        renderLayoutTemplatesSection();
        return;
      }
      const elMove = e.target.closest('[data-el-move]');
      if (elMove) {
        const idx = Number(elMove.dataset.elIdx);
        const to = elMove.dataset.elMove === 'up' ? idx - 1 : idx + 1;
        const list = getEditableSectionsList();
        if (!list[idx] || to < 0 || to >= list.length) return;
        const [item] = list.splice(idx, 1);
        list.splice(to, 0, item);
        if (tplState.editElIdx === idx) tplState.editElIdx = to;
        else if (tplState.editElIdx === to) tplState.editElIdx = idx;
        tplState.previewSections = list;
        renderLayoutTemplatesSection();
        await silentSaveSections(list);
        return;
      }
      const elDup = e.target.closest('[data-el-dup]');
      if (elDup) {
        const idx = Number(elDup.dataset.elDup);
        const list = getEditableSectionsList();
        if (!list[idx]) return;
        list.splice(idx + 1, 0, JSON.parse(JSON.stringify(list[idx])));
        tplState.editElIdx = idx + 1;
        tplState.previewSections = list;
        renderLayoutTemplatesSection();
        await silentSaveSections(list);
        return;
      }
      const elEdit = e.target.closest('[data-el-edit], [data-el-select]');
      if (elEdit && !e.target.closest('[data-sec-delete-idx]')) {
        const idx = Number(elEdit.dataset.elEdit ?? elEdit.dataset.elSelect);
        tplState.editElIdx = tplState.editElIdx === idx && elEdit.dataset.elEdit !== undefined ? null : idx;
        renderLayoutTemplatesSection();
        stageEl.querySelector(`[data-el-editor="${idx}"] [data-el-field]:not(select)`)?.focus();
        return;
      }
      const cellBtn = e.target.closest('[data-fg-select-cell]');
      if (cellBtn) {
        const idx = Number(cellBtn.dataset.fgIdx);
        const cellIdx = Number(cellBtn.dataset.fgSelectCell);
        const tenant = getActivePreviewTenant();
        const list = Array.isArray(tplState.previewSections)
          ? [...tplState.previewSections]
          : [...(Array.isArray(tenant?.sections) ? tenant.sections : [])];
        if (!list[idx]) return;
        list[idx] = { ...list[idx], props: { ...(list[idx].props || {}), _selectedCell: cellIdx } };
        tplState.previewSections = list;
        renderLayoutTemplatesSection();
        return;
      }
      const addBlk = e.target.closest('[data-fg-add-block]');
      if (addBlk) {
        const idx = Number(addBlk.dataset.fgIdx);
        const cellIdx = Number(addBlk.dataset.fgCell);
        const tenant = getActivePreviewTenant();
        const list = Array.isArray(tplState.previewSections)
          ? [...tplState.previewSections]
          : [...(Array.isArray(tenant?.sections) ? tenant.sections : [])];
        if (!list[idx]) return;
        const curItems = Array.isArray(list[idx].props?.items) ? [...list[idx].props.items] : [];
        while (curItems.length <= cellIdx) curItems.push({});
        const curCell = curItems[cellIdx] || {};
        const blocks = Array.isArray(curCell.blocks) && curCell.blocks.length
          ? [...curCell.blocks]
          : [{ component: curCell.component || 'card', title: curCell.title || '', html: '' }];
        blocks.push({ component: 'button', title: 'Action', html: '' });
        curItems[cellIdx] = { ...curCell, blocks };
        list[idx] = { ...list[idx], props: { ...(list[idx].props || {}), items: curItems, _selectedCell: cellIdx } };
        tplState.previewSections = list;
        renderLayoutTemplatesSection();
        silentSaveSections(list);
        return;
      }
      const remBlk = e.target.closest('[data-fg-remove-block]');
      if (remBlk) {
        const idx = Number(remBlk.dataset.fgIdx);
        const cellIdx = Number(remBlk.dataset.fgCell);
        const bIdx = Number(remBlk.dataset.fgRemoveBlock);
        const tenant = getActivePreviewTenant();
        const list = Array.isArray(tplState.previewSections)
          ? [...tplState.previewSections]
          : [...(Array.isArray(tenant?.sections) ? tenant.sections : [])];
        if (!list[idx]) return;
        const curItems = Array.isArray(list[idx].props?.items) ? [...list[idx].props.items] : [];
        const curCell = curItems[cellIdx] || {};
        const blocks = Array.isArray(curCell.blocks) ? curCell.blocks.filter((_, i) => i !== bIdx) : [];
        curItems[cellIdx] = { ...curCell, blocks };
        list[idx] = { ...list[idx], props: { ...(list[idx].props || {}), items: curItems, _selectedCell: cellIdx } };
        tplState.previewSections = list;
        renderLayoutTemplatesSection();
        silentSaveSections(list);
        return;
      }
      const cntBtn = e.target.closest('[data-fg-count]');
      if (!cntBtn) return;
      const idx = Number(cntBtn.dataset.fgIdx);
      const delta = Number(cntBtn.dataset.fgCount);
      const tenant = getActivePreviewTenant();
      const list = Array.isArray(tplState.previewSections)
        ? [...tplState.previewSections]
        : [...(Array.isArray(tenant?.sections) ? tenant.sections : [])];
      if (!list[idx]) return;
      const cur = Number(list[idx].props?.count || (list[idx].type === 'flex-system' ? 3 : 2));
      const next = Math.max(1, Math.min(8, cur + delta));
      list[idx] = { ...list[idx], props: { ...(list[idx].props || {}), count: next } };
      tplState.previewSections = list;
      renderLayoutTemplatesSection();
      silentSaveSections(list);
    });

    document.querySelectorAll('[data-tpl-viewport]').forEach((btn) => {
      btn.addEventListener('click', () => {
        tplState.viewport = btn.dataset.tplViewport === 'mobile' ? 'mobile' : 'desktop';
        renderLayoutTemplatesSection();
      });
    });

    document.getElementById('tplApplySelectedBtn')?.addEventListener('click', async () => {
      const btn = document.getElementById('tplApplySelectedBtn');
      const tenant = getActivePreviewTenant();
      if (btn) btn.disabled = true;
      try {
        if (tplState.kind === 'footer') {
          await applyTemplateToSelectedTenant({ footerTemplate: tplState.previewFooterId || 'random' });
        } else if (tplState.kind === 'sidebar') {
          const route = tplState.activeRoute || '/';
          const chosenSidebar = tplState.previewSidebarId || 'classic-card';
          const chosenRightSidebar = tplState.previewRightSidebarId !== null
            ? tplState.previewRightSidebarId
            : (tenant?.routeLayouts?.[route]?.rightSidebarTemplate || tenant?.rightSidebarTemplate || 'none');
          const nextRouteLayouts = {
            ...(tenant?.routeLayouts || {}),
            [route]: {
              ...(tenant?.routeLayouts?.[route] || {}),
              sidebarTemplate: chosenSidebar,
              rightSidebarTemplate: chosenRightSidebar
            }
          };
          await applyTemplateToSelectedTenant({
            routeLayouts: nextRouteLayouts
          });
        } else if (SECTION_KINDS.includes(tplState.kind)) {
          const sectionsToSave = Array.isArray(tplState.previewSections)
            ? tplState.previewSections
            : (Array.isArray(tenant?.sections) ? tenant.sections : []);
          const route = tplState.activeRoute || '/';
          const nextRouteSections = { ...(tenant?.routeSections || {}), [route]: sectionsToSave };
          const patch = { routeSections: nextRouteSections };
          if (route === '/') patch.sections = sectionsToSave;
          await applyTemplateToSelectedTenant(patch);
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
