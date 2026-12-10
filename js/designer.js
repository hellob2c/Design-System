/**
 * Enterprise Design System - Visual Home Page Designer (designer.html)
 * Safely composes per-tenant home page sections and persists via PUT /api/projects/:id.
 */

(function () {
  const api = window.DesignSystemAPI;
  const TPL = window.DS_LAYOUT_TEMPLATES;
  const { escapeHtml, toast, initSharedLayout } = window.DSLayout;

  const SECTION_CATALOG = [
    {
      id: 'hero',
      name: 'Hero Banner',
      badge: 'Hero',
      variants: [
        { id: 'split-image', name: 'Split Headline + Visual' },
        { id: 'centered-gradient', name: 'Centered Gradient Hero' },
        { id: 'product-launch', name: 'Product Launch Showcase' }
      ],
      defaults: {
        badge: 'Enterprise Platform',
        title: 'Build & scale faster with unified design tokens',
        subtitle: 'Consistent UI components, multi-tenant branding, and governed workflows out of the box.',
        primaryCta: 'Get Started',
        secondaryCta: 'Live Demo',
        tone: 'surface'
      }
    },
    {
      id: 'features',
      name: 'Feature Grid',
      badge: 'Features',
      variants: [
        { id: 'bento-grid', name: 'Bento Feature Grid' },
        { id: 'three-column', name: '3-Column Icon Cards' }
      ],
      defaults: {
        badge: 'Capabilities',
        title: 'Everything your teams need to ship',
        subtitle: 'Shared React primitives, live semantic tokens, and zero-drift tenant theming.',
        tone: 'surface',
        items: [
          { title: 'Instant Token Sync', subtitle: 'Update brand colors, typography, and spacing across every tenant in real time.' },
          { title: 'Multi-Tenant Routing', subtitle: 'Isolated tenant configurations with shared high-performance Next.js runtime.' },
          { title: 'Enterprise Security', subtitle: 'Role-based access, audit trails, and strict WCAG AA contrast compliance.' }
        ]
      }
    },
    {
      id: 'workspace-hero',
      name: 'Tenant Hero Banner',
      badge: 'Workspace',
      variants: [{ id: 'default', name: 'Branded Gradient Banner' }],
      defaults: {
        badge: '@enterprise/ds-ui Connected',
        title: '',
        subtitle: '',
        primaryCta: 'Inspect Tenant Specs',
        secondaryCta: 'Open DS Modal',
        tone: 'gradient'
      }
    },
    {
      id: 'workspace-kpi',
      name: 'Workspace KPI Cards',
      badge: 'Metrics',
      variants: [{ id: 'four-col', name: '4-Column KPI Strip' }],
      defaults: {
        title: 'Tenant Metrics',
        tone: 'surface'
      }
    },
    {
      id: 'workspace-table',
      name: 'Workspace Activity Table',
      badge: 'Data',
      variants: [{ id: 'default', name: 'Filterable Member Table' }],
      defaults: {
        title: 'Tenant Workspace Activity',
        subtitle: 'Powered by shared DataTable, SearchBar, Select, Avatar & StatusPill from @enterprise/ds-ui',
        tone: 'surface'
      }
    },
    {
      id: 'pricing',
      name: 'Pricing Tiers',
      badge: 'Pricing',
      variants: [
        { id: 'three-tier', name: '3-Tier SaaS Pricing' },
        { id: 'two-tier', name: '2-Tier Starter / Pro' }
      ],
      defaults: {
        title: 'Simple, transparent pricing',
        subtitle: 'Start free and scale with enterprise governance as your organization grows.',
        primaryCta: 'Choose Plan',
        tone: 'surface'
      }
    },
    {
      id: 'testimonials',
      name: 'Customer Testimonials',
      badge: 'Proof',
      variants: [
        { id: 'grid-cards', name: '3-Column Quote Cards' },
        { id: 'spotlight', name: 'Featured Quote Spotlight' }
      ],
      defaults: {
        title: 'Trusted by product teams',
        subtitle: 'Engineering and design leaders shipping multi-tenant experiences.',
        tone: 'subtle',
        items: [
          { label: 'Alex Rivera', meta: 'VP of Engineering', subtitle: 'Cut our frontend delivery time in half while keeping every brand consistent.' },
          { label: 'Priya Sharma', meta: 'Head of Design', subtitle: 'Switching themes and layouts across tenants without redeploying is a game changer.' },
          { label: 'Marcus Chen', meta: 'Staff Architect', subtitle: 'The cleanest multi-tenant design system workflow we have ever used.' }
        ]
      }
    },
    {
      id: 'faq',
      name: 'FAQ Accordion',
      badge: 'Support',
      variants: [{ id: 'accordion', name: 'Clean Stacked FAQ' }],
      defaults: {
        title: 'Frequently Asked Questions',
        subtitle: 'Common questions about multi-tenant theming, routing, and governance.',
        tone: 'surface',
        items: [
          { title: 'Can we customize design tokens per tenant?', subtitle: 'Yes. Every tenant has isolated brand, typography, radius, and surface tokens.' },
          { title: 'Can we switch back to the workspace dashboard layout?', subtitle: 'Yes. You can toggle between SaaS Landing sections and the Workspace Dashboard anytime.' }
        ]
      }
    },
    {
      id: 'stats',
      name: 'Stats & Metrics Band',
      badge: 'Metrics',
      variants: [
        { id: 'cards', name: 'Clean Stat Cards' },
        { id: 'navy-band', name: 'High-Contrast Navy Strip' }
      ],
      defaults: {
        title: 'Platform at Scale',
        subtitle: 'Trusted performance metrics across all multi-tenant workspaces.',
        tone: 'surface',
        items: [
          { value: '99.99%', title: 'Runtime Uptime', subtitle: 'Multi-region SLA' },
          { value: '10x', title: 'Faster Launches', subtitle: 'Shared DS tokens' },
          { value: '<45ms', title: 'Edge Response', subtitle: 'App Router SSR' },
          { value: '100%', title: 'WCAG AA', subtitle: 'Contrast verified' }
        ]
      }
    },
    {
      id: 'logo-cloud',
      name: 'Customer Logo Cloud',
      badge: 'Trust',
      variants: [{ id: 'grid', name: 'Pill Badge Strip' }],
      defaults: {
        title: 'Trusted by engineering teams worldwide',
        tone: 'surface',
        items: [
          { title: 'Acme Corp' },
          { title: 'Vanguard Cloud' },
          { title: 'Northstar AI' },
          { title: 'FinCore Global' },
          { title: 'Helios Labs' }
        ]
      }
    },
    {
      id: 'cta-newsletter',
      name: 'CTA & Newsletter Strip',
      badge: 'CTA',
      variants: [
        { id: 'centered', name: 'Centered Navy CTA Band' },
        { id: 'split-banner', name: 'Split Newsletter Banner' }
      ],
      defaults: {
        title: 'Ready to launch your tenant workspace?',
        subtitle: 'Start building with shared @enterprise/ds-ui components in minutes.',
        primaryCta: 'Launch Workspace',
        tone: 'navy'
      }
    }
  ];

  const STARTER_PRESETS = {
    'saas-landing': {
      name: 'SaaS Website Landing',
      headerTemplate: 'announcement-banner',
      sidebarTemplate: 'none',
      sidebarPosition: 'left',
      footerTemplate: 'enterprise-columns',
      sections: [
        { type: 'hero', variant: 'split-image' },
        { type: 'features', variant: 'bento-grid' },
        { type: 'testimonials', variant: 'grid-cards' },
        { type: 'pricing', variant: 'three-tier' },
        { type: 'faq', variant: 'accordion' },
        { type: 'cta-newsletter', variant: 'centered' }
      ]
    },
    'enterprise-portal': {
      name: 'Enterprise App Portal',
      headerTemplate: 'frosted-enterprise',
      sidebarTemplate: 'classic-card',
      sidebarPosition: 'left',
      footerTemplate: 'minimal-single-bar',
      sections: [
        { type: 'workspace-hero', variant: 'default' },
        { type: 'workspace-kpi', variant: 'four-col' },
        { type: 'workspace-table', variant: 'default' }
      ]
    },
    'product-launch': {
      name: 'Product Showcase',
      headerTemplate: 'floating-pill-dock',
      sidebarTemplate: 'none',
      sidebarPosition: 'left',
      footerTemplate: 'navy-cta-footer',
      sections: [
        { type: 'hero', variant: 'centered-gradient' },
        { type: 'features', variant: 'three-column' },
        { type: 'cta-newsletter', variant: 'split-banner' }
      ]
    }
  };

  const state = {
    projects: [],
    selectedProjectId: null,
    headerTemplate: 'frosted-enterprise',
    sidebarTemplate: 'classic-card',
    sidebarPosition: 'left',
    footerTemplate: 'enterprise-columns',
    sections: [],
    selectedIdx: 0,
    viewport: 'desktop',
    centerView: 'canvas',
    paletteQuery: '',
    dirty: false
  };

  const history = { past: [], future: [] };

  function snapshotState() {
    return JSON.stringify({
      headerTemplate: state.headerTemplate,
      sidebarTemplate: state.sidebarTemplate,
      sidebarPosition: state.sidebarPosition,
      footerTemplate: state.footerTemplate,
      sections: state.sections,
      selectedIdx: state.selectedIdx
    });
  }

  function updateHistoryButtons() {
    const undoBtn = document.getElementById('designerUndoBtn');
    const redoBtn = document.getElementById('designerRedoBtn');
    if (undoBtn) undoBtn.disabled = history.past.length === 0;
    if (redoBtn) redoBtn.disabled = history.future.length === 0;
  }

  function pushHistory() {
    history.past.push(snapshotState());
    if (history.past.length > 40) history.past.shift();
    history.future = [];
    updateHistoryButtons();
  }

  function applySnapshot(snapStr) {
    const snap = JSON.parse(snapStr);
    state.headerTemplate = snap.headerTemplate;
    state.sidebarTemplate = snap.sidebarTemplate;
    state.sidebarPosition = snap.sidebarPosition;
    state.footerTemplate = snap.footerTemplate;
    state.sections = snap.sections || [];
    state.selectedIdx = Math.min(snap.selectedIdx ?? 0, state.sections.length - 1);
    syncChromeSelects();
    markDirty(true);
    renderAll();
    updateHistoryButtons();
  }

  function undo() {
    if (history.past.length === 0) return;
    history.future.push(snapshotState());
    applySnapshot(history.past.pop());
  }

  function redo() {
    if (history.future.length === 0) return;
    history.past.push(snapshotState());
    applySnapshot(history.future.pop());
  }

  function syncChromeSelects() {
    const hSel = document.getElementById('designerHeaderSelect');
    const sSel = document.getElementById('designerSidebarSelect');
    const spSel = document.getElementById('designerSidebarPosSelect');
    const fSel = document.getElementById('designerFooterSelect');
    if (hSel) hSel.value = state.headerTemplate;
    if (sSel) sSel.value = state.sidebarTemplate;
    if (spSel) spSel.value = state.sidebarPosition;
    if (fSel) fSel.value = state.footerTemplate;
  }

  function cloneDefaults(defaults) {
    return JSON.parse(JSON.stringify(defaults || {}));
  }

  function getSelectedProject() {
    return state.projects.find((p) => p.id === state.selectedProjectId) || state.projects[0] || null;
  }

  function getCatalogDef(type) {
    return SECTION_CATALOG.find((s) => s.id === type) || SECTION_CATALOG[0];
  }

  function markDirty(isDirty = true) {
    state.dirty = isDirty;
    document.getElementById('designerDirtyBadge')?.classList.toggle('hidden', !isDirty);
  }

  function loadProjectIntoState(proj) {
    if (!proj) return;
    state.selectedProjectId = proj.id;
    state.headerTemplate = proj.headerTemplate || 'frosted-enterprise';
    state.sidebarTemplate = proj.sidebarTemplate || 'classic-card';
    state.sidebarPosition = proj.sidebarPosition === 'right' ? 'right' : 'left';
    state.footerTemplate = proj.footerTemplate || 'enterprise-columns';

    const existingSections = Array.isArray(proj.sections) && proj.sections.length > 0
      ? proj.sections
      : STARTER_PRESETS['enterprise-portal'].sections;

    state.sections = existingSections.map((s) => {
      const def = getCatalogDef(s.type);
      const baseProps = cloneDefaults(def.defaults);
      const mergedProps = { ...baseProps, ...(s.props || {}) };
      if (Array.isArray(s.props?.items) && s.props.items.length > 0) {
        mergedProps.items = JSON.parse(JSON.stringify(s.props.items));
      }
      return {
        type: def.id,
        variant: s.variant || def.variants[0].id,
        props: mergedProps
      };
    });
    state.selectedIdx = state.sections.length > 0 ? 0 : -1;
    history.past = [];
    history.future = [];
    updateHistoryButtons();
    markDirty(false);
    syncChromeSelects();

    const host = window.location.hostname || '127.0.0.1';
    const liveBtn = document.getElementById('designerOpenLiveBtn');
    if (liveBtn) {
      liveBtn.href = `http://${host}:3100/${encodeURIComponent(proj.slug)}`;
      liveBtn.target = `wb_site_${proj.slug}`;
    }
  }

  function populateStaticControls() {
    const hSel = document.getElementById('designerHeaderSelect');
    const sSel = document.getElementById('designerSidebarSelect');
    const fSel = document.getElementById('designerFooterSelect');

    if (hSel && TPL?.headers) {
      hSel.innerHTML = `<option value="random">Random (Auto)</option>` +
        TPL.headers.map((t) => `<option value="${escapeHtml(t.id)}">${escapeHtml(t.name)}</option>`).join('');
    }
    if (sSel) {
      const sidebars = TPL?.sidebars || [
        { id: 'classic-card', name: 'Classic Branded Card' },
        { id: 'dark-rail', name: 'Dark Executive Sidebar' },
        { id: 'navy-brand-panel', name: 'Navy Brand Panel' },
        { id: 'slim-icon-rail', name: 'Compact Icon Rail' },
        { id: 'floating-pill-nav', name: 'Borderless Pill Menu' },
        { id: 'grouped-workspace-tree', name: 'Grouped Workspace Menu' },
        { id: 'none', name: 'None (Full-Width)' }
      ];
      sSel.innerHTML = sidebars.map((t) => `<option value="${escapeHtml(t.id)}">${escapeHtml(t.name)}</option>`).join('');
    }
    if (fSel && TPL?.footers) {
      fSel.innerHTML = `<option value="random">Random (Auto)</option>` +
        TPL.footers.map((t) => `<option value="${escapeHtml(t.id)}">${escapeHtml(t.name)}</option>`).join('');
    }

    renderPalette();
  }

  function renderPalette() {
    const palette = document.getElementById('designerSectionPalette');
    if (!palette) return;
    const q = (state.paletteQuery || '').trim().toLowerCase();
    const filtered = q
      ? SECTION_CATALOG.filter((s) => `${s.name} ${s.badge} ${s.id}`.toLowerCase().includes(q))
      : SECTION_CATALOG;
    if (filtered.length === 0) {
      palette.innerHTML = `<div class="p-3 text-center text-xs text-slate-400">No matching section blocks.</div>`;
      return;
    }
    palette.innerHTML = filtered.map((sec) => `
      <button type="button" draggable="true" class="add-section-btn w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg border border-slate-200 bg-white hover:border-[#009b4d] hover:bg-emerald-50/40 text-left transition cursor-pointer" data-section-type="${escapeHtml(sec.id)}">
        <div class="min-w-0">
          <div class="text-xs font-bold text-[var(--ds-brand-navy)] truncate">+ ${escapeHtml(sec.name)}</div>
        </div>
        <span class="px-1.5 py-0.5 rounded bg-slate-100 text-[10px] font-semibold text-slate-500 shrink-0">${escapeHtml(sec.badge)}</span>
      </button>
    `).join('');
  }

  function renderLayers() {
    const list = document.getElementById('designerLayersList');
    const countEl = document.getElementById('designerSectionCount');
    if (countEl) countEl.textContent = `${state.sections.length} ${state.sections.length === 1 ? 'block' : 'blocks'}`;
    if (!list) return;

    if (state.sections.length === 0) {
      list.innerHTML = `<div class="p-4 text-center text-xs text-slate-400 border border-dashed border-slate-200 rounded-lg">No sections yet. Click or drag a block below to add one.</div>`;
      return;
    }

    list.innerHTML = state.sections.map((sec, idx) => {
      const def = getCatalogDef(sec.type);
      const selected = idx === state.selectedIdx;
      return `
        <div draggable="true" class="designer-layer-row flex items-center justify-between gap-1.5 px-2.5 py-2 rounded-lg border text-xs cursor-grab active:cursor-grabbing transition ${selected ? 'border-[#009b4d] bg-emerald-50/60 shadow-xs' : 'border-slate-200 bg-white hover:bg-slate-50'}" data-layer-idx="${idx}">
          <span class="text-slate-300 font-bold select-none pr-0.5" title="Drag to reorder">⋮⋮</span>
          <div class="min-w-0 flex-1">
            <div class="font-bold text-[var(--ds-brand-navy)] truncate">${idx + 1}. ${escapeHtml(def.name)}</div>
            <div class="text-[10.5px] font-mono text-slate-400 truncate">${escapeHtml(sec.variant)}</div>
          </div>
          <div class="flex items-center gap-0.5 shrink-0">
            <button type="button" class="layer-move-up px-1.5 py-0.5 rounded hover:bg-slate-200/70 text-slate-600 disabled:opacity-30" data-idx="${idx}" ${idx === 0 ? 'disabled' : ''} title="Move Up">↑</button>
            <button type="button" class="layer-move-down px-1.5 py-0.5 rounded hover:bg-slate-200/70 text-slate-600 disabled:opacity-30" data-idx="${idx}" ${idx === state.sections.length - 1 ? 'disabled' : ''} title="Move Down">↓</button>
            <button type="button" class="layer-remove px-1.5 py-0.5 rounded hover:bg-red-100 text-red-600" data-idx="${idx}" title="Remove">✕</button>
          </div>
        </div>
      `;
    }).join('');
  }

  function renderSectionPreviewBlock(sec, proj, idx) {
    const primary = proj?.theme?.brandPrimary || '#009b4d';
    const navy = proj?.theme?.brandNavy || '#0d2847';
    const p = sec.props || {};
    const selected = idx === state.selectedIdx;
    const ringCls = selected ? 'ring-2 ring-[#009b4d] shadow-md' : 'hover:ring-1 hover:ring-slate-300';

    let bodyHtml = '';
    if (sec.type === 'hero' || sec.type === 'workspace-hero') {
      const title = p.title || (proj?.name ? `Build & scale with ${proj.name}` : 'Enterprise Workspace');
      const sub = p.subtitle || proj?.description || 'Powered by Design System tokens.';
      const isGrad = sec.type === 'workspace-hero' || sec.variant === 'centered-gradient' || p.tone === 'gradient' || p.tone === 'navy';
      bodyHtml = `
        <div class="rounded-xl p-4 ${isGrad ? 'text-white' : 'bg-white border border-slate-200 text-slate-900'}" style="${isGrad ? `background:linear-gradient(135deg, ${escapeHtml(navy)} 0%, ${escapeHtml(primary)} 135%);` : ''}">
          <span class="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${isGrad ? 'bg-white/15 text-white' : 'text-white'}" style="${!isGrad ? `background:${escapeHtml(primary)};` : ''}">${escapeHtml(p.badge || 'Platform')}</span>
          <div class="text-base font-extrabold mt-2">${escapeHtml(title)}</div>
          <p class="text-[11.5px] mt-1 ${isGrad ? 'text-white/85' : 'text-slate-500'}">${escapeHtml(sub)}</p>
          <div class="mt-3 flex flex-wrap gap-2">
            <span class="px-3 py-1 rounded-lg text-[11px] font-bold text-white" style="background:${escapeHtml(primary)};">${escapeHtml(p.primaryCta || 'Get Started')}</span>
            ${p.secondaryCta ? `<span class="px-3 py-1 rounded-lg text-[11px] font-semibold ${isGrad ? 'bg-white/15 text-white' : 'border border-slate-300 text-slate-700'}">${escapeHtml(p.secondaryCta)}</span>` : ''}
          </div>
        </div>
      `;
    } else if (sec.type === 'features') {
      const items = Array.isArray(p.items) && p.items.length > 0 ? p.items : [
        { title: 'Fast Setup', subtitle: 'Deploy in minutes' },
        { title: 'Live Tokens', subtitle: 'Zero-drift theming' },
        { title: 'Enterprise Ready', subtitle: 'WCAG AA compliant' }
      ];
      bodyHtml = `
        <div class="rounded-xl border border-slate-200 bg-white p-3.5 space-y-2.5">
          <div class="text-xs font-extrabold text-[var(--ds-brand-navy)]">${escapeHtml(p.title || 'Platform Capabilities')}</div>
          <div class="grid grid-cols-3 gap-2">
            ${items.slice(0, 6).map((it) => `
              <div class="p-2.5 rounded-lg bg-slate-50 border border-slate-200/80">
                <span class="w-4 h-4 rounded block mb-1" style="background:${escapeHtml(primary)};"></span>
                <div class="text-[11px] font-bold text-slate-800 truncate">${escapeHtml(it.title || 'Feature')}</div>
                ${it.subtitle ? `<div class="text-[10px] text-slate-500 truncate mt-0.5">${escapeHtml(it.subtitle)}</div>` : ''}
              </div>
            `).join('')}
          </div>
        </div>
      `;
    } else if (sec.type === 'workspace-kpi') {
      bodyHtml = `
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
          ${[['Shared UI', '@enterprise/ds-ui'], ['Routes', (proj?.routes || ['/']).length], ['Arch', proj?.architecture || 'hybrid'], ['Owner', proj?.owner || 'Team']].map(([k, v]) => `
            <div class="rounded-xl border border-slate-200 bg-white p-2.5">
              <div class="text-[10px] font-bold uppercase text-slate-400">${k}</div>
              <div class="text-xs font-extrabold text-[var(--ds-brand-navy)] mt-0.5 truncate">${escapeHtml(v)}</div>
            </div>
          `).join('')}
        </div>
      `;
    } else if (sec.type === 'workspace-table') {
      bodyHtml = `
        <div class="rounded-xl border border-slate-200 bg-white p-3 space-y-2">
          <div class="text-xs font-bold text-[var(--ds-brand-navy)]">${escapeHtml(p.title || 'Tenant Workspace Activity')}</div>
          <div class="space-y-1 text-[11px]">
            <div class="grid grid-cols-3 px-2 py-1 rounded bg-slate-100 font-bold text-slate-500"><span>Member</span><span>Module</span><span>Status</span></div>
            <div class="grid grid-cols-3 px-2 py-1"><span>Aarav Sharma</span><span>Design Tokens</span><span class="text-emerald-700 font-semibold">● Active</span></div>
            <div class="grid grid-cols-3 px-2 py-1"><span>Maya Lin</span><span>Shared UI</span><span class="text-emerald-700 font-semibold">● Active</span></div>
          </div>
        </div>
      `;
    } else if (sec.type === 'pricing') {
      bodyHtml = `
        <div class="rounded-xl border border-slate-200 bg-white p-3.5 space-y-2">
          <div class="text-xs font-extrabold text-center text-[var(--ds-brand-navy)]">${escapeHtml(p.title || 'Pricing')}</div>
          <div class="grid grid-cols-3 gap-2 text-center text-[11px]">
            <div class="p-2 rounded-lg border border-slate-200"><div class="font-bold">Starter</div><div class="font-extrabold mt-0.5">$29</div></div>
            <div class="p-2 rounded-lg text-white" style="background:${escapeHtml(navy)};"><div class="font-bold">Pro</div><div class="font-extrabold mt-0.5">$79</div></div>
            <div class="p-2 rounded-lg border border-slate-200"><div class="font-bold">Enterprise</div><div class="font-extrabold mt-0.5">Custom</div></div>
          </div>
        </div>
      `;
    } else if (sec.type === 'testimonials') {
      const items = Array.isArray(p.items) && p.items.length > 0 ? p.items : [
        { label: 'VP Engineering', subtitle: 'Cut UI delivery time in half.' },
        { label: 'Design Lead', subtitle: 'Zero-drift multi-tenant theming.' }
      ];
      bodyHtml = `
        <div class="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-2">
          <div class="text-xs font-extrabold text-[var(--ds-brand-navy)]">${escapeHtml(p.title || 'Trusted by product teams')}</div>
          <div class="grid grid-cols-2 gap-2 text-[11px] text-slate-600">
            ${items.slice(0, 4).map((it) => `
              <div class="p-2 rounded-lg bg-white border border-slate-200">"${escapeHtml(it.subtitle || '')}" — <strong>${escapeHtml(it.label || 'Leader')}</strong></div>
            `).join('')}
          </div>
        </div>
      `;
    } else if (sec.type === 'faq') {
      const items = Array.isArray(p.items) && p.items.length > 0 ? p.items : [
        { title: 'Can we customize design tokens?' },
        { title: 'Is multi-tenant routing supported?' }
      ];
      bodyHtml = `
        <div class="rounded-xl border border-slate-200 bg-white p-3.5 space-y-1.5">
          <div class="text-xs font-extrabold text-[var(--ds-brand-navy)]">${escapeHtml(p.title || 'Frequently Asked Questions')}</div>
          ${items.slice(0, 4).map((it) => `
            <div class="p-2 rounded bg-slate-50 border border-slate-200 text-[11px] flex justify-between"><span>${escapeHtml(it.title || 'Question')}</span><span>+</span></div>
          `).join('')}
        </div>
      `;
    } else if (sec.type === 'stats') {
      const items = Array.isArray(p.items) && p.items.length > 0 ? p.items : [
        { value: '99.99%', title: 'Uptime' },
        { value: '10x', title: 'Faster' },
        { value: '<45ms', title: 'Edge' },
        { value: '100%', title: 'WCAG AA' }
      ];
      const isNavy = sec.variant === 'navy-band' || p.tone === 'navy';
      bodyHtml = `
        <div class="rounded-xl p-3.5 ${isNavy ? 'text-white' : 'bg-white border border-slate-200'}" style="${isNavy ? `background:${escapeHtml(navy)};` : ''}">
          <div class="text-xs font-extrabold mb-2 ${isNavy ? 'text-white' : 'text-[var(--ds-brand-navy)]'}">${escapeHtml(p.title || 'Platform at Scale')}</div>
          <div class="grid grid-cols-4 gap-2 text-center">
            ${items.slice(0, 4).map((it) => `
              <div class="p-2 rounded-lg ${isNavy ? 'bg-white/10' : 'bg-slate-50 border border-slate-200/80'}">
                <div class="text-sm font-extrabold" style="color:${isNavy ? '#fff' : escapeHtml(primary)};">${escapeHtml(it.value || '99%')}</div>
                <div class="text-[10px] font-semibold truncate">${escapeHtml(it.title || 'Metric')}</div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    } else if (sec.type === 'logo-cloud') {
      const items = Array.isArray(p.items) && p.items.length > 0 ? p.items : [{ title: 'Acme Corp' }, { title: 'Vanguard' }, { title: 'Northstar' }];
      bodyHtml = `
        <div class="rounded-xl border border-slate-200 bg-white p-3 text-center space-y-2">
          <div class="text-[10px] font-bold uppercase tracking-wider text-slate-400">${escapeHtml(p.title || 'Trusted by teams')}</div>
          <div class="flex flex-wrap justify-center gap-1.5">
            ${items.map((it) => `<span class="px-2.5 py-1 rounded-full bg-slate-50 border border-slate-200 text-[10.5px] font-bold text-[var(--ds-brand-navy)]">${escapeHtml(it.title || 'Partner')}</span>`).join('')}
          </div>
        </div>
      `;
    } else {
      bodyHtml = `
        <div class="rounded-xl p-4 text-white flex flex-wrap items-center justify-between gap-2" style="background:${escapeHtml(navy)};">
          <div>
            <div class="text-xs font-extrabold">${escapeHtml(p.title || 'Ready to launch?')}</div>
            <div class="text-[11px] text-white/75">${escapeHtml(p.subtitle || 'Start your workspace today.')}</div>
          </div>
          <span class="px-3 py-1 rounded-lg text-[11px] font-bold text-white" style="background:${escapeHtml(primary)};">${escapeHtml(p.primaryCta || 'Launch Workspace')}</span>
        </div>
      `;
    }

    return `
      <div draggable="true" class="group relative rounded-xl cursor-pointer transition ${ringCls}" data-canvas-idx="${idx}">
        <div class="absolute -top-2.5 right-2 z-10 ${selected ? 'flex' : 'hidden group-hover:flex'} items-center gap-1 bg-[#0d2847] text-white rounded-md px-1.5 py-0.5 text-[10px] font-bold shadow">
          <button type="button" class="layer-move-up px-1 hover:text-emerald-300" data-idx="${idx}" title="Move Up">↑</button>
          <button type="button" class="layer-move-down px-1 hover:text-emerald-300" data-idx="${idx}" title="Move Down">↓</button>
          <button type="button" class="layer-duplicate px-1 hover:text-sky-300" data-idx="${idx}" title="Duplicate">⧉</button>
          <button type="button" class="layer-remove px-1 hover:text-red-300" data-idx="${idx}" title="Remove">✕</button>
        </div>
        ${bodyHtml}
      </div>
    `;
  }

  function renderJsonPane() {
    const editor = document.getElementById('designerJsonEditor');
    if (!editor) return;
    const payload = {
      headerTemplate: state.headerTemplate,
      sidebarTemplate: state.sidebarTemplate,
      sidebarPosition: state.sidebarPosition,
      footerTemplate: state.footerTemplate,
      sections: state.sections
    };
    editor.value = JSON.stringify(payload, null, 2);
  }

  function renderCanvas() {
    const canvas = document.getElementById('designerCanvas');
    const jsonPane = document.getElementById('designerJsonPane');
    const vpGroup = document.getElementById('canvasViewportGroup');
    document.getElementById('viewCanvasBtn')?.classList.toggle('active', state.centerView === 'canvas');
    document.getElementById('viewJsonBtn')?.classList.toggle('active', state.centerView === 'json');
    canvas?.classList.toggle('hidden', state.centerView !== 'canvas');
    jsonPane?.classList.toggle('hidden', state.centerView !== 'json');
    vpGroup?.classList.toggle('hidden', state.centerView !== 'canvas');

    if (state.centerView === 'json') {
      renderJsonPane();
      return;
    }

    const proj = getSelectedProject();
    if (!canvas || !proj) return;

    document.getElementById('canvasDesktopBtn')?.classList.toggle('active', state.viewport === 'desktop');
    document.getElementById('canvasMobileBtn')?.classList.toggle('active', state.viewport === 'mobile');

    const previewTenant = {
      ...proj,
      headerTemplate: state.headerTemplate,
      footerTemplate: state.footerTemplate
    };
    const hideBranding = proj.brandingEnabled === false;
    const headerHtml = !hideBranding && TPL ? TPL.renderHeaderPreview(state.headerTemplate, previewTenant) : '';
    const footerHtml = !hideBranding && TPL ? TPL.renderFooterPreview(state.footerTemplate, previewTenant) : '';
    const showSidebar = state.sidebarTemplate !== 'none';
    const primary = proj.theme?.brandPrimary || '#009b4d';

    const isSlimSidebar = state.sidebarTemplate === 'slim-icon-rail';
    const sidebarWidth = isSlimSidebar ? '64px' : '210px';
    const sidebarHtml = showSidebar ? `
      <aside class="shrink-0 rounded-xl border border-slate-200 bg-white p-2.5 space-y-2 ${state.sidebarPosition === 'right' ? 'order-last' : ''}" style="width:${sidebarWidth};">
        <div class="text-[10px] font-bold uppercase text-slate-400 truncate">${isSlimSidebar ? 'Nav' : `Sidebar (${escapeHtml(state.sidebarTemplate)})`}</div>
        ${(proj.routes || ['/']).map((r, i) => `
          <div class="px-2 py-1.5 rounded-lg text-[11px] font-semibold truncate ${i === 0 ? 'text-white' : 'text-slate-600 bg-slate-50'}" style="${i === 0 ? `background:${escapeHtml(primary)};` : ''}">${isSlimSidebar ? escapeHtml(r === '/' ? '⌂' : r.slice(1, 3).toUpperCase()) : escapeHtml(r === '/' ? '/ (Home)' : r)}</div>
        `).join('')}
      </aside>
    ` : '';

    const sectionsHtml = state.sections.length > 0
      ? state.sections.map((sec, idx) => renderSectionPreviewBlock(sec, proj, idx)).join('')
      : `<div class="p-8 text-center text-xs text-slate-400 border border-dashed border-slate-300 rounded-xl bg-white">Add sections from the left panel to design the home page.</div>`;

    canvas.innerHTML = `
      <div class="${state.viewport === 'mobile' ? 'max-w-[360px] mx-auto my-3 rounded-2xl border-2 border-slate-300 overflow-hidden bg-[#f3f6fa] shadow-md' : 'w-full'}">
        ${headerHtml ? `<div class="p-2 bg-white border-b border-slate-200">${headerHtml}</div>` : ''}
        <div class="p-3 ${showSidebar && state.viewport === 'desktop' ? 'flex items-start gap-3' : 'space-y-3'}">
          ${state.viewport === 'desktop' ? sidebarHtml : ''}
          <div class="${showSidebar && state.viewport === 'desktop' ? 'flex-1 min-w-0' : ''} space-y-3 min-w-0">
            ${sectionsHtml}
          </div>
        </div>
        ${footerHtml ? `<div class="p-2 bg-white border-t border-slate-200">${footerHtml}</div>` : ''}
      </div>
    `;
  }

  function renderInspector() {
    const body = document.getElementById('designerInspectorBody');
    const badge = document.getElementById('inspectorSectionBadge');
    if (!body) return;

    const sec = state.sections[state.selectedIdx];
    if (!sec) {
      if (badge) badge.textContent = 'None';
      body.innerHTML = `<div class="p-4 text-center text-slate-400 border border-dashed border-slate-200 rounded-lg">Select a section on the left or canvas to edit its properties.</div>`;
      return;
    }

    const def = getCatalogDef(sec.type);
    const p = sec.props || {};
    if (badge) badge.textContent = def.name;

    const supportsItems = ['features', 'faq', 'stats', 'testimonials', 'logo-cloud'].includes(sec.type);
    const items = Array.isArray(p.items) ? p.items : [];
    const itemsHtml = supportsItems ? `
      <div class="pt-2 border-t border-slate-100 space-y-2">
        <div class="flex items-center justify-between">
          <span class="text-[11px] font-bold text-slate-600">Section Items (${items.length})</span>
          <button type="button" id="inspAddItemBtn" class="px-2 py-0.5 rounded bg-emerald-50 text-[#009b4d] font-bold text-[10.5px] border border-emerald-200 hover:bg-emerald-100 cursor-pointer">+ Add Item</button>
        </div>
        <div class="space-y-1.5 max-h-[220px] overflow-y-auto pr-0.5">
          ${items.map((it, itemIdx) => `
            <div class="p-2 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5" data-item-idx="${itemIdx}">
              <div class="flex items-center justify-between gap-1">
                <span class="text-[10px] font-mono font-bold text-slate-400">#${itemIdx + 1}</span>
                <button type="button" class="insp-remove-item text-[10px] font-bold text-red-600 hover:underline cursor-pointer" data-item-idx="${itemIdx}">Remove</button>
              </div>
              ${sec.type === 'stats' ? `<input type="text" class="insp-item-field ds-input py-1 px-2 text-xs" data-item-idx="${itemIdx}" data-field="value" value="${escapeHtml(it.value || '')}" placeholder="Value (e.g. 99.99%)" />` : ''}
              ${sec.type === 'testimonials' ? `
                <div class="grid grid-cols-2 gap-1">
                  <input type="text" class="insp-item-field ds-input py-1 px-2 text-xs" data-item-idx="${itemIdx}" data-field="label" value="${escapeHtml(it.label || '')}" placeholder="Author" />
                  <input type="text" class="insp-item-field ds-input py-1 px-2 text-xs" data-item-idx="${itemIdx}" data-field="meta" value="${escapeHtml(it.meta || '')}" placeholder="Role" />
                </div>
              ` : `<input type="text" class="insp-item-field ds-input py-1 px-2 text-xs" data-item-idx="${itemIdx}" data-field="title" value="${escapeHtml(it.title || '')}" placeholder="${sec.type === 'faq' ? 'Question' : 'Title / Label'}" />`}
              ${sec.type !== 'logo-cloud' ? `<input type="text" class="insp-item-field ds-input py-1 px-2 text-xs" data-item-idx="${itemIdx}" data-field="subtitle" value="${escapeHtml(it.subtitle || '')}" placeholder="${sec.type === 'faq' ? 'Answer' : sec.type === 'testimonials' ? 'Quote' : 'Description'}" />` : ''}
            </div>
          `).join('')}
        </div>
      </div>
    ` : '';

    body.innerHTML = `
      <div>
        <label class="block text-[11px] font-bold text-slate-600 mb-1">Layout Variant</label>
        <select id="inspVariantSelect" class="ds-select py-1.5 px-2.5 text-xs bg-white">
          ${def.variants.map((v) => `<option value="${escapeHtml(v.id)}" ${sec.variant === v.id ? 'selected' : ''}>${escapeHtml(v.name)}</option>`).join('')}
        </select>
      </div>
      <div>
        <label class="block text-[11px] font-bold text-slate-600 mb-1">Surface Tone</label>
        <select id="inspToneSelect" class="ds-select py-1.5 px-2.5 text-xs bg-white">
          ${[['surface', 'White Surface'], ['subtle', 'Subtle Tint'], ['navy', 'Brand Navy'], ['gradient', 'Navy -> Primary Gradient']].map(([val, lbl]) => `
            <option value="${val}" ${(p.tone || 'surface') === val ? 'selected' : ''}>${lbl}</option>
          `).join('')}
        </select>
      </div>
      <div>
        <label class="block text-[11px] font-bold text-slate-600 mb-1">Badge / Eyebrow</label>
        <input id="inspBadgeInput" type="text" class="ds-input py-1.5 px-2.5 text-xs" value="${escapeHtml(p.badge || '')}" placeholder="e.g. SaaS Platform" />
      </div>
      <div>
        <label class="block text-[11px] font-bold text-slate-600 mb-1">Heading / Title</label>
        <input id="inspTitleInput" type="text" class="ds-input py-1.5 px-2.5 text-xs" value="${escapeHtml(p.title || '')}" placeholder="Section heading..." />
      </div>
      <div>
        <label class="block text-[11px] font-bold text-slate-600 mb-1">Subtitle / Description</label>
        <textarea id="inspSubtitleInput" rows="2" class="ds-textarea py-1.5 px-2.5 text-xs" placeholder="Supporting copy...">${escapeHtml(p.subtitle || '')}</textarea>
      </div>
      <div class="grid grid-cols-2 gap-2">
        <div>
          <label class="block text-[11px] font-bold text-slate-600 mb-1">Primary CTA</label>
          <input id="inspPrimaryCtaInput" type="text" class="ds-input py-1.5 px-2 text-xs" value="${escapeHtml(p.primaryCta || '')}" placeholder="Get Started" />
        </div>
        <div>
          <label class="block text-[11px] font-bold text-slate-600 mb-1">Secondary CTA</label>
          <input id="inspSecondaryCtaInput" type="text" class="ds-input py-1.5 px-2 text-xs" value="${escapeHtml(p.secondaryCta || '')}" placeholder="Optional" />
        </div>
      </div>
      ${itemsHtml}
      <div class="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
        <button type="button" id="inspDuplicateBtn" class="ds-btn ds-btn-neutral-hover ds-btn-sm flex-1 justify-center">Duplicate</button>
        <button type="button" id="inspDeleteBtn" class="ds-btn ds-btn-danger-ghost ds-btn-sm flex-1 justify-center border border-red-200">Remove</button>
      </div>
    `;
  }

  function renderAll() {
    renderLayers();
    renderCanvas();
    renderInspector();
  }

  function moveSection(idx, delta) {
    const nextIdx = idx + delta;
    if (nextIdx < 0 || nextIdx >= state.sections.length) return;
    pushHistory();
    const [moved] = state.sections.splice(idx, 1);
    state.sections.splice(nextIdx, 0, moved);
    state.selectedIdx = nextIdx;
    markDirty(true);
    renderAll();
  }

  function reorderSection(fromIdx, toIdx) {
    if (fromIdx === toIdx || fromIdx < 0 || toIdx < 0 || fromIdx >= state.sections.length || toIdx >= state.sections.length) return;
    pushHistory();
    const [moved] = state.sections.splice(fromIdx, 1);
    state.sections.splice(toIdx, 0, moved);
    state.selectedIdx = toIdx;
    markDirty(true);
    renderAll();
  }

  function insertSection(typeId, atIdx = state.sections.length) {
    const def = getCatalogDef(typeId);
    pushHistory();
    const newSec = {
      type: def.id,
      variant: def.variants[0].id,
      props: cloneDefaults(def.defaults)
    };
    const target = Math.max(0, Math.min(atIdx, state.sections.length));
    state.sections.splice(target, 0, newSec);
    state.selectedIdx = target;
    markDirty(true);
    renderAll();
  }

  function duplicateSection(idx) {
    const src = state.sections[idx];
    if (!src) return;
    pushHistory();
    const copy = JSON.parse(JSON.stringify(src));
    state.sections.splice(idx + 1, 0, copy);
    state.selectedIdx = idx + 1;
    markDirty(true);
    renderAll();
  }

  function removeSection(idx) {
    if (idx < 0 || idx >= state.sections.length) return;
    pushHistory();
    state.sections.splice(idx, 1);
    state.selectedIdx = Math.min(state.selectedIdx, state.sections.length - 1);
    markDirty(true);
    renderAll();
  }

  function wireEvents() {
    document.getElementById('designerTenantSelect')?.addEventListener('change', (e) => {
      if (state.dirty && !window.confirm('Discard unsaved layout changes for this tenant?')) {
        e.target.value = state.selectedProjectId;
        return;
      }
      const proj = state.projects.find((p) => p.id === e.target.value);
      loadProjectIntoState(proj);
      renderAll();
    });

    document.getElementById('designerHeaderSelect')?.addEventListener('change', (e) => {
      pushHistory();
      state.headerTemplate = e.target.value;
      markDirty(true);
      renderCanvas();
    });
    document.getElementById('designerSidebarSelect')?.addEventListener('change', (e) => {
      pushHistory();
      state.sidebarTemplate = e.target.value;
      markDirty(true);
      renderCanvas();
    });
    document.getElementById('designerSidebarPosSelect')?.addEventListener('change', (e) => {
      pushHistory();
      state.sidebarPosition = e.target.value === 'right' ? 'right' : 'left';
      markDirty(true);
      renderCanvas();
    });
    document.getElementById('designerFooterSelect')?.addEventListener('change', (e) => {
      pushHistory();
      state.footerTemplate = e.target.value;
      markDirty(true);
      renderCanvas();
    });

    document.querySelectorAll('.designer-preset-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const preset = STARTER_PRESETS[btn.dataset.preset];
        if (!preset) return;
        pushHistory();
        state.headerTemplate = preset.headerTemplate;
        state.sidebarTemplate = preset.sidebarTemplate;
        state.sidebarPosition = preset.sidebarPosition;
        state.footerTemplate = preset.footerTemplate;
        state.sections = preset.sections.map((s) => {
          const def = getCatalogDef(s.type);
          return { type: def.id, variant: s.variant, props: cloneDefaults(def.defaults) };
        });
        state.selectedIdx = 0;
        syncChromeSelects();
        markDirty(true);
        renderAll();
        toast(`Loaded "${preset.name}" starter layout. Click Save & Publish to apply.`);
      });
    });

    document.getElementById('designerPaletteSearch')?.addEventListener('input', (e) => {
      state.paletteQuery = e.target.value || '';
      renderPalette();
    });

    document.getElementById('designerSectionPalette')?.addEventListener('click', (e) => {
      const btn = e.target.closest('.add-section-btn');
      if (!btn) return;
      insertSection(btn.dataset.sectionType);
    });

    let dragPayload = null;
    let currentDropTarget = null;
    let currentInsertBefore = true;

    const clearDropHints = () => {
      document.querySelectorAll('.designer-drop-indicator').forEach((el) => el.remove());
      currentDropTarget = null;
    };

    const createDropIndicator = (label) => {
      const wrap = document.createElement('div');
      wrap.className = 'designer-drop-indicator pointer-events-none';
      wrap.style.cssText = 'position:relative;height:4px;margin:8px 0;border-radius:999px;background:#009b4d;box-shadow:0 0 0 4px rgba(0,155,77,0.18);z-index:30;';
      const pill = document.createElement('span');
      pill.style.cssText = 'position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);background:#009b4d;color:#ffffff;font-size:10px;font-weight:700;padding:2px 8px;border-radius:999px;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,0.15);';
      pill.textContent = label;
      wrap.appendChild(pill);
      return wrap;
    };

    document.getElementById('designerSectionPalette')?.addEventListener('dragstart', (e) => {
      const btn = e.target.closest('.add-section-btn');
      if (!btn) return;
      dragPayload = { kind: 'new', type: btn.dataset.sectionType };
      e.dataTransfer.effectAllowed = 'copy';
      e.dataTransfer.setData('text/plain', btn.dataset.sectionType || 'section');
    });
    document.addEventListener('dragend', () => {
      dragPayload = null;
      clearDropHints();
    });

    const wireDropTarget = (container) => {
      if (!container) return;
      container.addEventListener('dragstart', (e) => {
        const row = e.target.closest('[data-layer-idx], [data-canvas-idx]');
        if (!row) return;
        const idx = Number(row.dataset.layerIdx ?? row.dataset.canvasIdx);
        if (Number.isNaN(idx)) return;
        dragPayload = { kind: 'move', idx };
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', String(idx));
      });
      container.addEventListener('dragover', (e) => {
        if (!dragPayload) return;
        e.preventDefault();
        e.dataTransfer.dropEffect = dragPayload.kind === 'new' ? 'copy' : 'move';
        const target = e.target.closest('[data-layer-idx], [data-canvas-idx]');
        if (!target || !target.parentNode) return;

        const rect = target.getBoundingClientRect();
        const insertBefore = e.clientY < rect.top + rect.height / 2;
        if (currentDropTarget === target && currentInsertBefore === insertBefore) return;

        clearDropHints();
        currentDropTarget = target;
        currentInsertBefore = insertBefore;

        const label = dragPayload.kind === 'new' ? 'Insert section here' : 'Move section here';
        const line = createDropIndicator(label);
        target.parentNode.insertBefore(line, insertBefore ? target : target.nextSibling);
      });
      container.addEventListener('dragleave', (e) => {
        if (!container.contains(e.relatedTarget)) {
          clearDropHints();
        }
      });
      container.addEventListener('drop', (e) => {
        if (!dragPayload) return;
        e.preventDefault();
        const target = e.target.closest('[data-layer-idx], [data-canvas-idx]') || currentDropTarget;
        const insertBefore = target === currentDropTarget
          ? currentInsertBefore
          : (target ? e.clientY < target.getBoundingClientRect().top + target.getBoundingClientRect().height / 2 : false);
        clearDropHints();

        const rawIdx = target ? Number(target.dataset.layerIdx ?? target.dataset.canvasIdx) : state.sections.length;
        if (dragPayload.kind === 'new') {
          const insertIdx = Number.isNaN(rawIdx) ? state.sections.length : (insertBefore ? rawIdx : rawIdx + 1);
          insertSection(dragPayload.type, insertIdx);
        } else if (dragPayload.kind === 'move' && !Number.isNaN(rawIdx)) {
          let toIdx = insertBefore ? rawIdx : rawIdx + 1;
          if (dragPayload.idx < toIdx) toIdx -= 1;
          reorderSection(dragPayload.idx, Math.max(0, Math.min(toIdx, state.sections.length - 1)));
        }
        dragPayload = null;
      });
    };

    wireDropTarget(document.getElementById('designerLayersList'));
    wireDropTarget(document.getElementById('designerCanvas'));

    const handleLayerOrCanvasClick = (e) => {
      const upBtn = e.target.closest('.layer-move-up');
      if (upBtn) { e.stopPropagation(); return moveSection(Number(upBtn.dataset.idx), -1); }
      const downBtn = e.target.closest('.layer-move-down');
      if (downBtn) { e.stopPropagation(); return moveSection(Number(downBtn.dataset.idx), 1); }
      const dupBtn = e.target.closest('.layer-duplicate');
      if (dupBtn) { e.stopPropagation(); return duplicateSection(Number(dupBtn.dataset.idx)); }
      const rmBtn = e.target.closest('.layer-remove');
      if (rmBtn) { e.stopPropagation(); return removeSection(Number(rmBtn.dataset.idx)); }

      const item = e.target.closest('[data-layer-idx], [data-canvas-idx]');
      if (item) {
        const idx = Number(item.dataset.layerIdx ?? item.dataset.canvasIdx);
        if (!Number.isNaN(idx)) {
          state.selectedIdx = idx;
          renderAll();
        }
      }
    };

    document.getElementById('designerLayersList')?.addEventListener('click', handleLayerOrCanvasClick);
    document.getElementById('designerCanvas')?.addEventListener('click', handleLayerOrCanvasClick);

    document.getElementById('canvasDesktopBtn')?.addEventListener('click', () => { state.viewport = 'desktop'; renderCanvas(); });
    document.getElementById('canvasMobileBtn')?.addEventListener('click', () => { state.viewport = 'mobile'; renderCanvas(); });
    document.getElementById('viewCanvasBtn')?.addEventListener('click', () => { state.centerView = 'canvas'; renderCanvas(); });
    document.getElementById('viewJsonBtn')?.addEventListener('click', () => { state.centerView = 'json'; renderCanvas(); });

    document.getElementById('copyJsonBtn')?.addEventListener('click', async () => {
      const text = document.getElementById('designerJsonEditor')?.value || '';
      try {
        await navigator.clipboard.writeText(text);
        toast('Copied layout JSON to clipboard!', 'success');
      } catch {
        toast('Select and copy JSON from the editor.', 'info');
      }
    });

    document.getElementById('applyJsonBtn')?.addEventListener('click', () => {
      try {
        const parsed = JSON.parse(document.getElementById('designerJsonEditor')?.value || '{}');
        pushHistory();
        if (parsed.headerTemplate) state.headerTemplate = parsed.headerTemplate;
        if (parsed.sidebarTemplate) state.sidebarTemplate = parsed.sidebarTemplate;
        if (parsed.sidebarPosition) state.sidebarPosition = parsed.sidebarPosition === 'right' ? 'right' : 'left';
        if (parsed.footerTemplate) state.footerTemplate = parsed.footerTemplate;
        if (Array.isArray(parsed.sections)) {
          state.sections = parsed.sections.map((s) => {
            const def = getCatalogDef(s.type);
            return {
              type: def.id,
              variant: s.variant || def.variants[0].id,
              props: { ...cloneDefaults(def.defaults), ...(s.props || {}) }
            };
          });
          state.selectedIdx = state.sections.length > 0 ? 0 : -1;
        }
        syncChromeSelects();
        markDirty(true);
        renderAll();
        toast('Applied JSON layout to designer!', 'success');
      } catch (err) {
        toast(`Invalid JSON: ${err.message}`, 'danger');
      }
    });

    document.getElementById('designerUndoBtn')?.addEventListener('click', undo);
    document.getElementById('designerRedoBtn')?.addEventListener('click', redo);

    const insp = document.getElementById('designerInspectorBody');
    insp?.addEventListener('input', (e) => {
      const sec = state.sections[state.selectedIdx];
      if (!sec) return;
      sec.props = sec.props || {};
      if (e.target.classList.contains('insp-item-field')) {
        const itemIdx = Number(e.target.dataset.itemIdx);
        const field = e.target.dataset.field;
        if (Array.isArray(sec.props.items) && sec.props.items[itemIdx] && field) {
          sec.props.items[itemIdx][field] = e.target.value;
          markDirty(true);
          renderCanvas();
        }
        return;
      }
      if (e.target.id === 'inspBadgeInput') sec.props.badge = e.target.value;
      else if (e.target.id === 'inspTitleInput') sec.props.title = e.target.value;
      else if (e.target.id === 'inspSubtitleInput') sec.props.subtitle = e.target.value;
      else if (e.target.id === 'inspPrimaryCtaInput') sec.props.primaryCta = e.target.value;
      else if (e.target.id === 'inspSecondaryCtaInput') sec.props.secondaryCta = e.target.value;
      markDirty(true);
      renderCanvas();
    });
    insp?.addEventListener('change', (e) => {
      const sec = state.sections[state.selectedIdx];
      if (!sec) return;
      pushHistory();
      sec.props = sec.props || {};
      if (e.target.id === 'inspVariantSelect') sec.variant = e.target.value;
      else if (e.target.id === 'inspToneSelect') sec.props.tone = e.target.value;
      markDirty(true);
      renderLayers();
      renderCanvas();
    });
    insp?.addEventListener('click', (e) => {
      const sec = state.sections[state.selectedIdx];
      if (e.target.closest('#inspAddItemBtn') && sec) {
        pushHistory();
        sec.props = sec.props || {};
        sec.props.items = Array.isArray(sec.props.items) ? sec.props.items : [];
        sec.props.items.push({ title: 'New Item', subtitle: 'Supporting details...', value: '100%', label: 'Customer', meta: 'Role' });
        markDirty(true);
        renderAll();
        return;
      }
      const rmItem = e.target.closest('.insp-remove-item');
      if (rmItem && sec && Array.isArray(sec.props?.items)) {
        pushHistory();
        sec.props.items.splice(Number(rmItem.dataset.itemIdx), 1);
        markDirty(true);
        renderAll();
        return;
      }
      if (e.target.closest('#inspDuplicateBtn')) duplicateSection(state.selectedIdx);
      if (e.target.closest('#inspDeleteBtn')) removeSection(state.selectedIdx);
    });

    document.addEventListener('keydown', (e) => {
      const mod = e.ctrlKey || e.metaKey;
      if (mod && e.key.toLowerCase() === 's') {
        e.preventDefault();
        document.getElementById('designerSaveBtn')?.click();
      } else if (mod && e.key.toLowerCase() === 'z' && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) {
        e.preventDefault();
        if (e.shiftKey) redo();
        else undo();
      } else if (mod && e.key.toLowerCase() === 'y' && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) {
        e.preventDefault();
        redo();
      }
    });

    document.getElementById('designerResetBtn')?.addEventListener('click', () => {
      loadProjectIntoState(getSelectedProject());
      renderAll();
      toast('Reverted to last saved layout.');
    });

    document.getElementById('designerSaveBtn')?.addEventListener('click', async () => {
      const proj = getSelectedProject();
      if (!proj) return;
      const btn = document.getElementById('designerSaveBtn');
      if (btn) btn.disabled = true;
      try {
        const res = await api.updateProject(proj.id, {
          headerTemplate: state.headerTemplate,
          sidebarTemplate: state.sidebarTemplate,
          sidebarPosition: state.sidebarPosition,
          footerTemplate: state.footerTemplate,
          sections: state.sections
        });
        const idx = state.projects.findIndex((p) => p.id === proj.id);
        if (idx >= 0 && res?.project) state.projects[idx] = res.project;
        markDirty(false);
        const host = window.location.hostname || '127.0.0.1';
        window.open(`http://${host}:3100/${encodeURIComponent(proj.slug)}`, `wb_site_${proj.slug}`);
        toast(`Published page layout for "${proj.name}"!`, 'success');
      } catch (err) {
        toast(err.message || 'Failed to save layout', 'danger');
      } finally {
        if (btn) btn.disabled = false;
      }
    });
  }

  document.addEventListener('DOMContentLoaded', async () => {
    await initSharedLayout();
    populateStaticControls();
    try {
      const res = await api.getProjects();
      state.projects = (res.projects || []).filter((p) => p.status !== 'Archived');
    } catch {
      toast('Start Node.js backend (node server.js) to save designer layouts.', 'warning');
    }

    const sel = document.getElementById('designerTenantSelect');
    if (sel) {
      sel.innerHTML = state.projects.map((p) =>
        `<option value="${escapeHtml(p.id)}">${escapeHtml(p.name)} (/${escapeHtml(p.slug)})</option>`
      ).join('');
    }

    const params = new URLSearchParams(window.location.search);
    const requested = params.get('tenant') || params.get('project');
    const initial = requested
      ? state.projects.find((p) => p.id === requested || p.slug === requested) || state.projects[0]
      : state.projects[0];
    if (initial && sel) sel.value = initial.id;
    loadProjectIntoState(initial);
    renderAll();
    wireEvents();
  });
})();
