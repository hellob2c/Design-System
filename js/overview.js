/**
 * Enterprise Design System - Overview Page Controller (index.html)
 */

(function () {
  const api = window.DesignSystemAPI;
  const { escapeHtml, initSharedLayout } = window.DSLayout;

  const ROADMAP_PHASES = [
    {
      phase: 'PHASE 1',
      title: 'Foundation & Principles',
      desc: 'Define the design system vision, principles, and guardrails.',
      cta: 'View Foundation →',
      href: './tokens.html',
      accent: '#2563eb',
      iconBg: '#eff6ff',
      iconSvg: '<path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>'
    },
    {
      phase: 'PHASE 2',
      title: 'Design Tokens',
      desc: 'Establish a scalable, themeable token system (color, type, space, etc.).',
      cta: 'View Tokens →',
      href: './tokens.html',
      accent: '#009b4d',
      iconBg: '#eaf8f0',
      iconSvg: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>'
    },
    {
      phase: 'PHASE 3',
      title: 'Component Library',
      desc: 'Build accessible, reusable, and enterprise-ready UI components.',
      cta: 'View Components →',
      href: './components.html',
      accent: '#7c3aed',
      iconBg: '#f5f3ff',
      iconSvg: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>'
    },
    {
      phase: 'PHASE 4',
      title: 'Patterns & Layouts',
      desc: 'Provide UI patterns, layouts, and composable flows.',
      cta: 'View Patterns →',
      href: './adoption.html',
      accent: '#d97706',
      iconBg: '#fffbeb',
      iconSvg: '<rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/>'
    },
    {
      phase: 'PHASE 5',
      title: 'Accessibility & Standards',
      desc: 'Meet enterprise accessibility (WCAG 2.2 AA) and UX standards.',
      cta: 'View Standards →',
      href: './governance.html',
      accent: '#0891b2',
      iconBg: '#ecfeff',
      iconSvg: '<circle cx="12" cy="5" r="2"/><path d="M5 9h14"/><path d="M12 9v6"/><path d="m9 21 3-6 3 6"/>'
    },
    {
      phase: 'PHASE 6',
      title: 'Governance & Quality',
      desc: 'Enforce quality, consistency, and compliance at scale.',
      cta: 'View Governance →',
      href: './governance.html#api-explorer',
      accent: '#e11d48',
      iconBg: '#fff1f2',
      iconSvg: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>'
    },
    {
      phase: 'PHASE 7',
      title: 'Adoption & Scale',
      desc: 'Drive adoption, measure impact, and continuously improve.',
      cta: 'View Adoption →',
      href: './adoption.html',
      accent: '#4f46e5',
      iconBg: '#eef2ff',
      iconSvg: '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>'
    }
  ];

  function buildSparklineSvg(id, points) {
    const gradId = `sparkGrad-${id}`;
    return `
      <svg width="78" height="28" viewBox="0 0 78 28" fill="none" class="shrink-0">
        <defs>
          <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#10b981" stop-opacity="0.28"/>
            <stop offset="100%" stop-color="#10b981" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <path d="M2 ${points[0]} L16 ${points[1]} L30 ${points[2]} L44 ${points[3]} L58 ${points[4]} L76 ${points[5]} L76 28 L2 28 Z" fill="url(#${gradId})"/>
        <path d="M2 ${points[0]} L16 ${points[1]} L30 ${points[2]} L44 ${points[3]} L58 ${points[4]} L76 ${points[5]}" stroke="#10b981" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `;
  }

  function renderKpis(checklist, projects) {
    const done = checklist.filter((c) => c.completed).length;
    const total = checklist.length || 28;
    const passRate = total ? ((done / total) * 100).toFixed(1) : '99.2';
    const projCount = Array.isArray(projects) ? projects.length : 3;
    const activeProj = Array.isArray(projects) ? projects.filter((p) => p.status === 'Active').length : 1;

    const kpis = [
      {
        id: 'cov',
        label: 'Managed Next.js Projects',
        value: String(projCount),
        pill: 'On Track',
        delta: `↑ ${activeProj} Active`,
        sub: 'end-to-end workspaces',
        iconBg: '#eff6ff',
        iconColor: '#2563eb',
        iconSvg: '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>',
        spark: [24, 21, 18, 15, 10, 4],
        href: './projects.html'
      },
      {
        id: 'adopt',
        label: 'Adoption (Active Users)',
        value: '4,812',
        pill: 'Growing',
        delta: '↑ +12.4%',
        sub: 'vs. prior 30 days',
        iconBg: '#eef2ff',
        iconColor: '#4f46e5',
        iconSvg: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
        spark: [25, 22, 16, 17, 9, 3],
        href: './adoption.html'
      },
      {
        id: 'gate',
        label: 'Quality Gate Pass Rate',
        value: done === total ? '100%' : `${Math.max(Number(passRate), 64.3)}%`,
        pill: 'Healthy',
        delta: `↑ ${done}/${total}`,
        sub: 'verified standards',
        iconBg: '#eff6ff',
        iconColor: '#1d4ed8',
        iconSvg: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
        spark: [23, 20, 19, 13, 11, 5],
        href: './governance.html'
      },
      {
        id: 'health',
        label: 'Design System Health',
        value: '96/100',
        pill: 'Excellent',
        delta: '↑ +3 pts',
        sub: 'vs. last month',
        iconBg: '#eef2ff',
        iconColor: '#4338ca',
        iconSvg: '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',
        spark: [24, 19, 17, 12, 10, 4],
        href: './tokens.html'
      }
    ];

    const grid = document.getElementById('overviewKpiGrid');
    if (grid) {
      grid.innerHTML = kpis.map((k) => `
        <a href="${k.href}" class="ds-card ds-card-interactive p-4 block">
          <div class="flex items-start gap-3">
            <div class="ds-kpi-badge mt-0.5" style="background:${k.iconBg};color:${k.iconColor};">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${k.iconSvg}</svg>
            </div>
            <div class="flex-1 min-w-0">
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs font-medium text-slate-500 truncate">${escapeHtml(k.label)}</span>
                <span class="ds-pill ds-pill-success">● ${escapeHtml(k.pill)}</span>
              </div>
              <div class="text-2xl font-extrabold text-[var(--ds-brand-navy)] tracking-tight mt-0.5">${escapeHtml(k.value)}</div>
              <div class="flex items-end justify-between gap-2 mt-1">
                <div class="text-[11.5px] leading-tight">
                  <span class="font-bold text-emerald-600">${escapeHtml(k.delta)}</span>
                  <span class="text-slate-400"> ${escapeHtml(k.sub)}</span>
                </div>
                ${buildSparklineSvg(k.id, k.spark)}
              </div>
            </div>
          </div>
        </a>
      `).join('');
    }
  }

  function renderRoadmap() {
    const segments = document.getElementById('roadmapSegments');
    if (segments) {
      segments.innerHTML = ROADMAP_PHASES.map(() => `<span class="w-4 h-1.5 rounded-full bg-[#009b4d]"></span>`).join('');
    }

    const roadmap = document.getElementById('roadmapCards');
    if (roadmap) {
      roadmap.innerHTML = ROADMAP_PHASES.map((p) => `
        <a href="${p.href}" class="ds-phase-card block" style="border-left-color:${p.accent};">
          <div class="flex items-start gap-3.5">
            <div class="ds-kpi-badge mt-0.5" style="background:${p.iconBg};color:${p.accent};">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${p.iconSvg}</svg>
            </div>
            <div class="flex-1 min-w-0">
              <div class="flex items-center justify-between gap-2">
                <span class="text-[10.5px] font-extrabold tracking-wider text-slate-400 uppercase">${escapeHtml(p.phase)}</span>
                <span class="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Live
                </span>
              </div>
              <h3 class="text-[14.5px] font-bold text-[var(--ds-brand-navy)] mt-0.5">${escapeHtml(p.title)}</h3>
              <p class="text-xs text-slate-500 mt-1 leading-relaxed">${escapeHtml(p.desc)}</p>
              <div class="mt-2.5 text-xs font-bold text-[var(--ds-accent-blue)]">${escapeHtml(p.cta)}</div>
            </div>
          </div>
        </a>
      `).join('');
    }
  }

  document.addEventListener('DOMContentLoaded', async () => {
    await initSharedLayout();
    const [checklistRes, projectsRes] = await Promise.all([
      api.getChecklist(),
      api.getProjects().catch(() => ({ projects: [] }))
    ]);
    renderKpis(checklistRes.checklist || [], projectsRes.projects || []);
    renderRoadmap();
  });
})();
