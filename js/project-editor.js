/**
 * Enterprise Design System - End-to-End React + Next.js Project Studio (project-editor.html)
 */

(function () {
  const api = window.DesignSystemAPI;
  const { escapeHtml, toast, initSharedLayout } = window.DSLayout;
  const TPL = window.DS_LAYOUT_TEMPLATES;

  const params = new URLSearchParams(window.location.search);
  const projectId = params.get('id') || params.get('tenant') || params.get('project') || params.get('name');
  const VALID_TABS = ['config', 'templates', 'routes', 'files', 'danger'];
  const requestedTab = VALID_TABS.includes(params.get('tab')) ? params.get('tab') : 'config';

  const state = {
    project: null,
    files: [],
    activeTab: 'config',
    activeFilePath: null,
    selectedHeaderTemplate: 'random',
    selectedFooterTemplate: 'random',
    templatePickerKind: 'header',
    previewViewport: 'desktop'
  };

  function getStatusPillClass(status) {
    if (status === 'Active') return 'ds-pill ds-pill-success';
    if (status === 'In Review') return 'ds-pill ds-pill-warning';
    if (status === 'Archived') return 'ds-pill ds-pill-danger';
    return 'ds-pill ds-pill-info';
  }

  function switchTab(tabName) {
    state.activeTab = VALID_TABS.includes(tabName) ? tabName : 'config';
    VALID_TABS.forEach((t) => {
      document.getElementById(`tab-${t}`)?.classList.toggle('hidden', t !== state.activeTab);
    });
    document.querySelectorAll('#studioTabs button').forEach((btn) => {
      btn.className = btn.dataset.tab === state.activeTab
        ? 'ds-btn ds-btn-primary ds-btn-sm'
        : 'ds-btn ds-btn-neutral-hover ds-btn-sm';
    });
    if (state.activeTab === 'templates') renderTemplatesStudio();
    if (state.project) {
      const next = new URLSearchParams(window.location.search);
      next.set('id', state.project.id);
      next.set('project', state.project.name);
      next.set('tab', state.activeTab);
      window.history.replaceState(null, '', `${window.location.pathname}?${next.toString()}`);
    }
  }

  function renderProjectHeaderAndConfig() {
    const p = state.project;
    if (!p) return;

    document.getElementById('studioSlugBadge').textContent = p.slug;
    document.getElementById('studioProjectTitle').textContent = p.name;
    const pill = document.getElementById('studioStatusPill');
    pill.className = getStatusPillClass(p.status);
    pill.textContent = `● ${p.status}`;
    document.getElementById('studioWorkspacePath').textContent = `Tenant Workspace: /projects/tenants/${p.slug} (${state.files.length} project-specific files • imports @enterprise/ds-ui)`;
    document.getElementById('dangerSlugCode').textContent = `/projects/tenants/${p.slug}`;
    const viewSiteBtn = document.getElementById('studioViewSiteBtn');
    if (viewSiteBtn) {
      const runtimeHost = window.location.hostname || 'localhost';
      viewSiteBtn.href = `http://${runtimeHost}:3100/${encodeURIComponent(p.slug)}`;
    }

    document.getElementById('cfgName').value = p.name;
    document.getElementById('cfgOwner').value = p.owner || '';
    document.getElementById('cfgVersion').value = p.version || '0.1.0';
    document.getElementById('cfgArch').value = p.architecture || 'hybrid';
    document.getElementById('cfgRouter').value = p.router || 'App Router';
    document.getElementById('cfgStatus').value = p.status || 'Active';
    document.getElementById('cfgCompliance').value = p.complianceScore ?? 95;
    document.getElementById('cfgDesc').value = p.description || '';

    document.getElementById('cfgPrimary').value = p.theme?.brandPrimary || '#009b4d';
    document.getElementById('cfgNavy').value = p.theme?.brandNavy || '#0d2847';
    document.getElementById('cfgRadius').value = p.theme?.radiusMd || '8px';

    const hName = getTemplateLabel('header', state.selectedHeaderTemplate);
    const fName = getTemplateLabel('footer', state.selectedFooterTemplate);
    const hBadge = document.getElementById('cfgHeaderBadge');
    const fBadge = document.getElementById('cfgFooterBadge');
    if (hBadge) hBadge.textContent = `Header: ${hName}`;
    if (fBadge) fBadge.textContent = `Footer: ${fName}`;
  }

  function getTemplateLabel(kind, id) {
    if (!id || id === 'random') return '🎲 Random (Auto-Pick)';
    const list = kind === 'footer' ? (TPL?.footers || []) : (TPL?.headers || []);
    return list.find((t) => t.id === id)?.name || id;
  }

  function getLiveTenantPreviewData() {
    const p = state.project || {};
    return {
      ...p,
      name: document.getElementById('cfgName')?.value.trim() || p.name || 'Tenant Website',
      owner: document.getElementById('cfgOwner')?.value.trim() || p.owner || 'Platform Team',
      version: document.getElementById('cfgVersion')?.value.trim() || p.version || '0.1.0',
      architecture: document.getElementById('cfgArch')?.value || p.architecture || 'hybrid',
      router: document.getElementById('cfgRouter')?.value || p.router || 'App Router',
      status: document.getElementById('cfgStatus')?.value || p.status || 'Active',
      complianceScore: Number(document.getElementById('cfgCompliance')?.value || p.complianceScore || 95),
      description: document.getElementById('cfgDesc')?.value.trim() || p.description || '',
      theme: {
        ...(p.theme || {}),
        brandPrimary: document.getElementById('cfgPrimary')?.value || p.theme?.brandPrimary || '#009b4d',
        brandNavy: document.getElementById('cfgNavy')?.value || p.theme?.brandNavy || '#0d2847',
        radiusMd: document.getElementById('cfgRadius')?.value || p.theme?.radiusMd || '8px'
      }
    };
  }

  function renderTemplatesStudio() {
    if (!TPL || !state.project) return;
    const tenant = getLiveTenantPreviewData();

    const runtimeHost = window.location.hostname || 'localhost';
    const liveSiteUrl = `http://${runtimeHost}:3100/${encodeURIComponent(tenant.slug)}`;
    const urlBar = document.getElementById('tplPreviewUrl');
    const viewLiveBtn = document.getElementById('tplViewLiveBtn');
    if (urlBar) urlBar.textContent = liveSiteUrl;
    if (viewLiveBtn) viewLiveBtn.href = liveSiteUrl;

    const kindHeaderBtn = document.getElementById('tplKindHeaderBtn');
    const kindFooterBtn = document.getElementById('tplKindFooterBtn');
    kindHeaderBtn?.classList.toggle('active', state.templatePickerKind === 'header');
    kindFooterBtn?.classList.toggle('active', state.templatePickerKind === 'footer');
    document.getElementById('tplHeaderSection')?.classList.toggle('hidden', state.templatePickerKind !== 'header');
    document.getElementById('tplFooterSection')?.classList.toggle('hidden', state.templatePickerKind !== 'footer');

    const deskBtn = document.getElementById('tplViewportDesktopBtn');
    const mobBtn = document.getElementById('tplViewportMobileBtn');
    if (deskBtn && mobBtn) {
      deskBtn.className = state.previewViewport === 'desktop'
        ? 'px-2.5 py-1 rounded-md bg-white text-slate-900'
        : 'px-2.5 py-1 rounded-md text-slate-300 hover:text-white';
      mobBtn.className = state.previewViewport === 'mobile'
        ? 'px-2.5 py-1 rounded-md bg-white text-slate-900'
        : 'px-2.5 py-1 rounded-md text-slate-300 hover:text-white';
    }

    const headerPill = document.getElementById('tplSelectedHeaderPill');
    const footerPill = document.getElementById('tplSelectedFooterPill');
    if (headerPill) headerPill.textContent = `Header: ${getTemplateLabel('header', state.selectedHeaderTemplate)}`;
    if (footerPill) footerPill.textContent = `Footer: ${getTemplateLabel('footer', state.selectedFooterTemplate)}`;

    const combined = document.getElementById('tplCombinedPreview');
    if (combined) {
      combined.className = state.previewViewport === 'mobile'
        ? 'max-w-[390px] mx-auto transition-all duration-200 rounded-2xl border border-slate-300 bg-[#f3f6fa] p-3 space-y-3 shadow-md'
        : 'w-full transition-all duration-200 rounded-2xl border border-slate-200 bg-[#f3f6fa] p-4 space-y-4 shadow-inner';

      const routes = Array.isArray(tenant.routes) && tenant.routes.length ? tenant.routes : ['/'];
      combined.innerHTML = `
        ${TPL.renderHeaderPreview(state.selectedHeaderTemplate, tenant)}
        <div class="rounded-xl p-5 text-white shadow-sm flex flex-wrap items-center justify-between gap-4" style="background:linear-gradient(135deg, ${escapeHtml(tenant.theme.brandNavy)} 0%, ${escapeHtml(tenant.theme.brandPrimary)} 145%)">
          <div>
            <div class="text-[10px] font-bold uppercase tracking-wider text-white/80">${escapeHtml(tenant.architecture)} • ${escapeHtml(tenant.router)} • v${escapeHtml(tenant.version)}</div>
            <div class="text-lg font-extrabold mt-0.5">${escapeHtml(tenant.name)}</div>
            <div class="text-xs text-white/85 max-w-xl">${escapeHtml(tenant.description)}</div>
          </div>
          <span class="px-3 py-1.5 rounded-lg text-xs font-bold bg-white text-slate-900 shadow-xs">Owner: ${escapeHtml(tenant.owner)}</span>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div class="rounded-xl bg-white border border-slate-200 p-3">
            <div class="text-[10px] font-bold uppercase text-slate-400">Active Routes</div>
            <div class="text-sm font-extrabold text-slate-800 mt-0.5">${routes.length} Pages</div>
            <div class="text-[11px] font-mono text-slate-500 truncate mt-1">${escapeHtml(routes.join(' • '))}</div>
          </div>
          <div class="rounded-xl bg-white border border-slate-200 p-3">
            <div class="text-[10px] font-bold uppercase text-slate-400">Primary Token</div>
            <div class="flex items-center gap-2 mt-1">
              <span class="w-4 h-4 rounded-full border border-slate-200" style="background:${escapeHtml(tenant.theme.brandPrimary)}"></span>
              <span class="text-xs font-mono font-bold text-slate-800">${escapeHtml(tenant.theme.brandPrimary)}</span>
            </div>
          </div>
          <div class="rounded-xl bg-white border border-slate-200 p-3">
            <div class="text-[10px] font-bold uppercase text-slate-400">DS Compliance</div>
            <div class="text-sm font-extrabold mt-0.5" style="color:${escapeHtml(tenant.theme.brandPrimary)}">${escapeHtml(tenant.complianceScore)}% Verified</div>
          </div>
        </div>
        ${TPL.renderFooterPreview(state.selectedFooterTemplate, tenant)}
      `;
    }

    const headerGrid = document.getElementById('headerTemplatesGrid');
    if (headerGrid) {
      const randomSelected = !state.selectedHeaderTemplate || state.selectedHeaderTemplate === 'random';
      const randomCard = `
        <button type="button" class="w-full ds-arch-option ${randomSelected ? 'selected' : ''} flex flex-col gap-2" data-select-header="random">
          <div class="flex items-center justify-between gap-2 w-full">
            <span class="text-xs font-extrabold text-[var(--ds-brand-navy)]">🎲 Random Header (Auto-Pick)</span>
            <span class="ds-pill ${randomSelected ? 'ds-pill-success' : 'ds-pill-info'}">${randomSelected ? '✓ Active' : 'Auto'}</span>
          </div>
          <p class="text-[11px] text-slate-500 text-left">Randomly selects from all 6 headers for this tenant.</p>
          <div class="w-full pointer-events-none">${TPL.renderHeaderWireframe('random')}</div>
        </button>
      `;

      const cards = TPL.headers.map((tpl) => {
        const selected = state.selectedHeaderTemplate === tpl.id;
        return `
          <button type="button" class="w-full ds-arch-option ${selected ? 'selected' : ''} flex flex-col gap-2" data-select-header="${escapeHtml(tpl.id)}">
            <div class="flex items-center justify-between gap-2 w-full">
              <span class="text-xs font-extrabold text-[var(--ds-brand-navy)] text-left">${escapeHtml(tpl.name)}</span>
              <span class="ds-pill ${selected ? 'ds-pill-success' : 'ds-pill-neutral'} shrink-0">${selected ? '✓ Active' : escapeHtml(tpl.badge)}</span>
            </div>
            <p class="text-[11px] text-slate-500 text-left leading-snug">${escapeHtml(tpl.description)}</p>
            <div class="w-full pointer-events-none">${TPL.renderHeaderWireframe(tpl.id)}</div>
          </button>
        `;
      }).join('');

      headerGrid.innerHTML = randomCard + cards;
    }

    const footerGrid = document.getElementById('footerTemplatesGrid');
    if (footerGrid) {
      const randomSelected = !state.selectedFooterTemplate || state.selectedFooterTemplate === 'random';
      const randomCard = `
        <button type="button" class="w-full ds-arch-option ${randomSelected ? 'selected' : ''} flex flex-col gap-2" data-select-footer="random">
          <div class="flex items-center justify-between gap-2 w-full">
            <span class="text-xs font-extrabold text-[var(--ds-brand-navy)]">🎲 Random Footer (Auto-Pick)</span>
            <span class="ds-pill ${randomSelected ? 'ds-pill-success' : 'ds-pill-info'}">${randomSelected ? '✓ Active' : 'Auto'}</span>
          </div>
          <p class="text-[11px] text-slate-500 text-left">Randomly selects from all 6 footers for this tenant.</p>
          <div class="w-full pointer-events-none">${TPL.renderFooterWireframe('random')}</div>
        </button>
      `;

      const cards = TPL.footers.map((tpl) => {
        const selected = state.selectedFooterTemplate === tpl.id;
        return `
          <button type="button" class="w-full ds-arch-option ${selected ? 'selected' : ''} flex flex-col gap-2" data-select-footer="${escapeHtml(tpl.id)}">
            <div class="flex items-center justify-between gap-2 w-full">
              <span class="text-xs font-extrabold text-[var(--ds-brand-navy)] text-left">${escapeHtml(tpl.name)}</span>
              <span class="ds-pill ${selected ? 'ds-pill-success' : 'ds-pill-neutral'} shrink-0">${selected ? '✓ Active' : escapeHtml(tpl.badge)}</span>
            </div>
            <p class="text-[11px] text-slate-500 text-left leading-snug">${escapeHtml(tpl.description)}</p>
            <div class="w-full pointer-events-none">${TPL.renderFooterWireframe(tpl.id)}</div>
          </button>
        `;
      }).join('');

      footerGrid.innerHTML = randomCard + cards;
    }
  }

  function renderRoutes() {
    const grid = document.getElementById('studioRoutesGrid');
    const p = state.project;
    if (!grid || !p) return;

    const routes = p.routes || ['/'];
    grid.innerHTML = routes.map((r) => {
      const targetFile = p.router === 'Pages Router'
        ? (r === '/' ? 'src/pages/index.tsx' : `src/pages${r}.tsx`)
        : (r === '/' ? 'src/app/page.tsx' : `src/app${r}/page.tsx`);

      return `
        <div class="p-4 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-col justify-between gap-3">
          <div>
            <div class="flex items-center justify-between gap-2">
              <span class="font-mono text-sm font-bold text-[var(--ds-brand-navy)]">${escapeHtml(r)}</span>
              <span class="ds-pill ds-pill-success">Active</span>
            </div>
            <div class="font-mono text-[11px] text-slate-500 mt-1">${escapeHtml(targetFile)}</div>
          </div>
          <button type="button" class="ds-btn ds-btn-neutral-hover ds-btn-sm open-route-file-btn" data-file="${escapeHtml(targetFile)}">
            Edit Page TSX →
          </button>
        </div>
      `;
    }).join('');
  }

  function renderFileTree() {
    const list = document.getElementById('studioFileList');
    if (!list) return;

    if (state.files.length === 0) {
      list.innerHTML = `<div class="text-xs text-slate-400 p-3">No files found. Click "Sync Scaffold to Disk".</div>`;
      return;
    }

    list.innerHTML = state.files.map((f) => {
      const active = f.path === state.activeFilePath;
      return `
        <button type="button" class="w-full text-left px-3 py-2 rounded-lg text-xs font-mono flex items-center justify-between gap-2 transition ${active ? 'bg-[var(--ds-brand-navy-subtle)] text-[var(--ds-brand-navy)] font-bold' : 'text-slate-600 hover:bg-slate-100'}" data-file-path="${escapeHtml(f.path)}">
          <span class="truncate">${escapeHtml(f.path)}</span>
          <span class="text-[10px] text-slate-400 shrink-0">${f.size}B</span>
        </button>
      `;
    }).join('');
  }

  async function openFileInEditor(filePath) {
    try {
      const data = await api.readProjectFile(state.project.id, filePath);
      state.activeFilePath = data.path;
      document.getElementById('editorActivePath').textContent = data.path;
      document.getElementById('fileCodeEditor').value = data.content;
      document.getElementById('saveFileBtn').disabled = false;
      document.getElementById('deleteFileBtn').classList.toggle('hidden', data.path === 'package.json');
      renderFileTree();
    } catch (err) {
      toast(err.message || 'Could not open file', 'danger');
    }
  }

  async function loadProject() {
    if (!projectId) {
      window.location.href = './projects.html';
      return;
    }
    try {
      let resolvedId = projectId;
      let res;
      try {
        res = await api.getProject(resolvedId);
      } catch {
        const listRes = await api.getProjects();
        const lower = String(projectId).trim().toLowerCase();
        const found = (listRes?.projects || []).find((p) =>
          p.id === projectId ||
          p.slug === projectId ||
          String(p.name || '').trim().toLowerCase() === lower
        );
        if (!found) throw new Error('Project not found');
        resolvedId = found.id;
        res = await api.getProject(resolvedId);
      }
      state.project = res.project;
      state.files = res.files || [];
      state.selectedHeaderTemplate = res.project.headerTemplate || 'random';
      state.selectedFooterTemplate = res.project.footerTemplate || 'random';
      renderProjectHeaderAndConfig();
      renderTemplatesStudio();
      renderRoutes();
      renderFileTree();
      if (!state.activeFilePath && state.files.length > 0) {
        const home = state.files.find((f) => f.path.endsWith('page.tsx') || f.path.endsWith('index.tsx')) || state.files[0];
        openFileInEditor(home.path);
      }
      if (requestedTab !== 'config') {
        switchTab(requestedTab);
      }
    } catch (err) {
      toast(err.message || 'Project not found', 'danger');
    }
  }

  function wireEvents() {
    document.getElementById('studioTabs')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-tab]');
      if (btn) switchTab(btn.dataset.tab);
    });

    document.getElementById('studioDeleteTabJump')?.addEventListener('click', () => switchTab('danger'));
    document.getElementById('jumpToTemplatesTabBtn')?.addEventListener('click', () => switchTab('templates'));

    document.querySelectorAll('[data-tpl-kind]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.templatePickerKind = btn.dataset.tplKind === 'footer' ? 'footer' : 'header';
        renderTemplatesStudio();
      });
    });

    document.querySelectorAll('[data-preview-viewport]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.previewViewport = btn.dataset.previewViewport === 'mobile' ? 'mobile' : 'desktop';
        renderTemplatesStudio();
      });
    });

    async function persistTemplateSelection(successMsg) {
      try {
        const res = await api.updateProject(state.project.id, {
          headerTemplate: state.selectedHeaderTemplate,
          footerTemplate: state.selectedFooterTemplate
        });
        state.project = res.project;
        state.files = res.files || [];
        if (
          api.isBackendOnline() &&
          (res.project?.headerTemplate !== state.selectedHeaderTemplate ||
            res.project?.footerTemplate !== state.selectedFooterTemplate)
        ) {
          toast('Running server.js is still an older process — restart "node server.js" (port 3456) so Header/Footer changes save!', 'danger');
          return;
        }
        state.selectedHeaderTemplate = res.project.headerTemplate || state.selectedHeaderTemplate;
        state.selectedFooterTemplate = res.project.footerTemplate || state.selectedFooterTemplate;
        renderProjectHeaderAndConfig();
        renderTemplatesStudio();
        renderFileTree();
        toast(successMsg, 'success');
      } catch (err) {
        toast(err.message || 'Failed to save Header/Footer selection', 'danger');
      }
    }

    document.getElementById('studioConfigForm')?.addEventListener('input', () => {
      if (state.activeTab === 'templates') renderTemplatesStudio();
    });

    document.getElementById('headerTemplatesGrid')?.addEventListener('click', async (e) => {
      const card = e.target.closest('[data-select-header]');
      if (!card) return;
      state.selectedHeaderTemplate = card.dataset.selectHeader;
      await persistTemplateSelection(`Header set to "${getTemplateLabel('header', state.selectedHeaderTemplate)}" and synced to website!`);
    });

    document.getElementById('footerTemplatesGrid')?.addEventListener('click', async (e) => {
      const card = e.target.closest('[data-select-footer]');
      if (!card) return;
      state.selectedFooterTemplate = card.dataset.selectFooter;
      await persistTemplateSelection(`Footer set to "${getTemplateLabel('footer', state.selectedFooterTemplate)}" and synced to website!`);
    });

    document.getElementById('tplRandomHeaderBtn')?.addEventListener('click', async () => {
      if (!TPL) return;
      state.selectedHeaderTemplate = TPL.pickRandomId('header', state.selectedHeaderTemplate);
      await persistTemplateSelection(`Header randomized to "${getTemplateLabel('header', state.selectedHeaderTemplate)}" and synced!`);
    });

    document.getElementById('tplRandomFooterBtn')?.addEventListener('click', async () => {
      if (!TPL) return;
      state.selectedFooterTemplate = TPL.pickRandomId('footer', state.selectedFooterTemplate);
      await persistTemplateSelection(`Footer randomized to "${getTemplateLabel('footer', state.selectedFooterTemplate)}" and synced!`);
    });

    document.getElementById('tplRandomizeNowBtn')?.addEventListener('click', async () => {
      if (!TPL) return;
      state.selectedHeaderTemplate = TPL.pickRandomId('header', state.selectedHeaderTemplate);
      state.selectedFooterTemplate = TPL.pickRandomId('footer', state.selectedFooterTemplate);
      await persistTemplateSelection('Randomized Header & Footer and synced to tenant website!');
    });

    document.getElementById('tplAutoRandomModeBtn')?.addEventListener('click', async () => {
      state.selectedHeaderTemplate = 'random';
      state.selectedFooterTemplate = 'random';
      await persistTemplateSelection('Set tenant website to Auto-Random Header & Footer mode!');
    });

    document.getElementById('tplApplyWebsiteBtn')?.addEventListener('click', async () => {
      await persistTemplateSelection('Applied selected Header & Footer templates to tenant website!');
    });

    document.getElementById('studioSyncScaffoldBtn')?.addEventListener('click', async () => {
      const res = await api.scaffoldProject(state.project.id, false);
      state.files = res.files || [];
      renderProjectHeaderAndConfig();
      renderFileTree();
      toast('Synced Next.js config, tokens & DS components to disk!');
    });

    document.getElementById('studioConfigForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const payload = {
        name: document.getElementById('cfgName').value.trim(),
        owner: document.getElementById('cfgOwner').value.trim(),
        version: document.getElementById('cfgVersion').value.trim(),
        architecture: document.getElementById('cfgArch').value,
        router: document.getElementById('cfgRouter').value,
        status: document.getElementById('cfgStatus').value,
        complianceScore: Number(document.getElementById('cfgCompliance').value || 90),
        description: document.getElementById('cfgDesc').value.trim(),
        headerTemplate: state.selectedHeaderTemplate,
        footerTemplate: state.selectedFooterTemplate,
        theme: {
          brandPrimary: document.getElementById('cfgPrimary').value,
          brandNavy: document.getElementById('cfgNavy').value,
          radiusMd: document.getElementById('cfgRadius').value
        }
      };

      const res = await api.updateProject(state.project.id, payload);
      state.project = res.project;
      state.files = res.files || [];
      renderProjectHeaderAndConfig();
      renderTemplatesStudio();
      renderRoutes();
      renderFileTree();
      toast('Saved project configuration & synced files!', 'success');
    });

    document.getElementById('addRouteForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const route = document.getElementById('newRoutePath').value.trim();
      const title = document.getElementById('newRouteTitle').value.trim();
      try {
        const res = await api.addProjectRoute(state.project.id, route, title);
        state.project.routes = res.routes;
        state.files = res.files || [];
        document.getElementById('newRoutePath').value = '';
        document.getElementById('newRouteTitle').value = '';
        renderRoutes();
        renderFileTree();
        toast(`Generated Next.js route ${res.route}`, 'success');
      } catch (err) {
        toast(err.message || 'Failed to add route', 'danger');
      }
    });

    document.getElementById('studioRoutesGrid')?.addEventListener('click', (e) => {
      const btn = e.target.closest('.open-route-file-btn');
      if (!btn) return;
      switchTab('files');
      openFileInEditor(btn.dataset.file);
    });

    document.getElementById('studioFileList')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-file-path]');
      if (btn) openFileInEditor(btn.dataset.filePath);
    });

    document.getElementById('newFileBtn')?.addEventListener('click', async () => {
      const rel = window.prompt('Enter relative file path inside Next.js project (e.g. src/components/Banner.tsx):');
      if (!rel || !rel.trim()) return;
      try {
        const res = await api.saveProjectFile(state.project.id, rel.trim(), `// ${rel.trim()}\nexport {};\n`);
        state.files = res.files || [];
        renderFileTree();
        openFileInEditor(res.saved.path);
        toast(`Created ${res.saved.path}`);
      } catch (err) {
        toast(err.message || 'Could not create file', 'danger');
      }
    });

    document.getElementById('saveFileBtn')?.addEventListener('click', async () => {
      if (!state.activeFilePath) return;
      const content = document.getElementById('fileCodeEditor').value;
      const res = await api.saveProjectFile(state.project.id, state.activeFilePath, content);
      state.files = res.files || [];
      renderFileTree();
      toast(`Saved ${res.saved.path} (${res.saved.size} bytes)`, 'success');
    });

    document.getElementById('deleteFileBtn')?.addEventListener('click', async () => {
      if (!state.activeFilePath) return;
      if (!window.confirm(`Delete ${state.activeFilePath} from disk?`)) return;
      const res = await api.deleteProjectFile(state.project.id, state.activeFilePath);
      state.files = res.files || [];
      state.activeFilePath = null;
      document.getElementById('editorActivePath').textContent = 'Select a file from the left tree';
      document.getElementById('fileCodeEditor').value = '';
      document.getElementById('saveFileBtn').disabled = true;
      document.getElementById('deleteFileBtn').classList.add('hidden');
      renderFileTree();
      toast(`Deleted ${res.deleted}`, 'warning');
    });

    document.getElementById('confirmDeleteProjectBtn')?.addEventListener('click', async () => {
      const typed = document.getElementById('deleteConfirmSlugInput').value.trim();
      if (typed !== state.project.slug) {
        toast(`Type "${state.project.slug}" exactly to confirm deletion.`, 'danger');
        return;
      }
      await api.deleteProject(state.project.id);
      toast(`Deleted ${state.project.name} and removed workspace.`, 'warning');
      setTimeout(() => { window.location.href = './projects.html'; }, 600);
    });
  }

  document.addEventListener('DOMContentLoaded', async () => {
    await initSharedLayout();
    await loadProject();
    wireEvents();
  });
})();
