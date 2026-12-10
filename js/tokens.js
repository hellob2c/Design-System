/**
 * Enterprise Design System - Multi-Tenant Semantic Token Studio Controller (tokens.html)
 */

(function () {
  const api = window.DesignSystemAPI;
  const { escapeHtml, toast, copyText, applyTokensToDom, openOrRefreshTenantPage, initSharedLayout } = window.DSLayout;

  const SYSTEM_FONT = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';

  const FONT_CATALOG = [
    { name: 'System Sans', group: 'System', value: SYSTEM_FONT },
    { name: 'Inter', group: 'UI Sans', value: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif' },
    { name: 'Plus Jakarta Sans', group: 'UI Sans', value: '"Plus Jakarta Sans", -apple-system, sans-serif' },
    { name: 'DM Sans', group: 'UI Sans', value: '"DM Sans", -apple-system, sans-serif' },
    { name: 'Manrope', group: 'UI Sans', value: '"Manrope", -apple-system, sans-serif' },
    { name: 'Outfit', group: 'Geometric', value: '"Outfit", -apple-system, sans-serif' },
    { name: 'Poppins', group: 'Geometric', value: '"Poppins", -apple-system, sans-serif' },
    { name: 'Montserrat', group: 'Geometric', value: '"Montserrat", -apple-system, sans-serif' },
    { name: 'Space Grotesk', group: 'Geometric', value: '"Space Grotesk", -apple-system, sans-serif' },
    { name: 'Sora', group: 'Geometric', value: '"Sora", -apple-system, sans-serif' },
    { name: 'Urbanist', group: 'Geometric', value: '"Urbanist", -apple-system, sans-serif' },
    { name: 'Figtree', group: 'UI Sans', value: '"Figtree", -apple-system, sans-serif' },
    { name: 'Work Sans', group: 'UI Sans', value: '"Work Sans", -apple-system, sans-serif' },
    { name: 'Rubik', group: 'UI Sans', value: '"Rubik", -apple-system, sans-serif' },
    { name: 'Archivo', group: 'Grotesque', value: '"Archivo", -apple-system, sans-serif' },
    { name: 'Raleway', group: 'Geometric', value: '"Raleway", -apple-system, sans-serif' },
    { name: 'Quicksand', group: 'Rounded', value: '"Quicksand", -apple-system, sans-serif' },
    { name: 'Nunito', group: 'Rounded', value: '"Nunito", -apple-system, sans-serif' },
    { name: 'Mulish', group: 'UI Sans', value: '"Mulish", -apple-system, sans-serif' },
    { name: 'Lexend', group: 'Readable', value: '"Lexend", -apple-system, sans-serif' },
    { name: 'Jost', group: 'Geometric', value: '"Jost", -apple-system, sans-serif' },
    { name: 'IBM Plex Sans', group: 'Enterprise', value: '"IBM Plex Sans", -apple-system, sans-serif' },
    { name: 'Roboto', group: 'Enterprise', value: '"Roboto", -apple-system, sans-serif' },
    { name: 'Open Sans', group: 'Humanist', value: '"Open Sans", -apple-system, sans-serif' },
    { name: 'Lato', group: 'Humanist', value: '"Lato", -apple-system, sans-serif' },
    { name: 'Source Sans 3', group: 'Humanist', value: '"Source Sans 3", -apple-system, sans-serif' },
    { name: 'Noto Sans', group: 'Humanist', value: '"Noto Sans", -apple-system, sans-serif' },
    { name: 'Public Sans', group: 'Government', value: '"Public Sans", -apple-system, sans-serif' },
    { name: 'Karla', group: 'Grotesque', value: '"Karla", -apple-system, sans-serif' },
    { name: 'Barlow', group: 'Grotesque', value: '"Barlow", -apple-system, sans-serif' },
    { name: 'Playfair Display', group: 'Serif', value: '"Playfair Display", Georgia, serif' },
    { name: 'Merriweather', group: 'Serif', value: '"Merriweather", Georgia, serif' },
    { name: 'Lora', group: 'Serif', value: '"Lora", Georgia, serif' },
    { name: 'Libre Baskerville', group: 'Serif', value: '"Libre Baskerville", Georgia, serif' },
    { name: 'Crimson Pro', group: 'Serif', value: '"Crimson Pro", Georgia, serif' },
    { name: 'JetBrains Mono', group: 'Mono', value: '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace' },
    { name: 'Fira Code', group: 'Mono', value: '"Fira Code", ui-monospace, SFMono-Regular, Menlo, monospace' },
    { name: 'IBM Plex Mono', group: 'Mono', value: '"IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, monospace' },
    { name: 'Source Code Pro', group: 'Mono', value: '"Source Code Pro", ui-monospace, SFMono-Regular, Menlo, monospace' },
    { name: 'Roboto Mono', group: 'Mono', value: '"Roboto Mono", ui-monospace, SFMono-Regular, Menlo, monospace' },
    { name: 'Space Mono', group: 'Mono', value: '"Space Mono", ui-monospace, SFMono-Regular, Menlo, monospace' }
  ];

  function populateFontSelects() {
    const bodySel = document.getElementById('tokenFontFamilySelect');
    if (bodySel) {
      bodySel.innerHTML = FONT_CATALOG.map((f) =>
        `<option value="${escapeHtml(f.value)}" data-group="${escapeHtml(f.group)}" data-is-font="1">${escapeHtml(f.name)}</option>`
      ).join('');
    }
    const headSel = document.getElementById('tokenFontHeadingSelect');
    if (headSel) {
      headSel.innerHTML = `<option value="inherit" data-group="Default">Same as Body</option>` +
        FONT_CATALOG.map((f) =>
          `<option value="${escapeHtml(f.value)}" data-group="${escapeHtml(f.group)}" data-is-font="1">${escapeHtml(f.name)}</option>`
        ).join('');
    }
  }

  const LIGHT_SURFACES = {
    bgPage: '#f8fafc',
    bgSurface: '#ffffff',
    bgSubtle: '#f1f5f9',
    borderDefault: '#e2e8f0',
    textMain: '#0f172a',
    textMuted: '#64748b',
    brandNavySubtle: '#eaf0f6'
  };

  const DARK_SURFACES = {
    bgPage: '#0b1120',
    bgSurface: '#111827',
    bgSubtle: '#1e293b',
    borderDefault: '#334155',
    textMain: '#f8fafc',
    textMuted: '#94a3b8',
    brandNavySubtle: '#1e293b'
  };

  const THEME_PRESETS = [
    {
      name: 'Enterprise Emerald & Navy',
      ...LIGHT_SURFACES,
      brandPrimary: '#009b4d',
      brandPrimaryHover: '#007a3d',
      brandNavy: '#0d2847',
      accentBlue: '#2563eb',
      borderFocus: '#009b4d',
      stateSuccess: '#16a34a',
      stateWarning: '#d97706',
      stateDanger: '#dc2626',
      stateInfo: '#0284c7',
      fontFamily: SYSTEM_FONT,
      fontBase: '14px',
      radiusMd: '8px',
      radiusLg: '12px',
      shadowStyle: 'subtle',
      density: 'standard'
    },
    {
      name: 'Royal Indigo & Slate',
      ...LIGHT_SURFACES,
      brandPrimary: '#4f46e5',
      brandPrimaryHover: '#4338ca',
      brandNavy: '#1e1b4b',
      accentBlue: '#0ea5e9',
      borderFocus: '#4f46e5',
      stateSuccess: '#16a34a',
      stateWarning: '#d97706',
      stateDanger: '#dc2626',
      stateInfo: '#0284c7',
      fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
      fontBase: '14px',
      radiusMd: '8px',
      radiusLg: '12px',
      shadowStyle: 'subtle',
      density: 'standard'
    },
    {
      name: 'Oceanic Teal & Deep Sea',
      ...LIGHT_SURFACES,
      brandPrimary: '#0d9488',
      brandPrimaryHover: '#0f766e',
      brandNavy: '#0f2942',
      accentBlue: '#3b82f6',
      borderFocus: '#0d9488',
      stateSuccess: '#10b981',
      stateWarning: '#f59e0b',
      stateDanger: '#ef4444',
      stateInfo: '#0ea5e9',
      fontFamily: '"Plus Jakarta Sans", -apple-system, sans-serif',
      fontBase: '14px',
      radiusMd: '12px',
      radiusLg: '16px',
      shadowStyle: 'elevated',
      density: 'comfortable'
    },
    {
      name: 'Crimson FinTech',
      ...LIGHT_SURFACES,
      brandPrimary: '#dc2626',
      brandPrimaryHover: '#b91c1c',
      brandNavy: '#18181b',
      accentBlue: '#2563eb',
      borderFocus: '#dc2626',
      stateSuccess: '#15803d',
      stateWarning: '#d97706',
      stateDanger: '#b91c1c',
      stateInfo: '#0369a1',
      fontFamily: '"IBM Plex Sans", -apple-system, sans-serif',
      fontBase: '13px',
      radiusMd: '4px',
      radiusLg: '8px',
      shadowStyle: 'flat',
      density: 'compact'
    },
    {
      name: 'Dark Slate Pro',
      ...DARK_SURFACES,
      brandPrimary: '#10b981',
      brandPrimaryHover: '#059669',
      brandNavy: '#38bdf8',
      accentBlue: '#60a5fa',
      borderFocus: '#10b981',
      stateSuccess: '#22c55e',
      stateWarning: '#fbbf24',
      stateDanger: '#f87171',
      stateInfo: '#38bdf8',
      fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
      fontBase: '14px',
      radiusMd: '8px',
      radiusLg: '12px',
      shadowStyle: 'elevated',
      density: 'standard'
    }
  ];

  const COLOR_FIELD_BINDINGS = [
    ['tokenPrimaryInput', 'tokenPrimaryText', 'brandPrimary'],
    ['tokenNavyInput', 'tokenNavyText', 'brandNavy'],
    ['tokenAccentInput', 'tokenAccentText', 'accentBlue'],
    ['tokenFocusInput', 'tokenFocusText', 'borderFocus'],
    ['tokenSuccessInput', 'tokenSuccessText', 'stateSuccess'],
    ['tokenWarningInput', 'tokenWarningText', 'stateWarning'],
    ['tokenDangerInput', 'tokenDangerText', 'stateDanger'],
    ['tokenInfoInput', 'tokenInfoText', 'stateInfo'],
    ['tokenBgPageInput', 'tokenBgPageText', 'bgPage'],
    ['tokenBgSurfaceInput', 'tokenBgSurfaceText', 'bgSurface'],
    ['tokenBgSubtleInput', 'tokenBgSubtleText', 'bgSubtle'],
    ['tokenBorderInput', 'tokenBorderText', 'borderDefault'],
    ['tokenTextMainInput', 'tokenTextMainText', 'textMain'],
    ['tokenTextMutedInput', 'tokenTextMutedText', 'textMuted'],
    ['tokenNavySubtleInput', 'tokenNavySubtleText', 'brandNavySubtle']
  ];

  const SELECT_FIELD_BINDINGS = [
    ['tokenFontFamilySelect', 'fontFamily'],
    ['tokenFontHeadingSelect', 'fontHeading'],
    ['tokenFontBaseSelect', 'fontBase'],
    ['tokenLineHeightSelect', 'lineHeightBase'],
    ['tokenTrackingSelect', 'letterSpacingHeading'],
    ['tokenDensitySelect', 'density'],
    ['tokenRadiusSelect', 'radiusMd'],
    ['tokenRadiusLgSelect', 'radiusLg'],
    ['tokenShadowSelect', 'shadowStyle']
  ];

  function resolveHeadingFont(tokens) {
    return tokens?.fontHeading && tokens.fontHeading !== 'inherit'
      ? tokens.fontHeading
      : (tokens?.fontFamily || SYSTEM_FONT);
  }

  function computeTypographyScale(baseSizeStr, lineHeightVal = '1.5') {
    const base = parseFloat(baseSizeStr || '14px') || 14;
    const lh = parseFloat(lineHeightVal || '1.5') || 1.5;
    const row = (varName, mult, lineMult, label, weightNum, weightName, isHeading, uppercase = false) => {
      const pxVal = Math.round(base * mult);
      const linePx = Math.round(pxVal * (isHeading ? Math.min(1.4, lineMult) : lh));
      return {
        varName,
        px: `${pxVal}px`,
        linePx: `${linePx}px`,
        label,
        weight: weightNum,
        weightLabel: `${weightName} (${weightNum})`,
        isHeading,
        uppercase
      };
    };
    return [
      row('--ds-font-size-2xl', 32 / 14, 1.25, 'Display Heading', 700, 'Bold', true),
      row('--ds-font-size-xl', 24 / 14, 1.33, 'Section Heading', 600, 'Semibold', true),
      row('--ds-font-size-lg', 18 / 14, 1.55, 'Card Subheading', 600, 'Semibold', true),
      row('--ds-font-size-md', 16 / 14, 1.5, 'Sub-lead / Emphasized Copy', 500, 'Medium', false),
      row('--ds-font-size-base', 1, 1.5, 'Standard body copy (WCAG AA)', 400, 'Regular', false),
      row('--ds-font-size-sm', 12 / 14, 1.5, 'Secondary / Supporting Copy', 400, 'Regular', false),
      row('--ds-font-size-xs', 11 / 14, 1.45, 'MICRO LABEL / TABLE CAPTION', 600, 'Semibold', false, true)
    ];
  }

  let currentTokens = {};
  let globalTokens = {};
  let defaultTokens = {};
  let projects = [];
  let selectedTargetId = 'global';
  let activeEditorTab = 'brand';
  let previewMode = 'desktop';

  function adjustHex(hex, factor, targetLuminance = 0) {
    const clean = String(hex || '').replace('#', '').trim();
    if (!/^[0-9a-fA-F]{6}$/.test(clean)) return '#007a3d';
    const channels = [0, 2, 4].map((i) => parseInt(clean.slice(i, i + 2), 16));
    const adjusted = channels.map((c) => {
      const next = targetLuminance === 255
        ? Math.round(c + (255 - c) * factor)
        : Math.round(c * (1 - factor));
      return Math.max(0, Math.min(255, next));
    });
    return `#${adjusted.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
  }

  function hexToRgba(hex, alpha) {
    const clean = String(hex || '').replace('#', '').trim();
    if (!/^[0-9a-fA-F]{6}$/.test(clean)) return `rgba(0, 155, 77, ${alpha})`;
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function resolveShadowCss(shadowStyle) {
    if (shadowStyle === 'flat') return 'none';
    if (shadowStyle === 'elevated') return '0 8px 24px -4px rgba(15, 23, 42, 0.16), 0 3px 8px -2px rgba(15, 23, 42, 0.08)';
    return '0 1px 3px rgba(15, 23, 42, 0.06), 0 1px 2px rgba(15, 23, 42, 0.04)';
  }

  function resolveDensityMetrics(density) {
    if (density === 'compact') return { pad: '10px', gap: '8px', btnPad: '5px 10px', label: 'Compact' };
    if (density === 'comfortable') return { pad: '16px', gap: '14px', btnPad: '8px 15px', label: 'Comfortable' };
    return { pad: '13px', gap: '10px', btnPad: '6px 12px', label: 'Standard' };
  }

  function buildScopeTokens(project) {
    const base = { ...defaultTokens, ...globalTokens };
    if (!project) return base;
    const theme = project.theme || {};
    const merged = { ...base, ...theme };
    if (!theme.brandPrimaryHover && merged.brandPrimary) {
      merged.brandPrimaryHover = adjustHex(merged.brandPrimary, 0.2, 0);
    }
    if (!theme.brandPrimaryLight && merged.brandPrimary) {
      merged.brandPrimaryLight = adjustHex(merged.brandPrimary, 0.9, 255);
    }
    if (!theme.brandPrimaryBorder && merged.brandPrimary) {
      merged.brandPrimaryBorder = adjustHex(merged.brandPrimary, 0.65, 255);
    }
    if (!theme.borderFocus) {
      merged.borderFocus = merged.brandPrimary;
    }
    merged.presetName = `${project.name} Theme`;
    return merged;
  }

  function syncInputs(tokens) {
    COLOR_FIELD_BINDINGS.forEach(([cId, tId, key]) => {
      const val = tokens[key];
      const c = document.getElementById(cId);
      const t = document.getElementById(tId);
      if (c && /^#[0-9a-fA-F]{6}$/.test(String(val || ''))) c.value = val;
      if (t && val !== undefined) t.value = val;
    });

    SELECT_FIELD_BINDINGS.forEach(([id, key]) => {
      const el = document.getElementById(id);
      if (!el) return;
      const val = tokens[key];
      if (val !== undefined) {
        if (!Array.from(el.options).some((opt) => opt.value === val)) {
          const customLabel = String(val).split(',')[0].replace(/['"]/g, '').trim() || val;
          const opt = document.createElement('option');
          opt.value = val;
          opt.textContent = customLabel;
          el.appendChild(opt);
        }
        el.value = val;
      }
    });
    syncAllSearchableSelects();
  }

  function populateTenantDropdowns() {
    const targetEl = document.getElementById('targetScopeSelect');
    if (targetEl) {
      targetEl.innerHTML = [
        `<option value="global">Global Design System</option>`,
        ...projects.map((p) => `<option value="${escapeHtml(p.id)}">${escapeHtml(p.name)}</option>`)
      ].join('');
      targetEl.value = selectedTargetId;
    }

    const importEl = document.getElementById('importTenantSelect');
    if (importEl) {
      importEl.innerHTML = [
        `<option value="">Import settings from...</option>`,
        `<option value="global">Global Design System (${escapeHtml(globalTokens.brandPrimary || '#009b4d')})</option>`,
        ...projects.map((p) => {
          const hex = p.theme?.brandPrimary || globalTokens.brandPrimary || '#009b4d';
          return `<option value="${escapeHtml(p.id)}">${escapeHtml(p.name)} — ${escapeHtml(hex)}</option>`;
        })
      ].join('');
      importEl.value = '';
    }

    updateActionLabels();
    syncAllSearchableSelects();
  }

  function updateActionLabels() {
    const saveBtn = document.getElementById('saveTokensBtn');
    const resetBtn = document.getElementById('resetTokensBtn');
    const project = selectedTargetId === 'global' ? null : projects.find((p) => p.id === selectedTargetId);
    if (saveBtn) saveBtn.textContent = project ? `Save to ${project.name}` : 'Save Global Theme';
    if (resetBtn) resetBtn.textContent = project ? 'Reset' : 'Reset Defaults';
  }

  function renderKpiSummary() {
    const kpiRow = document.getElementById('tokensKpiRow');
    if (!kpiRow) return;

    const primary = currentTokens.brandPrimary || '#009b4d';
    const surface = currentTokens.bgSurface || '#ffffff';
    const radiusMd = currentTokens.radiusMd || '8px';
    const radiusLg = currentTokens.radiusLg || '12px';
    const fontBase = currentTokens.fontBase || '14px';

    const cards = [
      { title: 'Primary', value: primary, swatch: primary },
      { title: 'Surface', value: surface, swatch: surface, border: true },
      { title: 'Radius', value: `${radiusMd} / ${radiusLg}`, iconBg: 'bg-violet-50 text-violet-600', icon: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="5"/></svg>` },
      { title: 'Base type', value: fontBase, iconBg: 'bg-sky-50 text-sky-600 font-bold text-xs', textIcon: 'T' }
    ];

    kpiRow.innerHTML = cards.map((c) => `
      <div class="ds-card px-3.5 py-2.5 flex items-center justify-between gap-2.5">
        <div class="flex items-center gap-2.5 min-w-0">
          ${c.swatch
            ? `<div class="w-7 h-7 rounded-lg ${c.border ? 'border border-slate-200' : 'border border-black/10'} shrink-0" style="background:${escapeHtml(c.swatch)}"></div>`
            : `<div class="w-7 h-7 rounded-lg ${c.iconBg} flex items-center justify-center shrink-0">${c.textIcon || c.icon}</div>`}
          <span class="text-xs font-semibold text-slate-700 truncate">${c.title}</span>
        </div>
        <div class="text-xs font-mono font-bold text-slate-600 shrink-0">${escapeHtml(c.value)}</div>
      </div>
    `).join('');
  }

  function renderLivePreview() {
    const host = document.getElementById('tokenLivePreview');
    if (!host) return;

    const deskBtn = document.getElementById('previewModeDesktopBtn');
    const mobBtn = document.getElementById('previewModeMobileBtn');
    deskBtn?.classList.toggle('active', previewMode === 'desktop');
    mobBtn?.classList.toggle('active', previewMode === 'mobile');

    const t = { ...defaultTokens, ...currentTokens };
    const dens = resolveDensityMetrics(t.density);
    const shadow = resolveShadowCss(t.shadowStyle);
    const headingFont = resolveHeadingFont(t);
    const bodyFont = t.fontFamily || SYSTEM_FONT;
    const activeProject = selectedTargetId === 'global' ? null : projects.find((p) => p.id === selectedTargetId);
    const appTitle = activeProject ? activeProject.name : 'Project Operations';
    const isMobile = previewMode === 'mobile';

    host.innerHTML = `
      <div style="
        width:100%;
        ${isMobile ? 'max-width:330px;margin:0 auto;' : ''}
        background:${escapeHtml(t.bgPage || '#f8fafc')};
        color:${escapeHtml(t.textMain || '#0f172a')};
        font-family:${escapeHtml(bodyFont)};
        font-size:${escapeHtml(t.fontBase || '14px')};
        line-height:${escapeHtml(t.lineHeightBase || '1.5')};
        border:1px solid ${escapeHtml(t.borderDefault || '#e2e8f0')};
        border-radius:${escapeHtml(t.radiusLg || '12px')};
        overflow:hidden;
        box-shadow:${shadow};
        transition:max-width 0.2s ease;
      ">
        <!-- Simulated Tenant Top Bar -->
        <div style="
          background:${escapeHtml(t.bgSurface || '#ffffff')};
          border-bottom:1px solid ${escapeHtml(t.borderDefault || '#e2e8f0')};
          padding:8px 12px;
          display:flex;
          align-items:center;
          justify-content:space-between;
          gap:8px;
        ">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            <span style="display:inline-flex;align-items:center;gap:6px;font-weight:700;font-size:12px;color:${escapeHtml(t.brandNavy || '#0d2847')};white-space:nowrap;">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>
              <span style="overflow:hidden;text-overflow:ellipsis;max-width:${isMobile ? '115px' : '150px'};">${escapeHtml(appTitle)}</span>
            </span>
            ${!isMobile ? `
              <nav style="display:flex;align-items:center;gap:10px;font-size:11px;">
                <span style="font-weight:700;color:${escapeHtml(t.textMain || '#0f172a')};border-bottom:2px solid ${escapeHtml(t.brandPrimary || '#009b4d')};padding:2px 0;">Projects ▾</span>
                <span style="color:${escapeHtml(t.textMuted || '#64748b')};">Resources</span>
                <span style="color:${escapeHtml(t.textMuted || '#64748b')};">Financials</span>
              </nav>
            ` : ''}
          </div>
          <div style="display:flex;align-items:center;gap:6px;shrink:0;">
            <span style="width:20px;height:20px;border-radius:9999px;background:${escapeHtml(t.bgSubtle || '#f1f5f9')};display:inline-flex;align-items:center;justify-content:center;color:${escapeHtml(t.textMuted || '#64748b')};">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            </span>
            <span style="width:22px;height:22px;border-radius:9999px;background:${escapeHtml(t.brandNavy || '#0d2847')};color:#ffffff;font-size:9px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;">MT</span>
          </div>
        </div>

        <!-- Preview Body Card -->
        <div style="padding:${dens.pad};">
          <div style="
            background:${escapeHtml(t.bgSurface || '#ffffff')};
            border:1px solid ${escapeHtml(t.borderDefault || '#e2e8f0')};
            border-radius:${escapeHtml(t.radiusLg || '12px')};
            box-shadow:${shadow};
            padding:${dens.pad};
            display:flex;
            flex-direction:column;
            gap:${dens.gap};
          ">
            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:8px;">
              <div style="display:flex;align-items:center;gap:9px;min-width:0;">
                <span style="
                  width:30px;height:30px;border-radius:${escapeHtml(t.radiusMd || '8px')};
                  background:${escapeHtml(t.bgSubtle || '#f1f5f9')};
                  border:1px solid ${escapeHtml(t.borderDefault || '#e2e8f0')};
                  color:${escapeHtml(t.brandNavy || '#0d2847')};
                  display:inline-flex;align-items:center;justify-content:center;shrink:0;
                ">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
                </span>
                <div style="min-width:0;">
                  <div style="font-family:${escapeHtml(headingFont)};letter-spacing:${escapeHtml(t.letterSpacingHeading || '-0.02em')};font-weight:700;font-size:1.05em;color:${escapeHtml(t.textMain || '#0f172a')};line-height:1.2;">Create Project</div>
                  <div style="font-size:0.78em;color:${escapeHtml(t.textMuted || '#64748b')};margin-top:2px;">Set up a new project and initialize key details.</div>
                </div>
              </div>
              <span style="
                background:${hexToRgba(t.stateSuccess || '#16a34a', 0.14)};
                color:${escapeHtml(t.stateSuccess || '#16a34a')};
                border:1px solid ${hexToRgba(t.stateSuccess || '#16a34a', 0.35)};
                border-radius:9999px;
                font-size:10.5px;
                font-weight:700;
                padding:2px 8px;
                white-space:nowrap;
              ">● Active</span>
            </div>

            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:11px;font-weight:600;color:${escapeHtml(t.textMain || '#0f172a')};">Project name</span>
              <input type="text" readonly value="Enterprise Platform Upgrade"
                style="
                  width:100%;
                  background:${escapeHtml(t.bgSurface || '#ffffff')};
                  color:${escapeHtml(t.textMain || '#0f172a')};
                  border:1.5px solid ${escapeHtml(t.borderFocus || t.borderDefault || '#e2e8f0')};
                  border-radius:${escapeHtml(t.radiusMd || '8px')};
                  padding:${dens.btnPad};
                  font-size:0.84em;
                  outline:none;
                " />
            </div>

            <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding-top:2px;">
              <div style="display:flex;flex-wrap:wrap;gap:5px;">
                ${[
                  ['Success', t.stateSuccess || '#16a34a'],
                  ['Warning', t.stateWarning || '#d97706'],
                  ['Danger', t.stateDanger || '#dc2626'],
                  ['Info', t.stateInfo || '#0284c7']
                ].map(([label, col]) => `
                  <span style="
                    background:${hexToRgba(col, 0.13)};
                    color:${escapeHtml(col)};
                    border:1px solid ${hexToRgba(col, 0.3)};
                    border-radius:9999px;
                    font-size:10.5px;
                    font-weight:600;
                    padding:1.5px 8px;
                  ">${label}</span>
                `).join('')}
              </div>
              <button type="button" style="
                background:${escapeHtml(t.brandPrimary || '#009b4d')};
                color:#ffffff;
                border:none;
                border-radius:${escapeHtml(t.radiusMd || '8px')};
                padding:${dens.btnPad};
                font-size:0.84em;
                font-weight:600;
                white-space:nowrap;
                cursor:default;
              ">Create project</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderTokensPage() {
    renderKpiSummary();

    const presetsEl = document.getElementById('themePresetsRow');
    if (presetsEl) {
      presetsEl.innerHTML = THEME_PRESETS.map((p, idx) => {
        const isActive = currentTokens.presetName === p.name;
        return `
        <button type="button" class="ds-btn ${isActive ? 'ds-btn-primary' : 'ds-btn-neutral-hover'} ds-btn-sm py-1 px-2.5 text-[11.5px]" data-preset-idx="${idx}">
          <span class="w-2.5 h-2.5 rounded-full inline-block border border-white/50" style="background:${p.brandPrimary}"></span>
          ${escapeHtml(p.name)}
        </button>`;
      }).join('');
    }

    const swatches = [
      { name: 'Primary', cssVar: '--ds-brand-primary', val: currentTokens.brandPrimary || '#009b4d' },
      { name: 'Primary Hover', cssVar: '--ds-brand-primary-hover', val: currentTokens.brandPrimaryHover || '#007a3d' },
      { name: 'Anchor Navy', cssVar: '--ds-brand-navy', val: currentTokens.brandNavy || '#0d2847' },
      { name: 'Accent', cssVar: '--ds-accent-blue', val: currentTokens.accentBlue || '#2563eb' },
      { name: 'Page Background', cssVar: '--ds-bg-page', val: currentTokens.bgPage || '#f8fafc', border: true },
      { name: 'Surface', cssVar: '--ds-bg-surface', val: currentTokens.bgSurface || '#ffffff', border: true },
      { name: 'Border', cssVar: '--ds-border-default', val: currentTokens.borderDefault || '#e2e8f0', border: true },
      { name: 'Text', cssVar: '--ds-text-main', val: currentTokens.textMain || '#0f172a' },
      { name: 'Success', cssVar: '--ds-state-success', val: currentTokens.stateSuccess || '#16a34a' },
      { name: 'Warning', cssVar: '--ds-state-warning', val: currentTokens.stateWarning || '#d97706' },
      { name: 'Danger', cssVar: '--ds-state-danger', val: currentTokens.stateDanger || '#dc2626' },
      { name: 'Info', cssVar: '--ds-state-info', val: currentTokens.stateInfo || '#0284c7' }
    ];

    const swatchesEl = document.getElementById('tokenSwatchesGrid');
    if (swatchesEl) {
      swatchesEl.innerHTML = swatches.map((s) => `
        <button type="button" class="ds-card ds-card-interactive overflow-hidden text-left group rounded-xl" data-copy-var="var(${s.cssVar})" title="Copy var(${s.cssVar})">
          <div class="h-6 w-full ${s.border ? 'border-b border-slate-200' : ''}" style="background:${escapeHtml(s.val)};"></div>
          <div class="px-2.5 py-2 flex items-center justify-between gap-1.5">
            <span class="text-[11px] font-bold text-slate-900 truncate">${escapeHtml(s.name)}</span>
            <span class="text-[10px] font-mono text-slate-400 shrink-0">${escapeHtml(s.val)}</span>
          </div>
        </button>
      `).join('');
    }

    renderLivePreview();

    const typoEl = document.getElementById('typographyScaleList');
    if (typoEl) {
      const bodyFont = currentTokens.fontFamily || SYSTEM_FONT;
      const headingFont = resolveHeadingFont(currentTokens);
      const lineH = currentTokens.lineHeightBase || '1.5';
      const tracking = currentTokens.letterSpacingHeading || '-0.02em';
      const scales = computeTypographyScale(currentTokens.fontBase, lineH);

      typoEl.innerHTML = scales.map((s) => `
        <button type="button" data-copy-var="var(${s.varName})" title="Click to copy var(${s.varName})" class="w-full text-left py-2 hover:bg-slate-50/70 px-1 rounded flex items-center justify-between gap-3 transition cursor-pointer">
          <span class="truncate" style="
            font-family:${escapeHtml(s.isHeading ? headingFont : bodyFont)};
            font-size:${escapeHtml(s.px)};
            font-weight:${s.weight};
            line-height:${escapeHtml(s.linePx)};
            letter-spacing:${escapeHtml(s.isHeading ? tracking : s.uppercase ? '0.05em' : '0em')};
            text-transform:${s.uppercase ? 'uppercase' : 'none'};
            color:${s.isHeading ? 'var(--ds-brand-navy)' : '#334155'};
          ">${escapeHtml(s.label)}</span>
          <span class="text-[11px] font-medium text-slate-500 shrink-0">${escapeHtml(s.px)} / ${escapeHtml(s.linePx)} · ${escapeHtml(s.weightLabel)}</span>
        </button>
      `).join('');
    }

    const spaceEl = document.getElementById('spacingScaleList');
    if (spaceEl) {
      const mul = currentTokens.density === 'compact' ? 0.75 : currentTokens.density === 'comfortable' ? 1.25 : 1;
      const spaces = [
        { token: 'space-1', px: Math.round(4 * mul), box: 6 },
        { token: 'space-2', px: Math.round(8 * mul), box: 10 },
        { token: 'space-3', px: Math.round(12 * mul), box: 14 },
        { token: 'space-4', px: Math.round(16 * mul), box: 18 },
        { token: 'space-5', px: Math.round(24 * mul), box: 24 },
        { token: 'space-6', px: Math.round(32 * mul), box: 30 },
        { token: 'space-7', px: Math.round(48 * mul), box: 36 }
      ];
      spaceEl.innerHTML = `
        <div class="grid grid-cols-7 gap-1.5 items-end pt-1">
          ${spaces.map((sp) => `
            <button type="button" data-copy-var="var(--ds-${sp.token})" title="Click to copy var(--ds-${sp.token})" class="flex flex-col items-center gap-1.5 py-1.5 rounded-lg hover:bg-slate-50 transition cursor-pointer">
              <div class="h-10 flex items-end justify-center">
                <span class="rounded bg-emerald-200/80 border border-emerald-300/70 block" style="width:${sp.box}px;height:${sp.box}px;"></span>
              </div>
              <div class="text-center leading-tight">
                <div class="text-[11px] font-bold text-[var(--ds-brand-navy)]">${sp.px}px</div>
                <div class="text-[10px] text-slate-400 font-mono">${sp.token}</div>
              </div>
            </button>
          `).join('')}
        </div>
      `;
    }
  }

  function buildExportCss() {
    const t = { ...defaultTokens, ...currentTokens };
    const basePx = parseFloat(t.fontBase || '14px') || 14;
    return `:root {
  --ds-brand-primary: ${t.brandPrimary};
  --ds-brand-primary-hover: ${t.brandPrimaryHover};
  --ds-brand-primary-light: ${t.brandPrimaryLight || adjustHex(t.brandPrimary, 0.9, 255)};
  --ds-brand-primary-border: ${t.brandPrimaryBorder || adjustHex(t.brandPrimary, 0.65, 255)};
  --ds-brand-navy: ${t.brandNavy};
  --ds-brand-navy-subtle: ${t.brandNavySubtle || '#eaf0f6'};
  --ds-accent-blue: ${t.accentBlue};
  --ds-border-focus: ${t.borderFocus || t.brandPrimary};
  --ds-bg-page: ${t.bgPage || '#f8fafc'};
  --ds-bg-surface: ${t.bgSurface || '#ffffff'};
  --ds-bg-subtle: ${t.bgSubtle || '#f1f5f9'};
  --ds-border-default: ${t.borderDefault || '#e2e8f0'};
  --ds-text-main: ${t.textMain || '#0f172a'};
  --ds-text-muted: ${t.textMuted || '#64748b'};
  --ds-state-success: ${t.stateSuccess || '#16a34a'};
  --ds-state-warning: ${t.stateWarning || '#d97706'};
  --ds-state-danger: ${t.stateDanger || '#dc2626'};
  --ds-state-info: ${t.stateInfo || '#0284c7'};
  --ds-font-family: ${t.fontFamily || SYSTEM_FONT};
  --ds-font-heading: ${resolveHeadingFont(t)};
  --ds-font-mono: ${t.fontMono || 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace'};
  --ds-font-size-xs: ${Math.round(basePx * 0.785)}px;
  --ds-font-size-sm: ${Number((basePx * 0.89).toFixed(1))}px;
  --ds-font-size-base: ${t.fontBase || '14px'};
  --ds-font-size-md: ${Math.round(basePx * 1.14)}px;
  --ds-font-size-lg: ${Math.round(basePx * 1.285)}px;
  --ds-font-size-xl: ${Math.round(basePx * 1.57)}px;
  --ds-font-size-2xl: ${Math.round(basePx * 2)}px;
  --ds-line-height-base: ${t.lineHeightBase || '1.5'};
  --ds-letter-spacing-heading: ${t.letterSpacingHeading || '-0.02em'};
  --ds-radius-md: ${t.radiusMd || '8px'};
  --ds-radius-lg: ${t.radiusLg || '12px'};
  --ds-shadow-card: ${resolveShadowCss(t.shadowStyle)};
}`;
  }

  function downloadTokensJson() {
    const t = { ...defaultTokens, ...currentTokens };
    const payload = {
      $schema: 'https://tr.designtokens.org/format/',
      meta: { scope: selectedTargetId, name: t.presetName || 'Custom Theme' },
      color: {
        brand: {
          primary: { $type: 'color', $value: t.brandPrimary },
          primaryHover: { $type: 'color', $value: t.brandPrimaryHover },
          navy: { $type: 'color', $value: t.brandNavy },
          navySubtle: { $type: 'color', $value: t.brandNavySubtle },
          accentBlue: { $type: 'color', $value: t.accentBlue },
          borderFocus: { $type: 'color', $value: t.borderFocus }
        },
        surface: {
          page: { $type: 'color', $value: t.bgPage },
          card: { $type: 'color', $value: t.bgSurface },
          subtle: { $type: 'color', $value: t.bgSubtle },
          border: { $type: 'color', $value: t.borderDefault }
        },
        text: {
          main: { $type: 'color', $value: t.textMain },
          muted: { $type: 'color', $value: t.textMuted }
        },
        state: {
          success: { $type: 'color', $value: t.stateSuccess },
          warning: { $type: 'color', $value: t.stateWarning },
          danger: { $type: 'color', $value: t.stateDanger },
          info: { $type: 'color', $value: t.stateInfo }
        }
      },
      typography: {
        fontFamily: { $type: 'fontFamily', $value: t.fontFamily },
        fontHeading: { $type: 'fontFamily', $value: resolveHeadingFont(t) },
        fontMono: { $type: 'fontFamily', $value: t.fontMono || 'ui-monospace, monospace' },
        fontSizeBase: { $type: 'dimension', $value: t.fontBase },
        lineHeightBase: { $type: 'number', $value: Number(t.lineHeightBase || 1.5) },
        letterSpacingHeading: { $type: 'dimension', $value: t.letterSpacingHeading || '-0.02em' }
      },
      dimension: {
        radiusMd: { $type: 'dimension', $value: t.radiusMd },
        radiusLg: { $type: 'dimension', $value: t.radiusLg }
      },
      layout: {
        shadowStyle: { $type: 'string', $value: t.shadowStyle },
        density: { $type: 'string', $value: t.density }
      }
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${selectedTargetId === 'global' ? 'enterprise-global' : selectedTargetId}-tokens.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast('Downloaded W3C Design Tokens JSON.');
  }

  function applyTokenMutation(key, val, presetLabel = 'Custom Live Theme') {
    currentTokens[key] = val;
    if (key === 'brandPrimary') {
      currentTokens.brandPrimaryHover = adjustHex(val, 0.2, 0);
      currentTokens.brandPrimaryLight = adjustHex(val, 0.9, 255);
      currentTokens.brandPrimaryBorder = adjustHex(val, 0.65, 255);
      if (!currentTokens.borderFocus || currentTokens.borderFocus === currentTokens._prevPrimary) {
        currentTokens.borderFocus = val;
      }
      currentTokens._prevPrimary = val;
    }
    currentTokens.presetName = presetLabel;
    applyTokensToDom(currentTokens);
    renderTokensPage();
  }

  const searchableRegistry = new Map();
  let openSearchSelectMenu = null;

  function closeAllSearchSelects(exceptSelect = null) {
    searchableRegistry.forEach((entry, sel) => {
      if (sel !== exceptSelect) {
        entry.menu.classList.add('hidden');
        entry.trigger.classList.remove('open');
        entry.trigger.setAttribute('aria-expanded', 'false');
      }
    });
    if (!exceptSelect) openSearchSelectMenu = null;
  }

  function positionSearchMenu(trigger, menu, minW = 200) {
    const rect = trigger.getBoundingClientRect();
    const width = Math.max(rect.width, minW);
    menu.style.width = `${Math.round(width)}px`;
    const estHeight = 290;
    const spaceBelow = window.innerHeight - rect.bottom;
    const top = spaceBelow < estHeight && rect.top > estHeight
      ? rect.top - estHeight - 6
      : rect.bottom + 5;
    const left = Math.max(8, Math.min(window.innerWidth - width - 8, rect.left));
    menu.style.top = `${Math.round(top)}px`;
    menu.style.left = `${Math.round(left)}px`;
  }

  function renderSearchSelectOptions(selectEl, query = '') {
    const entry = searchableRegistry.get(selectEl);
    if (!entry) return;
    const q = query.toLowerCase().trim();
    const opts = Array.from(selectEl.options);
    const filtered = opts.filter((o) => {
      if (!q) return true;
      const grp = o.dataset.group || '';
      return `${o.textContent} ${grp} ${o.value}`.toLowerCase().includes(q);
    });

    if (filtered.length === 0) {
      entry.list.innerHTML = `<div class="px-3 py-4 text-center text-xs text-slate-400">No matches for "${escapeHtml(query)}"</div>`;
      return;
    }

    entry.list.innerHTML = filtered.map((o) => {
      const selected = o.value === selectEl.value;
      const isFont = o.dataset.isFont === '1';
      const grp = o.dataset.group || '';
      return `
        <button type="button" class="ds-search-select-item ${selected ? 'selected' : ''}" data-val="${escapeHtml(o.value)}">
          <span class="truncate" style="${isFont ? `font-family:${escapeHtml(o.value)};` : ''}">${escapeHtml(o.textContent)}</span>
          ${grp ? `<span class="text-[10px] font-mono text-slate-400 shrink-0">${escapeHtml(grp)}</span>` : ''}
        </button>
      `;
    }).join('');
  }

  function syncSearchableSelect(selectEl) {
    const entry = searchableRegistry.get(selectEl);
    if (!entry) return;
    const activeOpt = Array.from(selectEl.options).find((o) => o.value === selectEl.value) || selectEl.options[0];
    if (activeOpt) {
      entry.labelSpan.textContent = activeOpt.textContent;
      entry.labelSpan.style.fontFamily = activeOpt.dataset.isFont === '1' ? activeOpt.value : '';
    }
  }

  function syncAllSearchableSelects() {
    searchableRegistry.forEach((_, sel) => syncSearchableSelect(sel));
  }

  function enhanceSearchableSelect(selectEl) {
    if (!selectEl || searchableRegistry.has(selectEl)) return;

    selectEl.classList.add('sr-only');
    selectEl.tabIndex = -1;
    selectEl.setAttribute('aria-hidden', 'true');

    const wrap = document.createElement('div');
    wrap.className = 'ds-search-select';
    if (selectEl.dataset.minWidth) {
      wrap.style.minWidth = `${Number(selectEl.dataset.minWidth)}px`;
    }

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'ds-search-select-trigger';
    trigger.setAttribute('aria-haspopup', 'listbox');
    trigger.setAttribute('aria-expanded', 'false');

    const labelSpan = document.createElement('span');
    labelSpan.className = 'truncate';
    const chevron = document.createElement('span');
    chevron.className = 'text-slate-400 shrink-0';
    chevron.innerHTML = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>`;
    trigger.appendChild(labelSpan);
    trigger.appendChild(chevron);

    const menu = document.createElement('div');
    menu.className = 'ds-search-select-menu hidden';
    menu.setAttribute('role', 'listbox');

    const searchWrap = document.createElement('div');
    searchWrap.className = 'ds-search-select-search-wrap';
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.className = 'ds-search-select-input';
    searchInput.placeholder = selectEl.dataset.searchPlaceholder || 'Search options...';
    searchWrap.appendChild(searchInput);

    const list = document.createElement('div');
    list.className = 'ds-search-select-list';

    menu.appendChild(searchWrap);
    menu.appendChild(list);
    wrap.appendChild(trigger);
    document.body.appendChild(menu);

    selectEl.parentNode.insertBefore(wrap, selectEl.nextSibling);
    searchableRegistry.set(selectEl, { wrap, trigger, labelSpan, menu, searchInput, list });
    syncSearchableSelect(selectEl);

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = menu.classList.contains('hidden');
      closeAllSearchSelects(willOpen ? selectEl : null);
      if (!willOpen) return;
      searchInput.value = '';
      renderSearchSelectOptions(selectEl, '');
      menu.classList.remove('hidden');
      trigger.classList.add('open');
      trigger.setAttribute('aria-expanded', 'true');
      positionSearchMenu(trigger, menu, Number(selectEl.dataset.minWidth || 200));
      openSearchSelectMenu = { selectEl, trigger, menu };
      setTimeout(() => searchInput.focus(), 10);
    });

    menu.addEventListener('click', (e) => {
      e.stopPropagation();
      const item = e.target.closest('[data-val]');
      if (!item) return;
      selectEl.value = item.dataset.val;
      syncSearchableSelect(selectEl);
      closeAllSearchSelects();
      selectEl.dispatchEvent(new Event('change', { bubbles: true }));
    });

    searchInput.addEventListener('input', () => {
      renderSearchSelectOptions(selectEl, searchInput.value);
    });

    searchInput.addEventListener('keydown', (e) => {
      const items = Array.from(list.querySelectorAll('[data-val]'));
      if (e.key === 'Escape') {
        closeAllSearchSelects();
        trigger.focus();
        return;
      }
      if (e.key === 'Enter' && items.length > 0) {
        e.preventDefault();
        const highlighted = list.querySelector('.ds-search-select-item.highlighted') || items[0];
        highlighted.click();
        return;
      }
      if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && items.length > 0) {
        e.preventDefault();
        let idx = items.findIndex((el) => el.classList.contains('highlighted'));
        items.forEach((el) => el.classList.remove('highlighted'));
        idx = e.key === 'ArrowDown'
          ? (idx + 1) % items.length
          : (idx <= 0 ? items.length - 1 : idx - 1);
        items[idx].classList.add('highlighted');
        items[idx].scrollIntoView({ block: 'nearest' });
      }
    });

    const mo = new MutationObserver(() => syncSearchableSelect(selectEl));
    mo.observe(selectEl, { childList: true });
    selectEl.addEventListener('change', () => syncSearchableSelect(selectEl));
  }

  function enhanceAllDropdowns() {
    document.querySelectorAll('main select.ds-select').forEach(enhanceSearchableSelect);
    document.addEventListener('click', (e) => {
      if (openSearchSelectMenu && !e.target.closest('.ds-search-select-menu') && !e.target.closest('.ds-search-select-trigger')) {
        closeAllSearchSelects();
      }
    });
    window.addEventListener('resize', () => closeAllSearchSelects());
    window.addEventListener('scroll', (e) => {
      if (e.target && e.target.closest && e.target.closest('.ds-search-select-menu')) return;
      closeAllSearchSelects();
    }, true);
  }

  function setEditorTab(tab) {
    activeEditorTab = tab;
    document.querySelectorAll('[data-token-tab]').forEach((b) => {
      const on = b.dataset.tokenTab === tab;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    document.getElementById('panelBrandStates')?.classList.toggle('hidden', tab !== 'brand');
    document.getElementById('panelSurfacesText')?.classList.toggle('hidden', tab !== 'surfaces');
    document.getElementById('panelShapeDensity')?.classList.toggle('hidden', tab !== 'shape');
  }

  function wireEvents() {
    document.querySelectorAll('[data-token-tab]').forEach((btn) => {
      btn.addEventListener('click', () => setEditorTab(btn.dataset.tokenTab));
    });

    document.getElementById('presetsImportBtn')?.addEventListener('click', (e) => {
      if (typeof window.DSLayout?.toggleDropdown === 'function') {
        window.DSLayout.toggleDropdown('dd-presets-import', e);
      } else {
        e.stopPropagation();
        document.getElementById('dd-presets-import')?.classList.toggle('hidden');
      }
    });

    document.getElementById('previewModeDesktopBtn')?.addEventListener('click', () => {
      previewMode = 'desktop';
      renderLivePreview();
    });

    document.getElementById('previewModeMobileBtn')?.addEventListener('click', () => {
      previewMode = 'mobile';
      renderLivePreview();
    });

    document.getElementById('copyAllColorsBtn')?.addEventListener('click', () => {
      const t = { ...defaultTokens, ...currentTokens };
      const colorCss = `:root {\n  --ds-brand-primary: ${t.brandPrimary};\n  --ds-brand-primary-hover: ${t.brandPrimaryHover};\n  --ds-brand-navy: ${t.brandNavy};\n  --ds-accent-blue: ${t.accentBlue};\n  --ds-bg-page: ${t.bgPage};\n  --ds-bg-surface: ${t.bgSurface};\n  --ds-border-default: ${t.borderDefault};\n  --ds-text-main: ${t.textMain};\n  --ds-state-success: ${t.stateSuccess};\n  --ds-state-warning: ${t.stateWarning};\n  --ds-state-danger: ${t.stateDanger};\n  --ds-state-info: ${t.stateInfo};\n}`;
      copyText(colorCss, 'Copied all 12 semantic color CSS variables!');
    });

    document.getElementById('spacingScaleList')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-copy-var]');
      if (!btn) return;
      copyText(btn.dataset.copyVar, `Copied ${btn.dataset.copyVar}`);
    });

    document.getElementById('themePresetsRow')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-preset-idx]');
      if (!btn) return;
      const p = THEME_PRESETS[Number(btn.dataset.presetIdx)];
      if (!p) return;
      currentTokens = {
        ...defaultTokens,
        ...p,
        brandPrimaryLight: adjustHex(p.brandPrimary, 0.9, 255),
        brandPrimaryBorder: adjustHex(p.brandPrimary, 0.65, 255),
        presetName: p.name
      };
      applyTokensToDom(currentTokens);
      syncInputs(currentTokens);
      renderTokensPage();
      toast(`Previewing "${p.name}". Click Save to persist.`);
    });

    document.getElementById('applyLightSurfaceBtn')?.addEventListener('click', () => {
      currentTokens = { ...currentTokens, ...LIGHT_SURFACES, presetName: 'Custom Light Theme' };
      applyTokensToDom(currentTokens);
      syncInputs(currentTokens);
      renderTokensPage();
      toast('Applied crisp Light surface palette.');
    });

    document.getElementById('applyDarkSurfaceBtn')?.addEventListener('click', () => {
      currentTokens = { ...currentTokens, ...DARK_SURFACES, presetName: 'Custom Dark Theme' };
      applyTokensToDom(currentTokens);
      syncInputs(currentTokens);
      renderTokensPage();
      toast('Applied Dark Slate surface palette (check Live Preview).');
    });

    document.getElementById('tokenSwatchesGrid')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-copy-var]');
      if (!btn) return;
      copyText(btn.dataset.copyVar, `Copied ${btn.dataset.copyVar}`);
    });

    document.getElementById('typographyScaleList')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-copy-var]');
      if (!btn) return;
      copyText(btn.dataset.copyVar, `Copied ${btn.dataset.copyVar}`);
    });

    document.getElementById('targetScopeSelect')?.addEventListener('change', async (e) => {
      selectedTargetId = e.target.value || 'global';
      let targetProject = selectedTargetId === 'global'
        ? null
        : projects.find((p) => p.id === selectedTargetId);
      if (targetProject) {
        try {
          const fresh = await api.getProject(targetProject.id);
          if (fresh?.project) {
            const pIdx = projects.findIndex((p) => p.id === targetProject.id);
            if (pIdx !== -1) projects[pIdx] = { ...projects[pIdx], ...fresh.project };
            targetProject = projects[pIdx] || fresh.project;
          }
        } catch {
          // use cached project entry
        }
        const nextUrl = `${window.location.pathname}?project=${encodeURIComponent(targetProject.name)}&tenant=${encodeURIComponent(targetProject.id)}`;
        window.history.replaceState(null, '', nextUrl);
      } else {
        window.history.replaceState(null, '', window.location.pathname);
      }
      currentTokens = buildScopeTokens(targetProject);
      currentTokens._prevPrimary = currentTokens.brandPrimary;
      applyTokensToDom(currentTokens);
      syncInputs(currentTokens);
      updateActionLabels();
      renderTokensPage();
      toast(targetProject ? `Loaded theme for "${targetProject.name}".` : 'Switched to Global Design System tokens.');
    });

    document.getElementById('importTenantSelect')?.addEventListener('change', (e) => {
      const sourceId = e.target.value;
      if (!sourceId) return;
      const sourceProject = sourceId === 'global'
        ? null
        : projects.find((p) => p.id === sourceId);
      const imported = buildScopeTokens(sourceProject);
      const sourceName = sourceProject ? sourceProject.name : 'Global Design System';
      currentTokens = {
        ...currentTokens,
        ...imported,
        presetName: `Imported: ${sourceName}`
      };
      applyTokensToDom(currentTokens);
      syncInputs(currentTokens);
      renderTokensPage();
      e.target.value = '';
      toast(`Imported all tokens from "${sourceName}". Click Save to persist.`);
    });

    COLOR_FIELD_BINDINGS.forEach(([colorId, textId, key]) => {
      const c = document.getElementById(colorId);
      const t = document.getElementById(textId);
      c?.addEventListener('input', (e) => {
        if (t) t.value = e.target.value;
        applyTokenMutation(key, e.target.value);
      });
      t?.addEventListener('change', (e) => {
        const val = e.target.value.trim();
        if (!val) return;
        if (c && /^#[0-9a-fA-F]{6}$/.test(val)) c.value = val;
        applyTokenMutation(key, val);
      });
    });

    SELECT_FIELD_BINDINGS.forEach(([id, key]) => {
      document.getElementById(id)?.addEventListener('change', (e) => {
        applyTokenMutation(key, e.target.value);
      });
    });

    document.getElementById('exportCssBtn')?.addEventListener('click', () => {
      copyText(buildExportCss(), 'Copied full :root CSS variables block!');
    });

    document.getElementById('exportJsonBtn')?.addEventListener('click', downloadTokensJson);

    document.getElementById('saveTokensBtn')?.addEventListener('click', async () => {
      const btn = document.getElementById('saveTokensBtn');
      if (btn) btn.disabled = true;
      try {
        const payload = { ...currentTokens };
        delete payload._prevPrimary;
        if (selectedTargetId === 'global') {
          const res = await api.saveTokens(payload);
          globalTokens = { ...(res?.tokens || payload) };
          currentTokens = { ...defaultTokens, ...globalTokens };
          toast('Global semantic tokens saved to backend!', 'success');
        } else {
          const idx = projects.findIndex((p) => p.id === selectedTargetId);
          if (idx === -1) throw new Error('Selected tenant project not found.');
          const themePayload = { ...payload };
          delete themePayload.presetName;
          const res = await api.updateProject(selectedTargetId, { theme: themePayload });
          projects[idx] = { ...projects[idx], ...(res?.project || {}), theme: themePayload };
          currentTokens.presetName = `${projects[idx].name} Theme`;
          populateTenantDropdowns();
          const openedOrRefreshed = openOrRefreshTenantPage(projects[idx]);
          toast(
            openedOrRefreshed
              ? `Saved tokens to "${projects[idx].name}" & opened/refreshed live app!`
              : `Saved tokens to "${projects[idx].name}" (allow popups to auto-open :3100/${projects[idx].slug}).`,
            'success'
          );
        }
        renderTokensPage();
      } catch (err) {
        toast(err.message || 'Failed to save theme tokens.', 'error');
      } finally {
        if (btn) btn.disabled = false;
      }
    });

    document.getElementById('resetTokensBtn')?.addEventListener('click', async () => {
      if (selectedTargetId === 'global') {
        const res = await api.resetTokens();
        globalTokens = { ...defaultTokens, ...res.tokens };
        currentTokens = { ...globalTokens };
        applyTokensToDom(currentTokens);
        syncInputs(currentTokens);
        populateTenantDropdowns();
        renderTokensPage();
        toast('Global tokens restored to Enterprise defaults.');
      } else {
        const targetProject = projects.find((p) => p.id === selectedTargetId);
        currentTokens = {
          ...defaultTokens,
          ...globalTokens,
          presetName: targetProject ? `${targetProject.name} (Global Reset)` : 'Enterprise Default'
        };
        applyTokensToDom(currentTokens);
        syncInputs(currentTokens);
        renderTokensPage();
        toast('Loaded Global defaults into template. Click Save to apply to tenant.');
      }
    });
  }

  document.addEventListener('DOMContentLoaded', async () => {
    const [{ tokens }, tokenMeta, projectsRes] = await Promise.all([
      initSharedLayout(),
      api.getTokens(),
      api.getProjects()
    ]);
    defaultTokens = tokenMeta?.defaults || tokens || {};
    globalTokens = { ...defaultTokens, ...(tokenMeta?.tokens || tokens || {}) };
    projects = Array.isArray(projectsRes?.projects) ? projectsRes.projects : [];

    const params = new URLSearchParams(window.location.search);
    const findProjectMatch = (query) => {
      const q = String(query || '').trim();
      if (!q) return null;
      const lower = q.toLowerCase();
      return projects.find((p) =>
        p.id === q ||
        p.slug === q ||
        p.name === q ||
        String(p.name || '').trim().toLowerCase() === lower ||
        String(p.slug || '').trim().toLowerCase() === lower
      ) || null;
    };

    const urlMatch =
      findProjectMatch(params.get('tenant')) ||
      findProjectMatch(params.get('project')) ||
      findProjectMatch(params.get('name'));

    if (urlMatch) {
      selectedTargetId = urlMatch.id;
      try {
        const fresh = await api.getProject(urlMatch.id);
        if (fresh?.project) {
          const pIdx = projects.findIndex((p) => p.id === urlMatch.id);
          if (pIdx !== -1) projects[pIdx] = { ...projects[pIdx], ...fresh.project };
        }
      } catch {
        // use entry from getProjects()
      }
    }

    const activeProject = selectedTargetId === 'global'
      ? null
      : projects.find((p) => p.id === selectedTargetId);
    currentTokens = buildScopeTokens(activeProject);
    currentTokens._prevPrimary = currentTokens.brandPrimary;
    populateFontSelects();
    applyTokensToDom(currentTokens);
    populateTenantDropdowns();
    syncInputs(currentTokens);
    enhanceAllDropdowns();
    renderTokensPage();
    wireEvents();

    const requestedTab = params.get('tab');
    if (['brand', 'surfaces', 'shape'].includes(requestedTab)) {
      setEditorTab(requestedTab);
    }
  });
})();
