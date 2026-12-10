/**
 * Enterprise Design System - Shared Layout, Navbar, Theme Loader & Utilities
 * Mounted automatically on every HTML page via <div id="dsHeaderMount"></div>
 */

(function (global) {
  const api = global.DesignSystemAPI;

  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function toast(message, type = 'success') {
    let stack = document.getElementById('toastStack');
    if (!stack) {
      stack = document.createElement('div');
      stack.id = 'toastStack';
      stack.className = 'ds-toast-stack';
      stack.setAttribute('aria-live', 'polite');
      document.body.appendChild(stack);
    }
    const el = document.createElement('div');
    el.className = `ds-toast ds-toast-${type}`;
    el.innerHTML = `<span>${escapeHtml(message)}</span><button type="button" class="text-slate-300 hover:text-white text-xs">✕</button>`;
    el.querySelector('button').onclick = () => el.remove();
    stack.appendChild(el);
    setTimeout(() => el.remove(), 3400);
  }

  function copyText(value, successMsg = 'Copied to clipboard') {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).then(() => toast(successMsg)).catch(() => toast(successMsg));
    } else {
      toast(successMsg);
    }
  }

  function resolveShadowToken(shadowStyle) {
    if (shadowStyle === 'flat') return 'none';
    if (shadowStyle === 'elevated') return '0 8px 24px -4px rgba(15, 23, 42, 0.12), 0 3px 8px -2px rgba(15, 23, 42, 0.06)';
    return '0 1px 3px rgba(15, 23, 42, 0.06), 0 1px 2px rgba(15, 23, 42, 0.04)';
  }

  function resolveDensityTokens(density) {
    if (density === 'compact') return { s2: '6px', s3: '9px', s4: '12px' };
    if (density === 'comfortable') return { s2: '10px', s3: '15px', s4: '20px' };
    return { s2: '8px', s3: '12px', s4: '16px' };
  }

  function applyTokensToDom(tokens) {
    if (!tokens) return;
    const root = document.documentElement;
    root.style.setProperty('--ds-brand-primary', tokens.brandPrimary || '#009b4d');
    root.style.setProperty('--ds-brand-primary-hover', tokens.brandPrimaryHover || '#007a3d');
    if (tokens.brandPrimaryLight) root.style.setProperty('--ds-brand-primary-light', tokens.brandPrimaryLight);
    if (tokens.brandPrimaryBorder) root.style.setProperty('--ds-brand-primary-border', tokens.brandPrimaryBorder);
    root.style.setProperty('--ds-brand-navy', tokens.brandNavy || '#0d2847');
    root.style.setProperty('--ds-brand-navy-subtle', tokens.brandNavySubtle || '#eaf0f6');
    root.style.setProperty('--ds-accent-blue', tokens.accentBlue || '#2563eb');
    root.style.setProperty('--ds-border-focus', tokens.borderFocus || tokens.brandPrimary || '#009b4d');
    root.style.setProperty('--ds-state-success', tokens.stateSuccess || '#16a34a');
    root.style.setProperty('--ds-state-warning', tokens.stateWarning || '#d97706');
    root.style.setProperty('--ds-state-danger', tokens.stateDanger || '#dc2626');
    root.style.setProperty('--ds-state-info', tokens.stateInfo || '#0284c7');
    root.style.setProperty('--ds-radius-md', tokens.radiusMd || '8px');
    root.style.setProperty('--ds-radius-lg', tokens.radiusLg || '12px');
    if (tokens.fontBase) {
      root.style.setProperty('--ds-font-size-base', tokens.fontBase);
      const basePx = parseFloat(tokens.fontBase) || 14;
      root.style.setProperty('--ds-font-size-2xl', `${Math.round(basePx * 2)}px`);
      root.style.setProperty('--ds-font-size-xl', `${Math.round(basePx * 1.57)}px`);
      root.style.setProperty('--ds-font-size-lg', `${Math.round(basePx * 1.285)}px`);
      root.style.setProperty('--ds-font-size-md', `${Math.round(basePx * 1.14)}px`);
      root.style.setProperty('--ds-font-size-sm', `${Number((basePx * 0.89).toFixed(1))}px`);
      root.style.setProperty('--ds-font-size-xs', `${Math.round(basePx * 0.785)}px`);
    }
    if (tokens.fontFamily) root.style.setProperty('--ds-font-family', tokens.fontFamily);
    const headingFont = tokens.fontHeading && tokens.fontHeading !== 'inherit' ? tokens.fontHeading : (tokens.fontFamily || '');
    if (headingFont) root.style.setProperty('--ds-font-heading', headingFont);
    if (tokens.fontMono) root.style.setProperty('--ds-font-mono', tokens.fontMono);
    if (tokens.lineHeightBase) root.style.setProperty('--ds-line-height-base', tokens.lineHeightBase);
    if (tokens.letterSpacingHeading) root.style.setProperty('--ds-letter-spacing-heading', tokens.letterSpacingHeading);
    root.style.setProperty('--ds-shadow-card', resolveShadowToken(tokens.shadowStyle));
    const dens = resolveDensityTokens(tokens.density);
    root.style.setProperty('--ds-space-2', dens.s2);
    root.style.setProperty('--ds-space-3', dens.s3);
    root.style.setProperty('--ds-space-4', dens.s4);
  }

  function closeAllDropdowns() {
    document.querySelectorAll('.ds-dropdown-panel').forEach((p) => p.classList.add('hidden'));
  }

  function toggleDropdown(id, event) {
    if (event) event.stopPropagation();
    const target = document.getElementById(id);
    if (!target) return;
    const isHidden = target.classList.contains('hidden');
    closeAllDropdowns();
    if (isHidden) target.classList.remove('hidden');
  }

  function getActivePage() {
    return document.body.dataset.page || 'overview';
  }

  function renderHeader() {
    const mount = document.getElementById('dsHeaderMount');
    if (!mount) return;
    const active = getActivePage();
    const mainEl = document.querySelector('main');

    mount.innerHTML = `
      <div class="min-h-screen flex w-full">
        <!-- Left Slim Icon Rail (Unified Workspace Shell) -->
        <aside class="hidden md:flex w-14 bg-white border-r border-slate-200 flex-col items-center py-3.5 justify-between shrink-0 sticky top-0 h-screen z-40">
          <nav class="flex flex-col items-center gap-2.5" aria-label="Workspace Rail">
            <a href="./index.html" title="Enterprise Design System Home" class="w-9 h-9 rounded-xl bg-[#0d2847] text-white flex items-center justify-center font-black text-xs shadow-sm mb-2">
              DS
            </a>
            <a href="./index.html" class="ds-rail-btn ${active === 'overview' ? 'active' : ''}" title="Overview">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
            </a>
            <a href="./projects.html" class="ds-rail-btn ${active === 'projects' ? 'active' : ''}" title="Project Operations">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>
            </a>
            <a href="./components.html" class="ds-rail-btn ${active === 'components' ? 'active' : ''}" title="Component Library">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
            </a>
            <a href="./tokens.html" class="ds-rail-btn ${active === 'tokens' ? 'active' : ''}" title="Design Tokens">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>
            </a>
            <a href="./adoption.html" class="ds-rail-btn ${active === 'adoption' ? 'active' : ''}" title="Adoption &amp; Enterprise Grid">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="2.2"/><ellipse cx="12" cy="12" rx="10" ry="4.2"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)"/></svg>
            </a>
            <a href="./governance.html" class="ds-rail-btn ${active === 'governance' ? 'active' : ''}" title="Governance &amp; Quality Gate">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            </a>
            <a href="./tokens.html" class="ds-rail-btn" title="Theme &amp; Workspace Settings">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
            </a>
          </nav>

          <a href="./resources.html" class="ds-rail-btn ${active === 'resources' ? 'active' : 'text-slate-400'}" title="Resources &amp; Audit Info">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
          </a>
        </aside>

        <!-- Main Right Column (Top Header + Page Content) -->
        <div id="dsShellRightCol" class="flex-1 min-w-0 flex flex-col">
          <header class="sticky top-0 z-30 bg-white border-b border-slate-200 h-12 px-4 sm:px-5 flex items-center justify-between gap-3">
            <!-- Brand + Workspace Selector -->
            <div class="flex items-center gap-2.5 shrink-0">
              <button id="mobileMenuBtn" type="button" class="md:hidden ds-btn ds-btn-ghost ds-btn-sm px-1.5" aria-label="Toggle navigation">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
              </button>
              <a href="./index.html" class="flex items-center gap-2">
                <span class="md:hidden w-7 h-7 rounded-lg bg-[#0d2847] text-white flex items-center justify-center font-extrabold text-[11px] tracking-tight shadow-sm">DS</span>
                <span class="font-bold text-sm text-[var(--ds-brand-navy)] tracking-tight hidden sm:inline">Enterprise Design System</span>
              </a>
              <span class="h-4 w-px bg-slate-200 hidden lg:inline-block"></span>
              <span class="text-[11.5px] text-slate-400 font-medium hidden lg:inline">Workspace</span>
              <div class="relative ds-dropdown-wrap hidden lg:block">
                <button type="button" class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition" onclick="window.DSLayout.toggleDropdown('dd-workspace', event)">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>
                  <span>Platform Engineering / Multi-Tenant</span>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
                </button>
                <div id="dd-workspace" class="ds-dropdown-panel hidden" style="min-width:250px;">
                  <div class="px-2.5 py-1.5 text-[10.5px] font-bold uppercase text-slate-400">Workspace Navigation</div>
                  <a href="./index.html" class="ds-dropdown-item"><span>Overview</span><span>🏠</span></a>
                  <a href="./projects.html" class="ds-dropdown-item"><span>Project Operations</span><span>📦</span></a>
                  <a href="./components.html" class="ds-dropdown-item"><span>Components &amp; Templates</span><span>🧩</span></a>
                  <a href="./designer.html" class="ds-dropdown-item"><span>Visual Page Designer</span><span>✨</span></a>
                  <a href="./tokens.html" class="ds-dropdown-item"><span>Design Tokens &amp; Theme</span><span>🎨</span></a>
                  <a href="./adoption.html" class="ds-dropdown-item"><span>Adoption &amp; Enterprise Grid</span><span>📊</span></a>
                  <a href="./governance.html" class="ds-dropdown-item"><span>Quality Gate &amp; API</span><span>🛡️</span></a>
                  <a href="./resources.html" class="ds-dropdown-item"><span>Resources &amp; Docs</span><span>📘</span></a>
                </div>
              </div>
            </div>

            <!-- Right Status Pill + Audit + Avatar -->
            <div class="flex items-center gap-2.5 shrink-0">
              <div class="relative ds-dropdown-wrap hidden sm:block">
                <button type="button" class="ds-pill ds-pill-success cursor-pointer" onclick="window.DSLayout.toggleDropdown('dd-env', event)">
                  <span id="envDot" class="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
                  <span id="envModeLabel">Node API</span>
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
                </button>
                <div id="dd-env" class="ds-dropdown-panel hidden" style="left:auto;right:0;">
                  <div class="px-2.5 py-1.5 text-[11px] font-bold uppercase text-slate-400">Runtime Status</div>
                  <div id="envApiStatusLine" class="px-2.5 py-1 text-xs text-slate-600">Checking Node.js API...</div>
                  <div class="my-1 border-t border-slate-100"></div>
                  <a href="./tokens.html" class="ds-dropdown-item"><span>Customize Theme Tokens</span><span>🎨</span></a>
                  <button type="button" id="exportBundleBtn" class="ds-dropdown-item"><span>Export JSON Bundle</span><span>⬇</span></button>
                </div>
              </div>

              <a href="./governance.html#api-explorer" class="w-8 h-8 rounded-full border border-slate-200 bg-white hover:bg-slate-50 flex items-center justify-center text-slate-600 relative" title="Quality Gate &amp; Audit Logs">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
                <span class="w-2 h-2 rounded-full bg-emerald-500 absolute top-1 right-1.5"></span>
              </a>

              <div class="w-8 h-8 rounded-full bg-[#0d2847] text-white flex items-center justify-center font-bold text-xs border border-slate-200 shadow-xs" title="Mukesh — Platform Lead">
                MT
              </div>
            </div>
          </header>
        </div>
      </div>

      <div id="mobileNavBackdrop" class="ds-drawer-backdrop hidden" style="justify-content:flex-start;">
        <div class="ds-drawer max-w-xs p-4 space-y-2" onclick="event.stopPropagation()">
          <div class="flex items-center justify-between pb-3 border-b border-slate-200">
            <span class="font-bold text-[var(--ds-brand-navy)]">Navigation</span>
            <button id="closeMobileNavBtn" type="button" class="ds-btn ds-btn-ghost ds-btn-sm">✕</button>
          </div>
          <nav class="space-y-1">
            <a href="./index.html" class="ds-topnav-btn w-full justify-start ${active === 'overview' ? 'active' : ''}">Overview</a>
            <a href="./projects.html" class="ds-topnav-btn w-full justify-start ${active === 'projects' ? 'active' : ''}">Project Operations</a>
            <a href="./components.html" class="ds-topnav-btn w-full justify-start ${active === 'components' ? 'active' : ''}">Components &amp; Templates</a>
            <a href="./tokens.html" class="ds-topnav-btn w-full justify-start ${active === 'tokens' ? 'active' : ''}">Design Tokens</a>
            <a href="./adoption.html" class="ds-topnav-btn w-full justify-start ${active === 'adoption' ? 'active' : ''}">Adoption &amp; Data Grid</a>
            <a href="./governance.html" class="ds-topnav-btn w-full justify-start ${active === 'governance' ? 'active' : ''}">Governance &amp; Quality Gate</a>
            <a href="./resources.html" class="ds-topnav-btn w-full justify-start ${active === 'resources' ? 'active' : ''}">Resources</a>
          </nav>
        </div>
      </div>
    `;

    const rightCol = document.getElementById('dsShellRightCol');
    if (rightCol && mainEl && mainEl.parentElement !== rightCol) {
      rightCol.appendChild(mainEl);
    }

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.ds-dropdown-wrap')) closeAllDropdowns();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAllDropdowns();
    });

    document.getElementById('mobileMenuBtn')?.addEventListener('click', () => {
      document.getElementById('mobileNavBackdrop')?.classList.remove('hidden');
    });
    document.getElementById('closeMobileNavBtn')?.addEventListener('click', () => {
      document.getElementById('mobileNavBackdrop')?.classList.add('hidden');
    });
    document.getElementById('mobileNavBackdrop')?.addEventListener('click', () => {
      document.getElementById('mobileNavBackdrop')?.classList.add('hidden');
    });

    document.getElementById('exportBundleBtn')?.addEventListener('click', async () => {
      const bundle = await api.getExportBundle();
      const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'enterprise-design-system-bundle.json';
      a.click();
      URL.revokeObjectURL(url);
      toast('Exported Design System JSON bundle!');
    });
  }

  async function initSharedLayout() {
    renderHeader();
    const [health, tokensRes] = await Promise.all([api.checkHealth(), api.getTokens()]);

    const envLabel = document.getElementById('envModeLabel');
    const envApiLine = document.getElementById('envApiStatusLine');
    const envDot = document.getElementById('envDot');
    if (health.status === 'online') {
      if (envLabel) envLabel.textContent = 'Node API';
      if (envDot) envDot.className = 'w-2 h-2 rounded-full bg-emerald-500 inline-block';
      if (envApiLine) envApiLine.textContent = `Node API Online (${health.runtime})`;
    } else {
      if (envLabel) envLabel.textContent = 'Static Mode';
      if (envDot) envDot.className = 'w-2 h-2 rounded-full bg-amber-500 inline-block';
      if (envApiLine) envApiLine.textContent = 'Offline fallback (start node server.js)';
    }
    applyTokensToDom(tokensRes.tokens);
    return { health, tokens: tokensRes.tokens };
  }

  // Stealth Private Workbench Hotkey (Alt+T) — zero visible UI unless invoked locally
  (function initPrivateWorkbenchHotkey() {
    const WB_URL = 'http://127.0.0.1:3777';
    let modalEl = null;

    function closeWorkbenchOverlay() {
      if (!modalEl) return;
      modalEl.remove();
      modalEl = null;
      document.body.style.overflow = '';
    }

    async function toggleWorkbenchOverlay() {
      if (modalEl) {
        closeWorkbenchOverlay();
        return;
      }
      const isLocal = window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost';
      if (!isLocal) return;

      try {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 900);
        const probe = await fetch(`${WB_URL}/api/workbench/state`, { signal: ctrl.signal });
        clearTimeout(timer);
        if (!probe.ok) throw new Error('offline');
      } catch {
        toast('Local Workbench (:3777) is offline', 'warning');
        return;
      }

      modalEl = document.createElement('div');
      modalEl.id = 'wbStealthOverlay';
      modalEl.className = 'fixed inset-0 z-[9999] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6';
      modalEl.innerHTML = `
        <div class="w-full max-w-[1280px] h-[86vh] bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col" onclick="event.stopPropagation()">
          <div class="px-4 py-2.5 bg-[#0d2847] text-white flex items-center justify-between gap-3 shrink-0">
            <div class="flex items-center gap-2 text-xs font-bold">
              <span class="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono">Alt+T</span>
              <span>Private Workbench Console</span>
            </div>
            <div class="flex items-center gap-2">
              <a href="${WB_URL}" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-xs font-semibold text-white">Open Full Tab ↗</a>
              <button type="button" id="wbStealthCloseBtn" class="px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-xs font-bold text-white cursor-pointer">Close (Esc)</button>
            </div>
          </div>
          <iframe src="${WB_URL}/?embed=1" class="w-full flex-1 border-0 bg-[#f3f6fa]" title="Private Workbench Console"></iframe>
        </div>
      `;
      modalEl.addEventListener('click', closeWorkbenchOverlay);
      modalEl.querySelector('#wbStealthCloseBtn').addEventListener('click', closeWorkbenchOverlay);
      document.body.appendChild(modalEl);
      document.body.style.overflow = 'hidden';
    }

    window.addEventListener('message', (e) => {
      if (e.origin === WB_URL && e.data && e.data.type === 'WB_CLOSE_MODAL') {
        closeWorkbenchOverlay();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.altKey && !e.ctrlKey && !e.metaKey && (e.code === 'KeyT' || String(e.key || '').toLowerCase() === 't')) {
        e.preventDefault();
        toggleWorkbenchOverlay();
      } else if (e.key === 'Escape' && modalEl) {
        closeWorkbenchOverlay();
      }
    });
  })();

  const openedTenantWindows = {};

  function openOrRefreshTenantPage(project, routePath = '/', opts = {}) {
    if (!project || !project.slug) return false;
    const runtimeHost = window.location.hostname || '127.0.0.1';
    const cleanRoute = routePath && routePath !== '/' ? (routePath.startsWith('/') ? routePath : '/' + routePath) : '';
    const tenantUrl = `http://${runtimeHost}:3100/${encodeURIComponent(project.slug)}${cleanRoute}?_t=${Date.now()}`;
    const targetName = `wb_site_${project.slug}`;
    try {
      const win = window.open(tenantUrl, targetName);
      if (win) {
        openedTenantWindows[project.slug] = win;
        if (opts.focus !== false) {
          try { win.focus(); } catch {}
        }
        return true;
      }
    } catch {
      // ignore popup / cross-origin access errors
    }
    return false;
  }

  global.DSLayout = {
    escapeHtml,
    toast,
    copyText,
    applyTokensToDom,
    openOrRefreshTenantPage,
    toggleDropdown,
    initSharedLayout
  };
})(window);
