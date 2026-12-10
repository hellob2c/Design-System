/**
 * Enterprise Design System - React + Next.js Projects Registry Controller (projects.html)
 */

(function () {
  const api = window.DesignSystemAPI;
  const { escapeHtml, toast, initSharedLayout } = window.DSLayout;
  const ARCHITECTURES = window.DS_ARCHITECTURES || [];
  const TPL = window.DS_LAYOUT_TEMPLATES;

  const VIEW_MODE_KEY = 'DS_PROJECTS_VIEW_MODE';

  const state = {
    projects: [],
    modalDirty: false,
    selectedArch: 'hybrid',
    members: [],
    viewMode: localStorage.getItem(VIEW_MODE_KEY) === 'cards' ? 'cards' : 'rows',
    filters: { q: '', router: 'all', status: 'all' },
    selectedProjectId: null,
    inspectorOpen: true,
    inspectorTab: 'overview',
    sortDir: 'none',
    sharedFileCount: 0,
    activityRange: '14d'
  };

  function toSlug(val) {
    return String(val || '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }

  function getArchLabel(arch) {
    if (arch === 'layer-based') return 'Layer-Based';
    if (arch === 'feature-based') return 'Feature-Based';
    return 'Hybrid';
  }

  function getStatusPill(status) {
    if (status === 'Active') return `<span class="ds-pill ds-pill-success">● Active</span>`;
    if (status === 'In Review') return `<span class="ds-pill ds-pill-warning">● In Review</span>`;
    if (status === 'Archived') return `<span class="ds-pill ds-pill-danger">● Archived</span>`;
    return `<span class="ds-pill ds-pill-info">● Draft</span>`;
  }

  function getEnvironmentMeta(status) {
    if (status === 'Active') {
      return {
        label: 'Production',
        pillClass: 'ds-pill-success',
        dotColor: '#16a34a',
        readiness: 'Ready',
        readinessClass: 'ds-pill-success'
      };
    }
    if (status === 'In Review') {
      return {
        label: 'Staging',
        pillClass: 'ds-pill-warning',
        dotColor: '#d97706',
        readiness: 'In Review',
        readinessClass: 'ds-pill-warning'
      };
    }
    if (status === 'Archived') {
      return {
        label: 'Archived',
        pillClass: 'ds-pill-danger',
        dotColor: '#dc2626',
        readiness: 'Archived',
        readinessClass: 'ds-pill-danger'
      };
    }
    return {
      label: 'Dev',
      pillClass: 'ds-pill-info',
      dotColor: '#0284c7',
      readiness: 'Building',
      readinessClass: 'ds-pill-info'
    };
  }

  function getInitials(name) {
    const parts = String(name || 'Platform').trim().split(/\s+/).filter(Boolean);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function getOwnerAvatarStyle(owner) {
    const palettes = [
      'background:#dbeafe;color:#1d4ed8;',
      'background:#dcfce7;color:#15803d;',
      'background:#ede9fe;color:#6d28d9;',
      'background:#fef3c7;color:#b45309;',
      'background:#fce7f3;color:#be185d;'
    ];
    let hash = 0;
    const str = String(owner || 'Team');
    for (let i = 0; i < str.length; i += 1) hash = (hash * 31 + str.charCodeAt(i)) % palettes.length;
    return palettes[Math.abs(hash) % palettes.length];
  }

  function formatLastDeploy(project) {
    const raw = project?.updatedAt || project?.createdAt;
    if (!raw) return 'Jan 26, 10:24';
    const d = new Date(raw);
    if (Number.isNaN(d.getTime())) return 'Jan 26, 10:24';
    return d.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  }

  function buildProjectAppIcon(project, size = 34) {
    const slug = String(project?.slug || '').trim();
    if (slug) {
      const favUrl = slug === 'hellob2c'
        ? 'http://127.0.0.1:3100/tenants/hellob2c/favicon.png'
        : `http://127.0.0.1:3100/tenants/${escapeHtml(slug)}/favicon.svg`;
      return `<img src="${favUrl}" alt="${escapeHtml(project?.name || slug)}" class="shrink-0 rounded-lg object-contain bg-white border border-slate-200/80 shadow-xs p-0.5" style="width:${size}px;height:${size}px;" />`;
    }
    const bg = escapeHtml(project?.theme?.brandPrimary || '#009b4d');
    const glyphIndex = String(project?.id || project?.slug || '0').split('').reduce((acc, c) => acc + c.charCodeAt(0), 0) % 4;
    const glyphs = [
      `<svg width="${Math.round(size * 0.52)}" height="${Math.round(size * 0.52)}" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><circle cx="12" cy="12" r="2.2"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(30 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(-30 12 12)"/></svg>`,
      `<svg width="${Math.round(size * 0.52)}" height="${Math.round(size * 0.52)}" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
      `<svg width="${Math.round(size * 0.52)}" height="${Math.round(size * 0.52)}" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
      `<svg width="${Math.round(size * 0.52)}" height="${Math.round(size * 0.52)}" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`
    ];
    return `
      <span class="shrink-0 flex items-center justify-center rounded-lg shadow-xs" style="width:${size}px;height:${size}px;background:${bg};">
        ${glyphs[glyphIndex]}
      </span>
    `;
  }

  function getFrameworkBadgeHtml(project) {
    const isNextPrimary = project?.router === 'Pages Router' || project?.architecture === 'layer-based';
    if (isNextPrimary) {
      return `
        <span class="inline-flex items-center justify-center w-7 h-7 rounded-md bg-slate-100 text-slate-900" title="Next.js 15">
          <span class="w-4 h-4 rounded-full border border-slate-800 text-[9px] font-extrabold flex items-center justify-center">N</span>
        </span>
      `;
    }
    return `
      <span class="inline-flex items-center justify-center w-7 h-7 rounded-md bg-sky-50 text-sky-500" title="React 19">
        <svg class="shrink-0" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="2"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(30 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(90 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(-30 12 12)"/></svg>
      </span>
    `;
  }

  function renderDonutSvg(score, strokeColor) {
    const safeScore = Math.max(0, Math.min(100, Number(score || 0)));
    const r = 34;
    const c = 2 * Math.PI * r;
    const offset = c - (safeScore / 100) * c;
    return `
      <div class="relative w-24 h-24 shrink-0 flex items-center justify-center">
        <svg width="96" height="96" viewBox="0 0 88 88" class="-rotate-90">
          <circle cx="44" cy="44" r="${r}" fill="none" stroke="#e2e8f0" stroke-width="8"></circle>
          <circle cx="44" cy="44" r="${r}" fill="none" stroke="${escapeHtml(strokeColor)}" stroke-width="8" stroke-linecap="round" stroke-dasharray="${c.toFixed(2)}" stroke-dashoffset="${offset.toFixed(2)}"></circle>
        </svg>
        <div class="absolute inset-0 flex flex-col items-center justify-center leading-tight">
          <span class="text-xl font-extrabold text-[var(--ds-brand-navy)]">${safeScore}</span>
          <span class="text-[10.5px] font-medium text-slate-500">Health</span>
        </div>
      </div>
    `;
  }

  function renderDeploymentBarsSvg(project, range = '14d') {
    const count = range === '7d' ? 7 : 12;
    const seedStr = String(project?.id || project?.slug || 'ds');
    let seed = 17;
    for (let i = 0; i < seedStr.length; i += 1) seed = (seed * 33 + seedStr.charCodeAt(i)) % 997;

    const values = [];
    for (let i = 0; i < count; i += 1) {
      const v = 1 + ((seed + i * 7 + (i === count - 1 ? 5 : 0)) % 7);
      values.push(v);
    }

    const width = 280;
    const height = 96;
    const plotLeft = 18;
    const plotBottom = 74;
    const plotHeight = 58;
    const colWidth = (width - plotLeft - 4) / count;
    const barW = Math.min(14, colWidth * 0.62);

    const bars = values.map((v, idx) => {
      const bh = Math.max(6, Math.round((v / 8) * plotHeight));
      const x = plotLeft + idx * colWidth + (colWidth - barW) / 2;
      const y = plotBottom - bh;
      const fill = idx === count - 1 ? '#8b5cf6' : '#c4b5fd';
      return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${bh}" rx="2" fill="${fill}"></rect>`;
    }).join('');

    const yTicks = [0, 2, 4, 6, 8].map((tick) => {
      const y = plotBottom - (tick / 8) * plotHeight;
      return `
        <line x1="${plotLeft}" y1="${y.toFixed(1)}" x2="${width}" y2="${y.toFixed(1)}" stroke="#f1f5f9" stroke-width="1"></line>
        <text x="12" y="${(y + 3).toFixed(1)}" text-anchor="end" font-size="9" fill="#94a3b8">${tick}</text>
      `;
    }).join('');

    const baseDate = new Date();
    const xLabels = [0, 2, 4, 6, 8, count - 1]
      .filter((idx, pos, arr) => idx < count && arr.indexOf(idx) === pos)
      .map((idx) => {
        const d = new Date(baseDate.getTime() - (count - 1 - idx) * 86400000);
        const label = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        const x = plotLeft + idx * colWidth + colWidth / 2;
        return `<text x="${x.toFixed(1)}" y="90" text-anchor="middle" font-size="8.5" fill="#94a3b8">${escapeHtml(label)}</text>`;
      }).join('');

    return `
      <svg viewBox="0 0 ${width} ${height}" class="w-full h-24 overflow-visible" role="img" aria-label="Deployment Activity">
        ${yTicks}
        ${bars}
        ${xLabels}
      </svg>
    `;
  }

  function renderPortfolioHealthStrip(allProjects) {
    const pillsWrap = document.getElementById('portfolioHealthPills');
    const sparkWrap = document.getElementById('portfolioSparkline');
    const total = allProjects.length;

    if (pillsWrap) {
      const healthyCount = allProjects.filter((p) => p.status === 'Active' && Number(p.complianceScore || 0) >= 90).length;
      const attentionCount = allProjects.filter((p) => p.status !== 'Active' || Number(p.complianceScore || 0) < 90).length;
      const reviewCount = allProjects.filter((p) => p.status === 'In Review').length;
      const pct = (n) => (total ? Math.round((n / total) * 100) : 0);

      const pills = [
        {
          filter: 'Active',
          label: 'Healthy',
          pct: pct(healthyCount),
          count: healthyCount,
          dot: '#16a34a',
          cls: 'bg-emerald-50 border-emerald-200 text-emerald-900'
        },
        {
          filter: 'attention',
          label: 'Attention',
          pct: pct(attentionCount),
          count: attentionCount,
          dot: '#d97706',
          cls: 'bg-amber-50 border-amber-200 text-amber-900'
        },
        {
          filter: 'In Review',
          label: 'In Review',
          pct: pct(reviewCount),
          count: reviewCount,
          dot: '#7c3aed',
          cls: 'bg-violet-50 border-violet-200 text-violet-900'
        }
      ];

      pillsWrap.innerHTML = pills.map((item) => {
        const isActive = state.filters.status === item.filter;
        return `
          <button type="button" data-health-filter="${item.filter}" class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[11px] transition ${item.cls} ${isActive ? 'ring-2 ring-violet-400 shadow-xs' : 'hover:opacity-90'}">
            <span class="w-1.5 h-1.5 rounded-full" style="background:${item.dot};"></span>
            <span class="font-bold">${item.label}</span>
            <span class="font-medium opacity-80">${item.pct}% (${item.count})</span>
          </button>
        `;
      }).join('');
    }

    if (sparkWrap) {
      sparkWrap.innerHTML = `
        <svg width="110" height="24" viewBox="0 0 160 34" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="opsSparkFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#10b981" stop-opacity="0.24"/>
              <stop offset="100%" stop-color="#10b981" stop-opacity="0.0"/>
            </linearGradient>
          </defs>
          <path d="M2 29 L24 27 L46 21 L68 21 L90 14 L112 15 L134 8 L158 5 L158 34 L2 34 Z" fill="url(#opsSparkFill)"/>
          <path d="M2 29 L24 27 L46 21 L68 21 L90 14 L112 15 L134 8 L158 5" stroke="#16a34a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      `;
    }
  }

  function populateTemplateSelects() {
    if (!TPL) return;
    const hSel = document.getElementById('projectHeaderTemplateInput');
    const fSel = document.getElementById('projectFooterTemplateInput');
    if (hSel && hSel.options.length <= 1) {
      hSel.innerHTML = `<option value="random">🎲 Random from Collection (Auto)</option>` +
        TPL.headers.map((t) => `<option value="${escapeHtml(t.id)}">${escapeHtml(t.name)} (${escapeHtml(t.badge)})</option>`).join('');
    }
    if (fSel && fSel.options.length <= 1) {
      fSel.innerHTML = `<option value="random">🎲 Random from Collection (Auto)</option>` +
        TPL.footers.map((t) => `<option value="${escapeHtml(t.id)}">${escapeHtml(t.name)} (${escapeHtml(t.badge)})</option>`).join('');
    }
  }

  function renderModalTemplatePreview() {
    if (!TPL) return;
    const box = document.getElementById('modalTemplateLivePreview');
    if (!box) return;
    const name = document.getElementById('projectNameInput')?.value.trim() || 'Tenant Preview';
    const slug = document.getElementById('projectSlugInput')?.value.trim() || toSlug(name) || 'tenant-preview';
    const owner = document.getElementById('projectOwnerInput')?.value.trim() || 'Platform Team';
    const version = document.getElementById('projectVersionInput')?.value.trim() || '0.1.0';
    const status = document.getElementById('projectStatusInput')?.value || 'Active';
    const router = document.getElementById('projectRouterInput')?.value || 'App Router';
    const description = document.getElementById('projectDescInput')?.value.trim() || '';
    const primary = document.getElementById('projectPrimaryColorInput')?.value || '#009b4d';
    const presetParts = (document.getElementById('projectThemePreset')?.value || '#009b4d|#007a3d|#0d2847').split('|');
    const navy = primary === presetParts[0] ? presetParts[2] : '#0d2847';
    const routes = Array.from(document.querySelectorAll('.proj-route-chk:checked')).map((c) => c.value);

    const hId = document.getElementById('projectHeaderTemplateInput')?.value || 'random';
    const fId = document.getElementById('projectFooterTemplateInput')?.value || 'random';
    const previewTenant = {
      name,
      slug,
      owner,
      version,
      status,
      router,
      architecture: state.selectedArch,
      description,
      routes: routes.length ? routes : ['/'],
      theme: { brandPrimary: primary, brandNavy: navy, radiusMd: '8px' }
    };
    box.innerHTML = `
      <div class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Live Header &amp; Footer Preview</div>
      ${TPL.renderHeaderPreview(hId, previewTenant)}
      ${TPL.renderFooterPreview(fId, previewTenant)}
    `;
  }

  function getLayoutBadgeText(p) {
    const h = p.headerTemplate || 'random';
    const f = p.footerTemplate || 'random';
    if (h === 'random' && f === 'random') return '🎲 Random Header & Footer';
    const hName = h === 'random' ? 'Random' : (TPL?.headers.find((t) => t.id === h)?.name || h);
    const fName = f === 'random' ? 'Random' : (TPL?.footers.find((t) => t.id === f)?.name || f);
    return `${hName} + ${fName}`;
  }

  function renderArchitectureCards() {
    const container = document.getElementById('archCardsContainer');
    const preview = document.getElementById('archTreePreview');
    const hidden = document.getElementById('projectArchInput');
    if (hidden) hidden.value = state.selectedArch;

    if (container) {
      container.innerHTML = ARCHITECTURES.map((arch) => {
        const selected = arch.id === state.selectedArch;
        return `
          <button type="button" class="ds-arch-option ${selected ? 'selected' : ''}" data-arch-id="${escapeHtml(arch.id)}">
            <div class="flex items-center justify-between gap-2 mb-1">
              <span class="text-xs font-extrabold text-[var(--ds-brand-navy)]">${escapeHtml(arch.name)}</span>
              <span class="ds-pill ${selected ? 'ds-pill-success' : 'ds-pill-neutral'}">${escapeHtml(arch.badge)}</span>
            </div>
            <p class="text-[11.5px] text-slate-600 leading-snug">${escapeHtml(arch.summary)}</p>
          </button>
        `;
      }).join('');
    }

    const activeArch = ARCHITECTURES.find((a) => a.id === state.selectedArch) || ARCHITECTURES[0];
    if (preview && activeArch) {
      const rawSlug = document.getElementById('projectSlugInput')?.value.trim();
      const liveSlug = rawSlug || '<slug>';
      const routerVal = document.getElementById('projectRouterInput')?.value || 'App Router';
      const routeFolder = routerVal === 'Pages Router' ? 'src/pages/' : 'src/app/';
      const selectedRoutes = Array.from(document.querySelectorAll('.proj-route-chk:checked')).map((c) => c.value);
      const lines = activeArch.treePreview
        .map((line) => line.replace(/<slug>/g, liveSlug).replace(/src\/app\//g, routeFolder));
      if (selectedRoutes.length > 0) {
        lines.push(`[ROUTES] ${selectedRoutes.join(', ')} (using @enterprise/ds-ui)`);
      }
      preview.innerHTML = lines.map((line) => `<div>├── ${escapeHtml(line)}</div>`).join('');
    }
  }

  function setStarterRoutes(routes = ['/', '/dashboard']) {
    document.querySelectorAll('.proj-route-chk').forEach((chk) => {
      if (chk.value === '/') {
        chk.checked = true;
      } else {
        chk.checked = routes.includes(chk.value);
      }
    });
  }

  function getFiltered() {
    const q = state.filters.q.toLowerCase().trim();
    const list = state.projects.filter((p) => {
      const matchQ = !q || [p.id, p.name, p.slug, p.owner, p.description, p.architecture]
        .some((f) => String(f ?? '').toLowerCase().includes(q));
      const matchRouter = state.filters.router === 'all' || p.router === state.filters.router;
      let matchStatus;
      if (state.filters.status === 'all') {
        matchStatus = p.status !== 'Archived';
      } else if (state.filters.status === 'attention') {
        matchStatus = p.status !== 'Archived' && (p.status !== 'Active' || Number(p.complianceScore || 0) < 90);
      } else {
        matchStatus = p.status === state.filters.status;
      }
      return matchQ && matchRouter && matchStatus;
    });

    if (state.sortDir === 'asc') {
      return [...list].sort((a, b) => String(a.name || '').localeCompare(String(b.name || '')));
    }
    if (state.sortDir === 'desc') {
      return [...list].sort((a, b) => String(b.name || '').localeCompare(String(a.name || '')));
    }
    return list;
  }

  function renderInspector() {
    const panel = document.getElementById('opsInspectorPanel');
    const masterCol = document.getElementById('opsMasterCol');
    const content = document.getElementById('opsInspectorContent');
    if (!panel || !masterCol || !content) return;

    const proj = state.projects.find((p) => p.id === state.selectedProjectId);
    const shouldShow = state.inspectorOpen && !!proj;

    panel.classList.toggle('hidden', !shouldShow);
    masterCol.classList.toggle('xl:col-span-8', shouldShow);
    masterCol.classList.toggle('xl:col-span-12', !shouldShow);

    if (!shouldShow) {
      content.innerHTML = '';
      return;
    }

    const env = getEnvironmentMeta(proj.status);
    const score = Number(proj.complianceScore || 90);
    const runtimeHost = window.location.hostname || 'localhost';
    const siteUrl = `http://${runtimeHost}:3100/${encodeURIComponent(proj.slug)}`;
    const routes = Array.isArray(proj.routes) && proj.routes.length ? proj.routes : ['/'];
    const tabs = [
      { id: 'overview', label: 'Project Overview' },
      { id: 'environments', label: 'Environments' },
      { id: 'readiness', label: 'Readiness' },
      { id: 'packages', label: 'Packages' }
    ];

    let tabBodyHtml = '';
    if (state.inspectorTab === 'overview') {
      tabBodyHtml = `
        <div class="flex items-center gap-4 pt-1">
          ${renderDonutSvg(score, score >= 90 ? '#16a34a' : '#d97706')}
          <div class="flex-1 min-w-0 space-y-2 text-xs">
            <div class="flex items-center justify-between gap-2">
              <span class="inline-flex items-center gap-1.5 text-slate-500">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                Owner
              </span>
              <span class="inline-flex items-center gap-1.5 font-semibold text-slate-800 truncate">
                <span class="w-4 h-4 rounded-full text-[9px] font-bold flex items-center justify-center shrink-0" style="${getOwnerAvatarStyle(proj.owner)}">${escapeHtml(getInitials(proj.owner))}</span>
                ${escapeHtml(proj.owner)}
              </span>
            </div>
            <div class="flex items-center justify-between gap-2">
              <span class="inline-flex items-center gap-1.5 text-slate-500">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>
                Environment
              </span>
              <span class="ds-pill ${env.pillClass}">● ${env.label}</span>
            </div>
            <div class="flex items-center justify-between gap-2">
              <span class="inline-flex items-center gap-1.5 text-slate-500">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>
                Framework
              </span>
              ${getFrameworkBadgeHtml(proj)}
            </div>
            <div class="flex items-center justify-between gap-2">
              <span class="inline-flex items-center gap-1.5 text-slate-500">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                Readiness
              </span>
              <span class="ds-pill ${env.readinessClass}">● ${env.readiness}</span>
            </div>
          </div>
        </div>

        <div class="pt-3 border-t border-slate-100 space-y-2">
          <div class="flex items-center justify-between">
            <h4 class="text-xs font-bold text-[var(--ds-brand-navy)]">Deployment Activity</h4>
            <select id="inspectorActivityRange" class="text-[11px] font-medium text-slate-500 bg-transparent border-0 focus:outline-none cursor-pointer">
              <option value="14d" ${state.activityRange === '14d' ? 'selected' : ''}>Last 14 days</option>
              <option value="7d" ${state.activityRange === '7d' ? 'selected' : ''}>Last 7 days</option>
            </select>
          </div>
          ${renderDeploymentBarsSvg(proj, state.activityRange)}
        </div>
      `;
    } else if (state.inspectorTab === 'environments') {
      tabBodyHtml = `
        <div class="space-y-3 text-xs pt-1">
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
            <div class="flex items-center justify-between">
              <span class="font-bold text-slate-700">Active Runtime Target</span>
              <span class="ds-pill ${env.pillClass}">● ${env.label}</span>
            </div>
            <div class="font-mono text-[11px] text-slate-600 break-all">${escapeHtml(siteUrl)}</div>
            <div class="text-[11px] text-slate-500">Router: <strong class="text-slate-700">${escapeHtml(proj.router)}</strong> • Version: <strong class="font-mono text-slate-700">v${escapeHtml(proj.version)}</strong></div>
          </div>
          <div class="p-3 rounded-xl bg-white border border-slate-200 space-y-2">
            <div class="flex items-center justify-between">
              <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Theme Tokens</span>
              <a href="./tokens.html?project=${encodeURIComponent(proj.name)}&tenant=${encodeURIComponent(proj.id)}" class="text-[11px] font-semibold text-[var(--ds-accent-blue)] hover:underline">Customize →</a>
            </div>
            <div class="flex items-center gap-3">
              <span class="inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-700">
                <span class="w-3.5 h-3.5 rounded border border-slate-200" style="background:${escapeHtml(proj.theme?.brandPrimary || '#009b4d')};"></span>
                ${escapeHtml(proj.theme?.brandPrimary || '#009b4d')}
              </span>
              <span class="inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-700">
                <span class="w-3.5 h-3.5 rounded border border-slate-200" style="background:${escapeHtml(proj.theme?.brandNavy || '#0d2847')};"></span>
                ${escapeHtml(proj.theme?.brandNavy || '#0d2847')}
              </span>
            </div>
            <div class="flex items-center justify-between gap-2 pt-1 border-t border-slate-100">
              <span class="text-[11px] text-slate-500 truncate">${escapeHtml(getLayoutBadgeText(proj))}</span>
              <a href="./components.html?category=templates&project=${encodeURIComponent(proj.name)}&tenant=${encodeURIComponent(proj.id)}" class="text-[11px] font-semibold text-[var(--ds-accent-blue)] hover:underline shrink-0">Templates →</a>
            </div>
            <div class="flex items-center justify-between gap-2 pt-1">
              <span class="text-[11px] text-slate-500">Live App Config</span>
              <a href="${escapeHtml(siteUrl)}/settings" target="wb_site_${escapeHtml(proj.slug)}" class="text-[11px] font-semibold text-[var(--ds-accent-blue)] hover:underline shrink-0">Runtime /settings ↗</a>
            </div>
          </div>
        </div>
      `;
    } else if (state.inspectorTab === 'readiness') {
      tabBodyHtml = `
        <div class="space-y-3 text-xs pt-1">
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
            <div class="flex items-center justify-between">
              <span class="font-bold text-slate-700">DS Compliance Score</span>
              <span class="font-extrabold text-[var(--ds-brand-navy)]">${score}%</span>
            </div>
            <div class="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
              <div class="h-full bg-[var(--ds-brand-primary)]" style="width:${score}%;"></div>
            </div>
            <div class="text-[11px] text-slate-500">Architecture: <strong class="text-slate-700">${escapeHtml(getArchLabel(proj.architecture))}</strong></div>
          </div>
          <div class="space-y-1.5">
            <div class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Scaffolded Routes (${routes.length})</div>
            <div class="flex flex-wrap gap-1.5">
              ${routes.map((r) => `<span class="px-2 py-0.5 rounded bg-slate-100 border border-slate-200 font-mono text-[11px] text-slate-700">${escapeHtml(r)}</span>`).join('')}
            </div>
          </div>
        </div>
      `;
    } else {
      tabBodyHtml = `
        <div class="space-y-2.5 text-xs pt-1">
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between">
            <div>
              <div class="font-bold text-[var(--ds-brand-navy)]">@enterprise/ds-ui</div>
              <div class="text-[11px] text-slate-500">Shared Design System core</div>
            </div>
            <span class="ds-pill ds-pill-success">Linked</span>
          </div>
          <div class="p-3 rounded-xl bg-white border border-slate-200 space-y-1">
            <div class="flex items-center justify-between">
              <span class="text-slate-500">Tenant Files on Disk</span>
              <strong class="font-mono text-slate-800">${Number(proj.fileCount || 0)}</strong>
            </div>
            <div class="flex items-center justify-between">
              <span class="text-slate-500">Common Core Files</span>
              <strong class="font-mono text-slate-800">${state.sharedFileCount}</strong>
            </div>
          </div>
          <button type="button" id="inspSharedCoreBtn" class="ds-btn ds-btn-neutral-hover ds-btn-sm w-full justify-center">
            Inspect Common Core (/projects/shared)
          </button>
        </div>
      `;
    }

    content.innerHTML = `
      <div class="flex items-start justify-between gap-2">
        <div class="flex items-center gap-2.5 min-w-0">
          ${buildProjectAppIcon(proj, 32)}
          <div class="min-w-0">
            <h3 class="text-[13.5px] font-extrabold text-[var(--ds-brand-navy)] truncate">${escapeHtml(proj.name)}</h3>
            <div class="font-mono text-[10.5px] text-slate-400 truncate">/projects/tenants/${escapeHtml(proj.slug)}</div>
          </div>
        </div>
        <button type="button" id="inspectorCloseBtn" class="w-6 h-6 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-100 flex items-center justify-center shrink-0" aria-label="Close inspector">✕</button>
      </div>

      <div class="flex items-center gap-2.5 border-b border-slate-200 overflow-x-auto">
        ${tabs.map((t) => `
          <button type="button" class="ds-inspector-tab whitespace-nowrap ${state.inspectorTab === t.id ? 'active' : ''}" data-inspector-tab="${t.id}">
            ${escapeHtml(t.label)}
          </button>
        `).join('')}
      </div>

      ${tabBodyHtml}

      <div class="pt-2 border-t border-slate-100 space-y-1.5">
        <div class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Quick Actions</div>
        <div class="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-2 2xl:grid-cols-3 gap-1.5">
          <a href="${escapeHtml(siteUrl)}" target="wb_site_${escapeHtml(proj.slug)}" class="ds-btn ds-btn-primary ds-btn-sm justify-center px-2 py-1.5 text-[11.5px]">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
            Open app
          </a>
          <a href="./project-editor.html?id=${encodeURIComponent(proj.id)}&project=${encodeURIComponent(proj.name)}&tab=files" class="ds-btn ds-btn-neutral-hover ds-btn-sm justify-center px-2 py-1.5 text-[11.5px]">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
            View code
          </a>
          <a href="./tokens.html?project=${encodeURIComponent(proj.name)}&tenant=${encodeURIComponent(proj.id)}" class="ds-btn ds-btn-neutral-hover ds-btn-sm justify-center px-2 py-1.5 text-[11.5px]">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>
            Design Token
          </a>
          <a href="./components.html?category=templates&project=${encodeURIComponent(proj.name)}&tenant=${encodeURIComponent(proj.id)}" class="ds-btn ds-btn-neutral-hover ds-btn-sm justify-center px-2 py-1.5 text-[11.5px]">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/></svg>
            Layout
          </a>
          <button type="button" class="ds-btn ds-btn-neutral-hover ds-btn-sm justify-center px-2 py-1.5 text-[11.5px] insp-edit-btn" data-id="${escapeHtml(proj.id)}">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
            Edit
          </button>
          <button type="button" class="ds-btn ds-btn-danger-ghost ds-btn-sm justify-center px-2 py-1.5 text-[11.5px] border border-red-200 insp-archive-btn" data-id="${escapeHtml(proj.id)}">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/></svg>
            ${proj.status === 'Archived' ? 'Restore' : 'Archive'}
          </button>
        </div>
      </div>
    `;
  }

  function renderProjects() {
    const activePool = state.projects.filter((p) => p.status !== 'Archived');
    const total = activePool.length;
    const active = activePool.filter((p) => p.status === 'Active').length;
    const attention = activePool.filter((p) => p.status !== 'Active' || Number(p.complianceScore || 0) < 90).length;
    const totalFiles = activePool.reduce((sum, p) => sum + Number(p.fileCount || 0), 0);
    const sharedPackagesTotal = state.sharedFileCount + totalFiles;

    const totalBadge = document.getElementById('opsTotalBadge');
    if (totalBadge) totalBadge.textContent = `${total} ${total === 1 ? 'Project' : 'Projects'}`;

    const apiBadge = document.getElementById('opsApiBadge');
    if (apiBadge) {
      const online = api.isBackendOnline();
      apiBadge.className = `hidden lg:inline-flex ds-pill ${online ? 'ds-pill-success' : 'ds-pill-warning'}`;
      apiBadge.textContent = online ? '● Node API' : '● Demo Mode';
    }

    const kpiRow = document.getElementById('projectsKpiRow');
    if (kpiRow) {
      const cards = [
        {
          title: 'Total Projects',
          value: total,
          iconBg: 'bg-blue-50 text-blue-600',
          icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`
        },
        {
          title: 'Production',
          value: active,
          iconBg: 'bg-emerald-50 text-emerald-600',
          icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`
        },
        {
          title: 'Attention Needed',
          value: attention,
          iconBg: 'bg-amber-50 text-amber-600',
          icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`
        },
        {
          title: 'Shared Packages',
          value: sharedPackagesTotal,
          iconBg: 'bg-violet-50 text-violet-600',
          icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>`
        }
      ];
      kpiRow.innerHTML = cards.map((c) => `
        <div class="ds-card px-3 py-2 flex items-center justify-between gap-2.5">
          <div class="flex items-center gap-2.5 min-w-0">
            <div class="w-8 h-8 rounded-lg ${c.iconBg} flex items-center justify-center shrink-0">${c.icon}</div>
            <span class="text-xs font-semibold text-slate-600 truncate">${c.title}</span>
          </div>
          <div class="text-lg font-extrabold text-[var(--ds-brand-navy)] shrink-0">${c.value}</div>
        </div>
      `).join('');
    }

    renderPortfolioHealthStrip(activePool);

    const sortArrow = document.getElementById('sortArrow');
    if (sortArrow) {
      sortArrow.textContent = state.sortDir === 'asc' ? '↑' : (state.sortDir === 'desc' ? '↓' : '↓↑');
    }

    const filtered = getFiltered();
    if (state.inspectorOpen && filtered.length > 0 && !filtered.some((p) => p.id === state.selectedProjectId)) {
      state.selectedProjectId = filtered[0].id;
    }

    const tableWrap = document.getElementById('projectsTableWrap');
    const tbody = document.getElementById('projectsTableBody');
    const masonry = document.getElementById('projectsMasonryGrid');
    const rowsBtn = document.getElementById('viewModeRowsBtn');
    const cardsBtn = document.getElementById('viewModeCardsBtn');

    rowsBtn?.classList.toggle('active', state.viewMode === 'rows');
    cardsBtn?.classList.toggle('active', state.viewMode === 'cards');
    tableWrap?.classList.toggle('hidden', state.viewMode !== 'rows');
    masonry?.classList.toggle('hidden', state.viewMode !== 'cards');

    if (!tbody || !masonry) return;

    const runtimeHost = window.location.hostname || 'localhost';
    const buildActionsHtml = (p) => {
      const siteUrl = `http://${runtimeHost}:3100/${encodeURIComponent(p.slug)}`;
      return `
        <div class="inline-flex items-center gap-1.5">
          <a href="${escapeHtml(siteUrl)}" target="wb_site_${escapeHtml(p.slug)}" class="ds-icon-btn ds-icon-btn-primary" title="View Site (${escapeHtml(siteUrl)})" aria-label="View Site">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
          </a>
          <a href="./project-editor.html?id=${encodeURIComponent(p.id)}" class="ds-icon-btn" title="Open Studio" aria-label="Open Studio">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
          </a>
          <button type="button" class="ds-icon-btn proj-edit-btn" data-id="${escapeHtml(p.id)}" title="Edit Project" aria-label="Edit Project">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
          </button>
          <button type="button" class="ds-icon-btn ds-icon-btn-danger proj-del-btn" data-id="${escapeHtml(p.id)}" title="Delete Project" aria-label="Delete Project">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
          </button>
        </div>
      `;
    };

    if (filtered.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="7" class="py-12 text-center">
            <div class="text-slate-400 text-sm font-medium mb-2">No React + Next.js projects match your filters.</div>
            <button type="button" class="ds-btn ds-btn-neutral-hover ds-btn-sm" id="projEmptyResetBtn">Reset Filters</button>
          </td>
        </tr>
      `;
      masonry.innerHTML = `
        <div class="ds-card p-10 text-center w-full" style="column-span: all;">
          <div class="text-slate-400 text-sm font-medium mb-2">No React + Next.js projects match your filters.</div>
          <button type="button" class="ds-btn ds-btn-neutral-hover ds-btn-sm" id="projCardEmptyResetBtn">Reset Filters</button>
        </div>
      `;
      document.getElementById('projEmptyResetBtn')?.addEventListener('click', resetFilters);
      document.getElementById('projCardEmptyResetBtn')?.addEventListener('click', resetFilters);
      renderInspector();
      return;
    }

    if (!tbody.dataset.dndWired) {
      tbody.dataset.dndWired = '1';
      let dragId = null;
      let dropRow = null;
      let insertBefore = true;

      const clearRowHints = () => {
        tbody.querySelectorAll('tr').forEach((r) => { r.style.boxShadow = ''; });
        dropRow = null;
      };

      tbody.addEventListener('dragstart', (e) => {
        const tr = e.target.closest('tr[data-id]');
        if (!tr) return;
        dragId = tr.dataset.id;
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', dragId);
      });

      tbody.addEventListener('dragover', (e) => {
        if (!dragId) return;
        const tr = e.target.closest('tr[data-id]');
        if (!tr || tr.dataset.id === dragId) return;
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        const rect = tr.getBoundingClientRect();
        insertBefore = e.clientY < rect.top + rect.height / 2;
        clearRowHints();
        dropRow = tr;
        tr.style.boxShadow = insertBefore ? 'inset 0 3px 0 #009b4d' : 'inset 0 -3px 0 #009b4d';
      });

      tbody.addEventListener('dragleave', (e) => {
        if (!tbody.contains(e.relatedTarget)) clearRowHints();
      });

      tbody.addEventListener('dragend', () => {
        dragId = null;
        clearRowHints();
      });

      tbody.addEventListener('drop', async (e) => {
        if (!dragId) return;
        e.preventDefault();
        const tr = e.target.closest('tr[data-id]') || dropRow;
        const targetId = tr?.dataset?.id;
        const before = insertBefore;
        const sourceId = dragId;
        dragId = null;
        clearRowHints();
        if (!targetId || targetId === sourceId) return;

        const list = Array.isArray(state.projects) ? [...state.projects] : [];
        const fromIdx = list.findIndex((x) => x.id === sourceId);
        const toRawIdx = list.findIndex((x) => x.id === targetId);
        if (fromIdx < 0 || toRawIdx < 0) return;

        const [moved] = list.splice(fromIdx, 1);
        let toIdx = before ? toRawIdx : toRawIdx + 1;
        if (fromIdx < toIdx) toIdx -= 1;
        list.splice(Math.max(0, Math.min(toIdx, list.length)), 0, moved);
        state.projects = list;
        const orderedIds = list.map((x) => x.id);
        try { localStorage.setItem('ds_projects_order', JSON.stringify(orderedIds)); } catch {}
        renderProjects();

        try {
          const res = await fetch('/api/projects/reorder', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ orderedIds })
          });
          if (!res.ok) throw new Error('Reorder endpoint unavailable');
          toast('Project order saved.', 'success');
        } catch {
          toast('Project order saved locally.', 'success');
        }
      });
      tbody.addEventListener('click', async (e) => {
        const brandBtn = e.target.closest('.proj-branding-toggle');
        if (!brandBtn) return;
        e.stopPropagation();
        const id = brandBtn.dataset.id;
        const nextVal = brandBtn.dataset.branding === 'false';
        const proj = state.projects.find((x) => x.id === id);
        if (!proj) return;
        proj.brandingEnabled = nextVal;
        renderProjects();
        try {
          await api.updateProject(id, { brandingEnabled: nextVal });
          toast(`Branding turned ${nextVal ? 'On' : 'Off'} for ${proj.name}.`, 'success');
        } catch (err) {
          toast(err.message || 'Failed to update branding', 'danger');
        }
      });
    }

    tbody.innerHTML = filtered.map((p) => {
      const env = getEnvironmentMeta(p.status);
      const score = Number(p.complianceScore || 90);
      const isSelected = state.inspectorOpen && state.selectedProjectId === p.id;
      const barColor = score >= 90 ? '#16a34a' : '#d97706';
      return `
        <tr data-id="${escapeHtml(p.id)}" draggable="true" class="${isSelected ? 'ds-ops-row-active' : ''} cursor-grab active:cursor-grabbing">
          <td>
            <div class="flex items-center gap-2 min-w-0 max-w-[180px] 2xl:max-w-[235px]">
              <span class="text-slate-300 hover:text-slate-500 font-bold select-none shrink-0" title="Drag to reorder">⋮⋮</span>
              ${buildProjectAppIcon(p, 28)}
              <div class="min-w-0">
                <div class="text-[12.5px] font-bold text-[var(--ds-brand-navy)] truncate">${escapeHtml(p.name)}</div>
                <div class="font-mono text-[10.5px] text-slate-400 truncate">/tenants/${escapeHtml(p.slug)}</div>
              </div>
            </div>
          </td>
          <td>
            <div class="flex items-center gap-1.5 min-w-0 max-w-[105px]">
              <span class="w-6 h-6 rounded-full text-[10px] font-bold flex items-center justify-center shrink-0" style="${getOwnerAvatarStyle(p.owner)}">${escapeHtml(getInitials(p.owner))}</span>
              <span class="text-xs font-medium text-slate-700 truncate">${escapeHtml(p.owner)}</span>
            </div>
          </td>
          <td><span class="ds-pill ${env.pillClass} px-2 py-0.5 text-[11px]">● ${env.label}</span></td>
          <td>
            <div class="inline-flex items-center gap-1.5">
              ${getFrameworkBadgeHtml(p)}
              <span class="inline-flex items-center justify-center w-7 h-7 rounded-md bg-slate-100 text-slate-800" title="${escapeHtml(String(p.framework || '').toLowerCase().includes('next') || !p.framework ? `Next.js (${p.router === 'Pages Router' ? 'Pages' : 'App'})` : p.framework)}">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" class="shrink-0">
                  <circle cx="12" cy="12" r="10" fill="#0f172a"/>
                  <path d="M9 16V8l7.5 10M15 8v5" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </span>
              <span class="inline-flex items-center justify-center w-7 h-7 rounded-md ${p.database ? 'bg-indigo-50 text-indigo-700 border border-indigo-200/70' : 'bg-slate-100 text-slate-400 border border-slate-200/70'}" title="Database: ${escapeHtml(p.database || 'None')}">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="shrink-0">
                  <ellipse cx="12" cy="5" rx="9" ry="3"/>
                  <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
                  <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/>
                </svg>
              </span>
            </div>
          </td>
          <td>
            <button type="button" class="proj-branding-toggle inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border transition cursor-pointer ${p.brandingEnabled === false ? 'bg-slate-100 text-slate-500 border-slate-200' : 'bg-emerald-50 text-emerald-700 border-emerald-200'}" data-id="${escapeHtml(p.id)}" data-branding="${p.brandingEnabled === false ? 'false' : 'true'}" title="Toggle tenant branding On/Off">
              <span class="w-2 h-2 rounded-full ${p.brandingEnabled === false ? 'bg-slate-400' : 'bg-emerald-500'}"></span>
              <span>${p.brandingEnabled === false ? 'Off' : 'On'}</span>
            </button>
          </td>
          <td>
            <div class="flex items-center gap-1.5 w-20">
              <div class="flex-1 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                <div class="h-full rounded-full" style="width:${score}%;background:${barColor};"></div>
              </div>
              <span class="text-[11.5px] font-bold text-[var(--ds-brand-navy)] shrink-0">${score}%</span>
            </div>
          </td>
          <td class="text-[11.5px] text-slate-500 whitespace-nowrap">${escapeHtml(formatLastDeploy(p))}</td>
          <td class="text-right sticky right-0 z-10 bg-white shadow-[-6px_0_10px_-6px_rgba(15,23,42,0.12)]">
            <button type="button" class="inline-flex items-center justify-center w-7 h-6 rounded-md border border-slate-200 bg-white hover:bg-slate-50 text-slate-500 hover:text-slate-800 proj-menu-btn" data-id="${escapeHtml(p.id)}" aria-haspopup="menu" aria-expanded="false" title="More actions" aria-label="Project actions menu">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>
            </button>
          </td>
        </tr>
      `;
    }).join('');

    masonry.innerHTML = filtered.map((p) => {
      const themeColor = p.theme?.brandPrimary || '#009b4d';
      const routes = Array.isArray(p.routes) && p.routes.length ? p.routes : ['/'];
      const isSelected = state.inspectorOpen && state.selectedProjectId === p.id;
      return `
        <article data-id="${escapeHtml(p.id)}" class="ds-card ds-card-interactive ds-masonry-card overflow-hidden cursor-pointer ${isSelected ? 'ring-2 ring-violet-400' : ''}">
          <div class="h-1.5 w-full" style="background:${escapeHtml(themeColor)};"></div>
          <div class="p-5 space-y-3.5">
            <div class="flex items-start justify-between gap-3">
              <div class="min-w-0">
                <div class="flex items-center gap-2">
                  <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:${escapeHtml(themeColor)};"></span>
                  <h3 class="text-[15px] font-extrabold text-[var(--ds-brand-navy)] truncate">${escapeHtml(p.name)}</h3>
                </div>
                <div class="font-mono text-[11px] text-slate-500 mt-0.5 truncate">/projects/tenants/${escapeHtml(p.slug)}</div>
              </div>
              ${getStatusPill(p.status)}
            </div>

            ${p.description ? `<p class="text-xs text-slate-600 leading-relaxed">${escapeHtml(p.description)}</p>` : ''}

            <div class="flex flex-wrap items-center gap-1.5">
              <span class="ds-pill ds-pill-info">${escapeHtml(getArchLabel(p.architecture))}</span>
              <span class="ds-pill ds-pill-neutral">${escapeHtml(p.router)}</span>
              <span class="ds-pill ds-pill-neutral font-mono">v${escapeHtml(p.version)}</span>
            </div>

            <div class="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-2">
              <div class="flex items-center justify-between text-[11px]">
                <span class="font-bold uppercase tracking-wider text-slate-400">Routes (${routes.length}) • ${Number(p.fileCount || 0)} Files</span>
                <span class="font-semibold text-emerald-700">@enterprise/ds-ui</span>
              </div>
              <div class="flex flex-wrap gap-1.5">
                ${routes.map((r) => `<span class="px-2 py-0.5 rounded bg-white border border-slate-200 font-mono text-[11px] text-slate-700">${escapeHtml(r)}</span>`).join('')}
              </div>
              <div class="text-[10.5px] font-semibold text-slate-500 pt-1">${escapeHtml(getLayoutBadgeText(p))}</div>
            </div>

            <div class="space-y-1">
              <div class="flex items-center justify-between text-xs">
                <span class="text-slate-500">Owner: <strong class="text-slate-800">${escapeHtml(p.owner)}</strong></span>
                <span class="font-bold text-[var(--ds-brand-navy)]">${Number(p.complianceScore || 0)}% DS</span>
              </div>
              <div class="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                <div class="h-full" style="width:${Number(p.complianceScore || 0)}%;background:${escapeHtml(themeColor)};"></div>
              </div>
            </div>

            <div class="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
              <span class="text-[11px] font-mono text-slate-400">${escapeHtml(p.id)}</span>
              ${buildActionsHtml(p)}
            </div>
          </div>
        </article>
      `;
    }).join('');

    renderInspector();
  }

  function resetFilters() {
    state.filters = { q: '', router: 'all', status: 'all' };
    document.getElementById('projectSearchInput').value = '';
    document.getElementById('projectSearchClear').classList.add('hidden');
    document.getElementById('projectRouterFilter').value = 'all';
    document.getElementById('projectStatusFilter').value = 'all';
    renderProjects();
  }

  const MEMBER_STATUS_OPTIONS = ['Active', 'In Review', 'Inactive'];

  function buildMemberRow(m, idx) {
    const row = document.createElement('div');
    row.className = 'grid grid-cols-12 gap-2 items-center';
    row.dataset.idx = String(idx);

    const textField = (key, placeholder, span) => {
      const input = document.createElement('input');
      input.type = 'text';
      input.className = `ds-input text-sm col-span-${span}`;
      input.placeholder = placeholder;
      input.value = m[key] || '';
      input.dataset.key = key;
      return input;
    };
    row.appendChild(textField('member', 'Name', 3));
    row.appendChild(textField('role', 'Role', 3));
    row.appendChild(textField('module', 'Module', 2));

    const sel = document.createElement('select');
    sel.className = 'ds-select text-sm col-span-3';
    sel.dataset.key = 'status';
    MEMBER_STATUS_OPTIONS.forEach((s) => {
      const opt = document.createElement('option');
      opt.value = s;
      opt.textContent = s;
      opt.selected = s === m.status;
      sel.appendChild(opt);
    });
    row.appendChild(sel);

    const del = document.createElement('button');
    del.type = 'button';
    del.className = 'ds-btn ds-btn-neutral-hover ds-btn-sm col-span-1';
    del.textContent = '✕';
    del.title = 'Remove member';
    del.dataset.action = 'remove';
    row.appendChild(del);
    return row;
  }

  function renderMembers() {
    const list = document.getElementById('projectMembersList');
    if (!list) return;
    list.textContent = '';
    state.members.forEach((m, idx) => list.appendChild(buildMemberRow(m, idx)));
    document.getElementById('projectMembersEmpty')?.classList.toggle('hidden', state.members.length > 0);
  }

  function collectMembers() {
    return state.members
      .filter((m) => String(m.member || '').trim())
      .map((m, idx) => ({
        id: `USR-${101 + idx}`,
        member: String(m.member).trim(),
        role: String(m.role || '').trim(),
        module: String(m.module || '').trim(),
        status: MEMBER_STATUS_OPTIONS.includes(m.status) ? m.status : 'Active'
      }));
  }

  function openModal(projectId) {
    const backdrop = document.getElementById('projectModalBackdrop');
    const title = document.getElementById('projectModalTitle');
    const errBox = document.getElementById('projectFormError');
    errBox.classList.add('hidden');
    state.modalDirty = false;
    populateTemplateSelects();

    const proj = projectId ? state.projects.find((p) => p.id === projectId) : null;
    const submitBtn = document.getElementById('projectSubmitBtn');

    if (proj) {
      title.textContent = `Edit Project (${proj.id})`;
      submitBtn.textContent = 'Save & Sync Project';
      state.selectedArch = proj.architecture || 'hybrid';
      setStarterRoutes(proj.routes || ['/']);
      renderArchitectureCards();

      document.getElementById('projectIdInput').value = proj.id;
      document.getElementById('projectNameInput').value = proj.name;
      document.getElementById('projectSlugInput').value = proj.slug;
      document.getElementById('projectSlugInput').readOnly = true;
      document.getElementById('projectOwnerInput').value = proj.owner;
      document.getElementById('projectRouterInput').value = proj.router;
      document.getElementById('projectStatusInput').value = proj.status;
      document.getElementById('projectVersionInput').value = proj.version;
      document.getElementById('projectDescInput').value = proj.description || '';
      const pColor = proj.theme?.brandPrimary || '#009b4d';
      document.getElementById('projectPrimaryColorInput').value = pColor;
      document.getElementById('projectPrimaryColorText').value = pColor;
      document.getElementById('projectHeaderTemplateInput').value = proj.headerTemplate || 'random';
      document.getElementById('projectFooterTemplateInput').value = proj.footerTemplate || 'random';
    } else {
      title.textContent = 'Create React + Next.js Project';
      submitBtn.textContent = 'Create & Scaffold Project';
      state.selectedArch = 'hybrid';
      setStarterRoutes(['/', '/dashboard']);
      renderArchitectureCards();

      document.getElementById('projectIdInput').value = '';
      document.getElementById('projectNameInput').value = '';
      document.getElementById('projectSlugInput').value = '';
      document.getElementById('projectSlugInput').readOnly = false;
      document.getElementById('projectOwnerInput').value = 'Platform Team';
      document.getElementById('projectRouterInput').value = 'App Router';
      document.getElementById('projectStatusInput').value = 'Active';
      document.getElementById('projectVersionInput').value = '0.1.0';
      document.getElementById('projectDescInput').value = '';
      document.getElementById('projectThemePreset').value = '#009b4d|#007a3d|#0d2847';
      document.getElementById('projectPrimaryColorInput').value = '#009b4d';
      document.getElementById('projectPrimaryColorText').value = '#009b4d';
      document.getElementById('projectHeaderTemplateInput').value = 'frosted-enterprise';
      document.getElementById('projectFooterTemplateInput').value = 'enterprise-columns';
    }

    // Team members are set only when creating a project; edits leave members.json untouched.
    document.getElementById('projectMembersSection')?.classList.toggle('hidden', !!proj);
    if (!proj) {
      state.members = [];
      renderMembers();
    }

    renderModalTemplatePreview();
    backdrop.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    document.getElementById('projectNameInput').focus();
  }

  function closeModal(force = false) {
    if (!force && state.modalDirty) {
      if (!window.confirm('Discard unsaved project changes?')) return;
    }
    document.getElementById('projectModalBackdrop').classList.add('hidden');
    document.body.style.overflow = '';
    state.modalDirty = false;
  }

  async function archiveProject(id) {
    const proj = state.projects.find((p) => p.id === id);
    if (!proj) return;
    const isArchived = proj.status === 'Archived';
    if (isArchived) {
      try {
        const res = await api.updateProject(id, { status: 'Active' });
        const idx = state.projects.findIndex((p) => p.id === id);
        if (idx >= 0 && res.project) state.projects[idx] = res.project;
        renderProjects();
        toast(`Restored ${proj.name} to Production (Active).`, 'success');
      } catch (err) {
        toast(err.message || 'Restore failed', 'danger');
      }
      return;
    }

    if (!window.confirm(`Archive "${proj.name}"? This moves the project out of the active list (it remains recoverable under the Archived filter).`)) {
      return;
    }
    try {
      const res = await api.updateProject(id, { status: 'Archived' });
      const idx = state.projects.findIndex((p) => p.id === id);
      if (idx >= 0) {
        state.projects[idx] = res.project || { ...proj, status: 'Archived' };
      }
      if (state.selectedProjectId === id) {
        state.selectedProjectId = null;
      }
      renderProjects();
      toast(`Archived ${proj.name}. Switch environment filter to "Archived" to view or restore it.`, 'info');
    } catch (err) {
      toast(err.message || 'Archive failed', 'danger');
    }
  }

  async function openProjectLogsModal(id) {
    const proj = state.projects.find((p) => p.id === id);
    if (!proj) return;
    const backdrop = document.getElementById('projectLogsModalBackdrop');
    const title = document.getElementById('projectLogsModalTitle');
    const sub = document.getElementById('projectLogsModalSubtitle');
    const body = document.getElementById('projectLogsModalBody');
    const editorLink = document.getElementById('projectLogsOpenEditorLink');
    if (!backdrop || !body) return;

    const runtimeHost = window.location.hostname || 'localhost';
    const siteUrl = `http://${runtimeHost}:3100/${encodeURIComponent(proj.slug)}`;
    if (title) title.textContent = `${proj.name} — Build & Runtime Logs`;
    if (sub) sub.textContent = `/projects/tenants/${proj.slug} • ${siteUrl}`;
    if (editorLink) editorLink.href = `./project-editor.html?id=${encodeURIComponent(proj.id)}`;

    body.innerHTML = `<div class="text-xs text-slate-500 py-6 text-center">Loading project audit &amp; runtime logs...</div>`;
    backdrop.classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    let matchingLogs = [];
    try {
      const res = await api.getAuditLogs();
      const allLogs = res.logs || res.auditLogs || [];
      matchingLogs = allLogs.filter((entry) => {
        const hay = `${entry.target || ''} ${entry.detail || ''}`.toLowerCase();
        return hay.includes(proj.slug.toLowerCase()) || hay.includes(proj.id.toLowerCase()) || hay.includes(proj.name.toLowerCase());
      });
    } catch {
      matchingLogs = [];
    }

    const runtimeSummary = [
      `[runtime] tenant=${proj.slug} status=${proj.status} router="${proj.router}" arch="${proj.architecture}"`,
      `[runtime] endpoint=${siteUrl} files=${Number(proj.fileCount || 0)} routes=[${(proj.routes || ['/']).join(', ')}]`,
      `[build] shared_package=@enterprise/ds-ui compliance=${Number(proj.complianceScore || 90)}% updatedAt=${proj.updatedAt || 'n/a'}`
    ];

    const auditLines = matchingLogs.length
      ? matchingLogs.slice(0, 25).map((l) => `[${l.timestamp || ''}] ${l.action || 'EVENT'} (${l.target || proj.slug}) — ${l.detail || ''}`)
      : ['[audit] No recent mutation events recorded for this tenant yet. Edit, save files, or sync scaffold to stream logs here.'];

    body.innerHTML = `
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
        <div class="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
          <div class="text-[10.5px] font-bold uppercase text-slate-400">Runtime Endpoint</div>
          <div class="font-mono text-[11px] text-slate-800 truncate mt-0.5">${escapeHtml(siteUrl)}</div>
        </div>
        <div class="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
          <div class="text-[10.5px] font-bold uppercase text-slate-400">Workspace Folder</div>
          <div class="font-mono text-[11px] text-slate-800 truncate mt-0.5">/projects/tenants/${escapeHtml(proj.slug)}</div>
        </div>
        <div class="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
          <div class="text-[10.5px] font-bold uppercase text-slate-400">Scaffold Files</div>
          <div class="font-bold text-slate-800 mt-0.5">${Number(proj.fileCount || 0)} files • v${escapeHtml(proj.version)}</div>
        </div>
      </div>
      <div class="space-y-1">
        <div class="text-[11px] font-bold uppercase tracking-wider text-slate-500">Runtime &amp; Audit Stream</div>
        <pre class="ds-code-block text-[11.5px] max-h-72 overflow-y-auto whitespace-pre-wrap">${escapeHtml([...runtimeSummary, '', ...auditLines].join('\n'))}</pre>
      </div>
    `;
  }

  function closeProjectLogsModal() {
    document.getElementById('projectLogsModalBackdrop')?.classList.add('hidden');
    document.body.style.overflow = '';
  }

  let activeMenuTrigger = null;
  function closeRowContextMenu() {
    const menu = document.getElementById('rowContextMenu');
    if (menu) menu.classList.add('hidden');
    if (activeMenuTrigger) {
      activeMenuTrigger.setAttribute('aria-expanded', 'false');
      activeMenuTrigger = null;
    }
  }

  function openRowContextMenu(projectId, triggerBtn) {
    const menu = document.getElementById('rowContextMenu');
    const proj = state.projects.find((p) => p.id === projectId);
    if (!menu || !proj || !triggerBtn) return;

    if (activeMenuTrigger === triggerBtn && !menu.classList.contains('hidden')) {
      closeRowContextMenu();
      return;
    }

    closeRowContextMenu();
    activeMenuTrigger = triggerBtn;
    activeMenuTrigger.setAttribute('aria-expanded', 'true');

    const runtimeHost = window.location.hostname || 'localhost';
    const siteUrl = `http://${runtimeHost}:3100/${encodeURIComponent(proj.slug)}`;
    const isArchived = proj.status === 'Archived';

    menu.innerHTML = `
      <a href="${escapeHtml(siteUrl)}" target="wb_site_${escapeHtml(proj.slug)}" class="ds-context-menu-item" data-ctx-action="open" role="menuitem">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
        <span>Open app</span>
      </a>
      <div class="ds-context-divider"></div>
      <button type="button" class="ds-context-menu-item" data-ctx-action="edit" data-id="${escapeHtml(proj.id)}" role="menuitem">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
        <span>Edit project</span>
      </button>
      <a href="./tokens.html?project=${encodeURIComponent(proj.name)}&tenant=${encodeURIComponent(proj.id)}" class="ds-context-menu-item" data-ctx-action="tokens" role="menuitem">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>
        <span>Design Token</span>
      </a>
      <a href="./components.html?category=templates&project=${encodeURIComponent(proj.name)}&tenant=${encodeURIComponent(proj.id)}" class="ds-context-menu-item" data-ctx-action="templates" role="menuitem">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>
        <span>Header &amp; Footer</span>
      </a>
      <a href="./designer.html?tenant=${encodeURIComponent(proj.slug)}" class="ds-context-menu-item" data-ctx-action="menu-editor" role="menuitem">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
        <span>Menu Editor</span>
      </a>
      <a href="./project-editor.html?id=${encodeURIComponent(proj.id)}&project=${encodeURIComponent(proj.name)}&tab=routes" class="ds-context-menu-item" data-ctx-action="routes" role="menuitem">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/></svg>
        <span>Routes &amp; Pages</span>
      </a>
      <a href="./project-editor.html?id=${encodeURIComponent(proj.id)}&project=${encodeURIComponent(proj.name)}&tab=files" class="ds-context-menu-item" data-ctx-action="code" role="menuitem">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
        <span>View code</span>
      </a>
      <div class="ds-context-divider"></div>
      <button type="button" class="ds-context-menu-item ${isArchived ? 'text-emerald-700' : 'text-amber-700'}" data-ctx-action="archive" data-id="${escapeHtml(proj.id)}" role="menuitem">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/></svg>
        <span>${isArchived ? 'Restore to active' : 'Archive project'}</span>
      </button>
      <button type="button" class="ds-context-menu-item danger" data-ctx-action="delete" data-id="${escapeHtml(proj.id)}" role="menuitem">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
        <span>Delete permanently</span>
      </button>
      <div class="ds-context-divider"></div>
      <div class="ds-context-menu-item text-slate-500 justify-between cursor-default" data-trash-trigger="1" role="menuitem" aria-haspopup="menu">
        <span class="inline-flex items-center gap-2">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/></svg>
          <span>TRASH</span>
        </span>
        <span class="text-xs text-slate-400">▸</span>
      </div>
    `;

    let trashSub = document.getElementById('rowTrashSubmenu');
    if (!trashSub) {
      trashSub = document.createElement('div');
      trashSub.id = 'rowTrashSubmenu';
      trashSub.className = 'ds-context-menu hidden';
      trashSub.style.position = 'fixed';
      trashSub.style.zIndex = '10001';
      document.body.appendChild(trashSub);
      trashSub.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-ctx-action]');
        if (!btn) return;
        menu.dispatchEvent(new MouseEvent('click', { bubbles: true }));
        const action = btn.dataset.ctxAction;
        const id = btn.dataset.id;
        closeRowContextMenu();
        if (action === 'details') openInspector(id);
        else if (action === 'runtime') window.open(`${siteUrl}/settings`, `wb_site_${proj.slug}`);
        else if (action === 'scaffold') scaffoldProject(id);
        else if (action === 'copy-path') copyProjectPath(id);
        else if (action === 'logs') openProjectLogs(id);
      });
    }
    trashSub.classList.add('hidden');
    trashSub.innerHTML = `
      <button type="button" class="ds-context-menu-item text-slate-600" data-ctx-action="details" data-id="${escapeHtml(proj.id)}" role="menuitem">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
        <span>View details</span>
      </button>
      <button type="button" class="ds-context-menu-item text-slate-600" data-ctx-action="runtime" data-id="${escapeHtml(proj.id)}" role="menuitem">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
        <span>Runtime settings</span>
      </button>
      <button type="button" class="ds-context-menu-item text-slate-600" data-ctx-action="scaffold" data-id="${escapeHtml(proj.id)}" role="menuitem">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></svg>
        <span>Sync tenant files</span>
      </button>
      <button type="button" class="ds-context-menu-item text-slate-600" data-ctx-action="copy-path" data-id="${escapeHtml(proj.id)}" role="menuitem">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
        <span>Copy project path</span>
      </button>
      <button type="button" class="ds-context-menu-item text-slate-600" data-ctx-action="logs" data-id="${escapeHtml(proj.id)}" role="menuitem">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>
        <span>View logs</span>
      </button>
    `;

    const trashTrigger = menu.querySelector('[data-trash-trigger="1"]');
    let hideTrashTimer = null;
    const showTrash = () => {
      clearTimeout(hideTrashTimer);
      const tRect = trashTrigger.getBoundingClientRect();
      trashSub.classList.remove('hidden');
      const sRect = trashSub.getBoundingClientRect();
      const left = tRect.right + sRect.width + 8 <= window.innerWidth ? tRect.right + 4 : Math.max(8, tRect.left - sRect.width - 4);
      const top = Math.max(8, Math.min(tRect.top, window.innerHeight - sRect.height - 8));
      trashSub.style.left = `${Math.round(left)}px`;
      trashSub.style.top = `${Math.round(top)}px`;
    };
    const scheduleHideTrash = () => {
      hideTrashTimer = setTimeout(() => trashSub.classList.add('hidden'), 140);
    };
    trashTrigger?.addEventListener('mouseenter', showTrash);
    trashTrigger?.addEventListener('mouseleave', scheduleHideTrash);
    trashSub.onmouseenter = () => clearTimeout(hideTrashTimer);
    trashSub.onmouseleave = scheduleHideTrash;

    menu.classList.remove('hidden');
    menu.style.maxHeight = `${Math.max(200, window.innerHeight - 16)}px`;
    menu.style.overflowY = 'auto';
    const btnRect = triggerBtn.getBoundingClientRect();
    const menuRect = menu.getBoundingClientRect();
    const spaceBelow = window.innerHeight - btnRect.bottom;
    let top = spaceBelow < menuRect.height + 12 && btnRect.top > menuRect.height + 12
      ? btnRect.top - menuRect.height - 6
      : btnRect.bottom + 6;
    top = Math.max(8, Math.min(top, window.innerHeight - menuRect.height - 8));
    const left = Math.max(8, Math.min(window.innerWidth - menuRect.width - 8, btnRect.right - menuRect.width));
    menu.style.top = `${Math.round(top)}px`;
    menu.style.left = `${Math.round(left)}px`;
  }

  async function deleteProject(id) {
    const proj = state.projects.find((p) => p.id === id);
    if (!proj) return;
    const msg = [
      `PERMANENTLY delete "${proj.name}" (${proj.slug})?`,
      '',
      'This removes the project and ALL its dependencies:',
      `• Database record (${proj.id}) and project audit logs`,
      `• All ${Number(proj.fileCount || 0)} tenant source, config & route files in /projects/tenants/${proj.slug}`,
      `• Workspace link /projects/node_modules/@tenant/${proj.slug} (if present)`,
      '',
      'This action cannot be undone.'
    ].join('\n');
    if (!window.confirm(msg)) {
      return;
    }
    try {
      await api.deleteProject(id);
      state.projects = state.projects.filter((p) => p.id !== id);
      if (state.selectedProjectId === id) {
        state.selectedProjectId = null;
      }
      renderProjects();
      toast(`Permanently deleted ${proj.name} and all dependencies.`, 'warning');
    } catch (err) {
      toast(err.message || 'Delete failed', 'danger');
    }
  }

  function wireEvents() {
    document.getElementById('archCardsContainer')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-arch-id]');
      if (!btn) return;
      state.selectedArch = btn.dataset.archId;
      state.modalDirty = true;
      renderArchitectureCards();
    });

    document.querySelectorAll('.proj-route-chk').forEach((chk) => {
      chk.addEventListener('change', () => {
        state.modalDirty = true;
        renderArchitectureCards();
      });
    });

    const nameInput = document.getElementById('projectNameInput');
    const slugInput = document.getElementById('projectSlugInput');
    nameInput?.addEventListener('input', () => {
      if (!document.getElementById('projectIdInput').value && slugInput && !slugInput.readOnly) {
        slugInput.value = toSlug(nameInput.value);
      }
      renderArchitectureCards();
    });
    slugInput?.addEventListener('input', () => renderArchitectureCards());
    document.getElementById('projectRouterInput')?.addEventListener('change', () => renderArchitectureCards());

    const search = document.getElementById('projectSearchInput');
    const clear = document.getElementById('projectSearchClear');
    search?.addEventListener('input', (e) => {
      state.filters.q = e.target.value;
      clear?.classList.toggle('hidden', !e.target.value);
      renderProjects();
    });
    clear?.addEventListener('click', () => {
      search.value = '';
      clear.classList.add('hidden');
      state.filters.q = '';
      renderProjects();
    });

    document.getElementById('projectRouterFilter')?.addEventListener('change', (e) => { state.filters.router = e.target.value; renderProjects(); });
    document.getElementById('projectStatusFilter')?.addEventListener('change', (e) => { state.filters.status = e.target.value; renderProjects(); });
    document.getElementById('projectResetFiltersBtn')?.addEventListener('click', resetFilters);
    document.getElementById('newProjectBtn')?.addEventListener('click', () => openModal(null));

    const handleRowOrCardClick = (e) => {
      const editBtn = e.target.closest('.proj-edit-btn');
      if (editBtn) return openModal(editBtn.dataset.id);
      const delBtn = e.target.closest('.proj-del-btn');
      if (delBtn) return deleteProject(delBtn.dataset.id);
      const menuBtn = e.target.closest('.proj-menu-btn');
      if (menuBtn) {
        e.stopPropagation();
        openRowContextMenu(menuBtn.dataset.id, menuBtn);
        return;
      }
      if (e.target.closest('a, button')) return;
      const item = e.target.closest('tr[data-id], .ds-masonry-card[data-id]');
      if (item) {
        state.selectedProjectId = item.dataset.id;
        state.inspectorOpen = true;
        renderProjects();
      }
    };
    document.getElementById('projectsTableBody')?.addEventListener('click', handleRowOrCardClick);
    document.getElementById('projectsMasonryGrid')?.addEventListener('click', handleRowOrCardClick);

    document.querySelectorAll('[data-view-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.viewMode = btn.dataset.viewMode === 'cards' ? 'cards' : 'rows';
        localStorage.setItem(VIEW_MODE_KEY, state.viewMode);
        renderProjects();
      });
    });

    document.getElementById('projectThemePreset')?.addEventListener('change', (e) => {
      const [primary] = e.target.value.split('|');
      document.getElementById('projectPrimaryColorInput').value = primary;
      document.getElementById('projectPrimaryColorText').value = primary;
      state.modalDirty = true;
    });
    document.getElementById('projectPrimaryColorInput')?.addEventListener('input', (e) => {
      document.getElementById('projectPrimaryColorText').value = e.target.value;
      state.modalDirty = true;
    });
    document.getElementById('projectPrimaryColorText')?.addEventListener('change', (e) => {
      if (/^#[0-9a-fA-F]{6}$/.test(e.target.value)) {
        document.getElementById('projectPrimaryColorInput').value = e.target.value;
      }
      state.modalDirty = true;
    });

    document.getElementById('projectHeaderTemplateInput')?.addEventListener('change', () => {
      state.modalDirty = true;
      renderModalTemplatePreview();
    });
    document.getElementById('projectFooterTemplateInput')?.addEventListener('change', () => {
      state.modalDirty = true;
      renderModalTemplatePreview();
    });
    document.getElementById('modalRandomizeLayoutBtn')?.addEventListener('click', () => {
      if (!TPL) return;
      const hSel = document.getElementById('projectHeaderTemplateInput');
      const fSel = document.getElementById('projectFooterTemplateInput');
      if (hSel) hSel.value = TPL.pickRandomId('header', hSel.value);
      if (fSel) fSel.value = TPL.pickRandomId('footer', fSel.value);
      state.modalDirty = true;
      renderModalTemplatePreview();
    });

    document.getElementById('addMemberRowBtn')?.addEventListener('click', () => {
      state.members.push({ member: '', role: '', module: '', status: 'Active' });
      state.modalDirty = true;
      renderMembers();
      document.querySelector('#projectMembersList [data-idx]:last-child input')?.focus();
    });
    const memberList = document.getElementById('projectMembersList');
    memberList?.addEventListener('input', (e) => {
      const row = e.target.closest('[data-idx]');
      const key = e.target.dataset.key;
      if (!row || !key) return;
      state.members[Number(row.dataset.idx)][key] = e.target.value;
      state.modalDirty = true;
    });
    memberList?.addEventListener('change', (e) => {
      const row = e.target.closest('[data-idx]');
      const key = e.target.dataset.key;
      if (!row || !key) return;
      state.members[Number(row.dataset.idx)][key] = e.target.value;
      state.modalDirty = true;
    });
    memberList?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action="remove"]');
      const row = btn?.closest('[data-idx]');
      if (!row) return;
      state.members.splice(Number(row.dataset.idx), 1);
      state.modalDirty = true;
      renderMembers();
    });

    document.getElementById('projectForm')?.addEventListener('input', () => {
      state.modalDirty = true;
      renderModalTemplatePreview();
    });
    document.getElementById('projectForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const id = document.getElementById('projectIdInput').value.trim();
      const routes = Array.from(document.querySelectorAll('.proj-route-chk:checked')).map((c) => c.value);
      const presetParts = (document.getElementById('projectThemePreset')?.value || '#009b4d|#007a3d|#0d2847').split('|');
      const primaryColor = document.getElementById('projectPrimaryColorInput')?.value || presetParts[0];
      const customRoutesRaw = document.getElementById('projectRoutesInput')?.value.trim() || '';
      const parsedCustomRoutes = customRoutesRaw
        ? customRoutesRaw.split(',').map((r) => {
            const s = r.trim();
            if (!s) return null;
            return s.startsWith('/') ? s : `/${s}`;
          }).filter(Boolean)
        : [];
      const payload = {
        name: document.getElementById('projectNameInput').value.trim(),
        slug: document.getElementById('projectSlugInput').value.trim(),
        owner: document.getElementById('projectOwnerInput').value.trim(),
        architecture: state.selectedArch,
        router: document.getElementById('projectRouterInput').value,
        status: document.getElementById('projectStatusInput').value,
        version: document.getElementById('projectVersionInput').value.trim() || '0.1.0',
        description: document.getElementById('projectDescInput').value.trim(),
        logoUrl: document.getElementById('projectLogoUrlInput')?.value.trim() || '',
        faviconUrl: document.getElementById('projectFaviconUrlInput')?.value.trim() || '',
        punchline: document.getElementById('projectPunchlineInput')?.value.trim() || '',
        businessType: document.getElementById('projectBusinessTypeInput')?.value || 'SaaS / Software',
        domain: document.getElementById('projectDomainInput')?.value.trim() || '',
        contact: {
          email: document.getElementById('projectContactEmailInput')?.value.trim() || '',
          phone: document.getElementById('projectContactPhoneInput')?.value.trim() || '',
          address: document.getElementById('projectContactAddressInput')?.value.trim() || ''
        },
        routes: parsedCustomRoutes.length ? parsedCustomRoutes : (routes.length ? routes : ['/']),
        headerTemplate: document.getElementById('projectHeaderTemplateInput')?.value || 'random',
        footerTemplate: document.getElementById('projectFooterTemplateInput')?.value || 'random',
        components: ['@enterprise/ds-ui'],
        theme: {
          brandPrimary: primaryColor,
          brandPrimaryHover: primaryColor === presetParts[0] ? presetParts[1] : primaryColor,
          brandNavy: primaryColor === presetParts[0] ? presetParts[2] : '#0d2847',
          radiusMd: '8px'
        }
      };

      if (!id) payload.members = collectMembers();

      try {
        if (id) {
          const res = await api.updateProject(id, payload);
          const idx = state.projects.findIndex((p) => p.id === id);
          if (idx >= 0 && res.project) state.projects[idx] = res.project;
          toast(`Updated & synced ${payload.name}`, 'success');
        } else {
          const res = await api.createProject(payload);
          if (res.project) {
            state.projects.unshift(res.project);
            state.selectedProjectId = res.project.id;
            state.inspectorOpen = true;
          }
          toast(`Created & scaffolded ${payload.name} (${getArchLabel(state.selectedArch)})!`, 'success');
        }
        closeModal(true);
        renderProjects();
      } catch (err) {
        const errBox = document.getElementById('projectFormError');
        errBox.textContent = err.message || 'Failed to save project.';
        errBox.classList.remove('hidden');
      }
    });

    document.getElementById('closeProjectModalBtn')?.addEventListener('click', () => closeModal(false));
    document.getElementById('cancelProjectModalBtn')?.addEventListener('click', () => closeModal(false));
    document.getElementById('projectModalBackdrop')?.addEventListener('click', () => closeModal(false));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeRowContextMenu();
        if (!document.getElementById('projectLogsModalBackdrop')?.classList.contains('hidden')) {
          closeProjectLogsModal();
        }
        if (!document.getElementById('projectModalBackdrop').classList.contains('hidden')) closeModal(false);
        if (!document.getElementById('sharedCoreModalBackdrop')?.classList.contains('hidden')) {
          document.getElementById('sharedCoreModalBackdrop').classList.add('hidden');
          document.body.style.overflow = '';
        }
      }
    });

    // Shared Common Core Explorer
    let activeSharedPath = null;
    async function loadSharedCoreModal() {
      const backdrop = document.getElementById('sharedCoreModalBackdrop');
      backdrop?.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
      const data = await api.getSharedWorkspace();
      const list = document.getElementById('sharedFilesList');
      if (list) {
        list.innerHTML = (data.files || []).map((f) => `
          <button type="button" class="w-full text-left px-2.5 py-1.5 rounded-lg text-[11px] font-mono text-slate-700 hover:bg-white flex items-center justify-between gap-2 shared-file-btn" data-path="${escapeHtml(f.path)}">
            <span class="truncate">${escapeHtml(f.path)}</span>
            <span class="text-[10px] text-slate-400 shrink-0">${f.size}B</span>
          </button>
        `).join('');
      }
    }

    document.getElementById('openSharedCoreBtn')?.addEventListener('click', loadSharedCoreModal);
    document.getElementById('closeSharedCoreBtn')?.addEventListener('click', () => {
      document.getElementById('sharedCoreModalBackdrop')?.classList.add('hidden');
      document.body.style.overflow = '';
    });
    document.getElementById('sharedCoreModalBackdrop')?.addEventListener('click', () => {
      document.getElementById('sharedCoreModalBackdrop')?.classList.add('hidden');
      document.body.style.overflow = '';
    });
    document.getElementById('sharedFilesList')?.addEventListener('click', async (e) => {
      const btn = e.target.closest('.shared-file-btn');
      if (!btn) return;
      const fileData = await api.readSharedFile(btn.dataset.path);
      activeSharedPath = fileData.path;
      document.getElementById('sharedActiveFilePath').textContent = `/projects/shared/${fileData.path}`;
      document.getElementById('sharedFileEditor').value = fileData.content;
      document.getElementById('saveSharedFileBtn').disabled = false;
    });
    document.getElementById('saveSharedFileBtn')?.addEventListener('click', async () => {
      if (!activeSharedPath) return;
      const content = document.getElementById('sharedFileEditor').value;
      await api.saveSharedFile(activeSharedPath, content);
      toast(`Saved shared file ${activeSharedPath} (affects all tenants)`, 'success');
    });
  }

  function wireOperationsEvents() {
    document.getElementById('workspaceMenuBtn')?.addEventListener('click', (e) => {
      if (typeof window.DSLayout?.toggleDropdown === 'function') {
        window.DSLayout.toggleDropdown('dd-workspace', e);
      } else {
        e.stopPropagation();
        document.getElementById('dd-workspace')?.classList.toggle('hidden');
      }
    });

    const triggerSharedModal = () => {
      document.getElementById('dd-workspace')?.classList.add('hidden');
      document.getElementById('openSharedCoreBtn')?.click();
    };
    document.getElementById('railSharedCoreBtn')?.addEventListener('click', triggerSharedModal);
    document.getElementById('bannerSharedCoreBtn')?.addEventListener('click', triggerSharedModal);

    document.getElementById('opsBellBtn')?.addEventListener('click', () => {
      const prodCount = state.projects.filter((p) => p.status === 'Active').length;
      toast(`${state.projects.length} tenant projects synced (${prodCount} Production, ${state.sharedFileCount} shared files).`, 'info');
    });

    document.getElementById('sortProjectColBtn')?.addEventListener('click', () => {
      state.sortDir = state.sortDir === 'none' ? 'asc' : (state.sortDir === 'asc' ? 'desc' : 'none');
      renderProjects();
    });

    document.getElementById('portfolioHealthPills')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-health-filter]');
      if (!btn) return;
      const next = btn.dataset.healthFilter;
      state.filters.status = state.filters.status === next ? 'all' : next;
      const statusSel = document.getElementById('projectStatusFilter');
      if (statusSel) {
        statusSel.value = ['all', 'Active', 'In Review', 'Draft', 'Archived'].includes(state.filters.status)
          ? state.filters.status
          : 'all';
      }
      renderProjects();
    });

    const inspector = document.getElementById('opsInspectorContent');
    inspector?.addEventListener('click', (e) => {
      if (e.target.closest('#inspectorCloseBtn')) {
        state.inspectorOpen = false;
        renderProjects();
        return;
      }
      const tabBtn = e.target.closest('[data-inspector-tab]');
      if (tabBtn) {
        state.inspectorTab = tabBtn.dataset.inspectorTab;
        renderInspector();
        return;
      }
      const editBtn = e.target.closest('.insp-edit-btn');
      if (editBtn) return openModal(editBtn.dataset.id);
      const archBtn = e.target.closest('.insp-archive-btn');
      if (archBtn) return archiveProject(archBtn.dataset.id);
      if (e.target.closest('#inspSharedCoreBtn')) triggerSharedModal();
    });

    const rowMenu = document.getElementById('rowContextMenu');
    rowMenu?.addEventListener('click', (e) => {
      const actionEl = e.target.closest('[data-ctx-action]');
      if (!actionEl) return;
      const action = actionEl.dataset.ctxAction;
      const id = actionEl.dataset.id;
      const proj = state.projects.find((p) => p.id === id);
      closeRowContextMenu();

      if (action === 'details' && id) {
        state.selectedProjectId = id;
        state.inspectorOpen = true;
        renderProjects();
      } else if (action === 'edit' && id) {
        openModal(id);
      } else if (action === 'scaffold' && id && proj) {
        api.scaffoldProject(id, false)
          .then((res) => {
            const count = Array.isArray(res?.files) ? res.files.length : Number(proj.fileCount || 0);
            const idx = state.projects.findIndex((p) => p.id === id);
            if (idx >= 0) {
              state.projects[idx] = { ...state.projects[idx], ...(res?.project || {}), fileCount: count };
            }
            renderProjects();
            toast(`Synced ${count} tenant files for "${proj.name}"!`, 'success');
          })
          .catch((err) => toast(err.message || 'Failed to sync tenant files.', 'danger'));
      } else if (action === 'copy-path' && proj) {
        const tenantPath = `/projects/tenants/${proj.slug}`;
        if (typeof window.DSLayout?.copyText === 'function') {
          window.DSLayout.copyText(tenantPath, `Copied ${tenantPath}`);
        } else {
          navigator.clipboard?.writeText(tenantPath);
          toast(`Copied ${tenantPath}`, 'success');
        }
      } else if (action === 'logs' && id) {
        openProjectLogsModal(id);
      } else if (action === 'archive' && id) {
        archiveProject(id);
      } else if (action === 'delete' && id) {
        deleteProject(id);
      }
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('#rowContextMenu') && !e.target.closest('.proj-menu-btn')) {
        closeRowContextMenu();
      }
    });
    window.addEventListener('resize', closeRowContextMenu);
    document.getElementById('projectsTableWrap')?.addEventListener('scroll', closeRowContextMenu);

    document.getElementById('closeProjectLogsBtn')?.addEventListener('click', closeProjectLogsModal);
    document.getElementById('closeProjectLogsFooterBtn')?.addEventListener('click', closeProjectLogsModal);
    document.getElementById('projectLogsModalBackdrop')?.addEventListener('click', closeProjectLogsModal);

    inspector?.addEventListener('change', (e) => {
      if (e.target.id === 'inspectorActivityRange') {
        state.activityRange = e.target.value;
        renderInspector();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', async () => {
    await initSharedLayout();
    try {
      const [res, shared] = await Promise.all([
        api.getProjects(),
        api.getSharedWorkspace().catch(() => null)
      ]);
      state.projects = res.projects || [];
      try {
        const savedOrder = JSON.parse(localStorage.getItem('ds_projects_order') || '[]');
        if (Array.isArray(savedOrder) && savedOrder.length > 0) {
          const byId = new Map(state.projects.map((p) => [p.id, p]));
          const ordered = [];
          savedOrder.forEach((id) => { if (byId.has(id)) { ordered.push(byId.get(id)); byId.delete(id); } });
          byId.forEach((p) => ordered.push(p));
          state.projects = ordered;
        }
      } catch {}
      state.selectedProjectId = state.projects[0]?.id || null;
      const sharedFiles = shared?.files || [];
      state.sharedFileCount = sharedFiles.length;
      const badge = document.getElementById('sharedFileCountBadge');
      if (badge && shared) {
        badge.textContent = `${sharedFiles.length} files`;
      }
    } catch {
      toast('Start Node.js backend (node server.js) to manage Next.js projects.', 'warning');
    }
    renderProjects();
    wireEvents();
    wireOperationsEvents();

    const params = new URLSearchParams(window.location.search);
    if (params.get('new') === '1') openModal(null);
  });
})();
