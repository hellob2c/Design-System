/**
 * Enterprise Design System - Component Catalog & Code Snippets
 */

window.DS_COMPONENTS_CATALOG = [
  {
    id: 'buttons',
    name: 'Action Buttons',
    phase: 'Phase 2.1',
    category: 'Atoms',
    description: 'Standardized action triggers featuring the signature Neutral-to-Brand hover micro-transition with SVG stroke inversion.',
    previewHtml: `
      <div class="flex flex-wrap items-center gap-3">
        <button type="button" class="ds-btn ds-btn-primary" onclick="window.DSApp.toast('Primary action triggered', 'success')">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
          Create Resource
        </button>
        <button type="button" class="ds-btn ds-btn-neutral-hover" onclick="window.DSApp.toast('Neutral-to-brand button clicked')">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/></svg>
          Inspect Details
        </button>
        <button type="button" class="ds-btn ds-btn-navy">Enterprise Navy</button>
        <button type="button" class="ds-btn ds-btn-ghost">Ghost Action</button>
        <button type="button" class="ds-btn ds-btn-danger">Revoke Access</button>
        <button type="button" class="ds-btn ds-btn-primary" disabled>Disabled</button>
      </div>
    `,
    tailwindCode: `<button class="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white bg-[var(--ds-brand-primary)] hover:bg-[var(--ds-brand-primary-hover)] transition">
  Create Resource
</button>`,
    tsxCode: `import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'neutral' | 'danger';
}

export function Button({ variant = 'primary', className = '', children, ...props }: ButtonProps) {
  const styles = variant === 'primary'
    ? 'bg-[var(--ds-brand-primary)] hover:bg-[var(--ds-brand-primary-hover)] text-white'
    : 'bg-white text-slate-700 border border-slate-300 hover:bg-[var(--ds-brand-primary)] hover:text-white';
  return <button className={\`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition \${styles} \${className}\`} {...props}>{children}</button>;
}`,
    cssCode: `.ds-btn-neutral-hover {
  background-color: var(--ds-bg-surface);
  color: var(--ds-text-secondary);
  border: 1px solid var(--ds-border-strong);
  transition: all var(--ds-transition-fast);
}
.ds-btn-neutral-hover:hover {
  background-color: var(--ds-brand-primary);
  border-color: var(--ds-brand-primary);
  color: var(--ds-text-inverse);
}`
  },
  {
    id: 'avatars',
    name: 'Two-Tier Fallback Avatars',
    phase: 'Phase 2.2',
    category: 'Atoms',
    description: 'Circular masked avatars with image-error resilience. If an image fails to load or is omitted, it automatically renders a styled initials badge.',
    previewHtml: `
      <div class="flex flex-wrap items-center gap-5">
        <div class="flex items-center gap-3">
          <div class="ds-avatar ds-avatar-lg" style="background:#eaf8f0;color:#009b4d;border-color:#bbf7d0;">
            <img src="./missing-avatar.jpg" alt="Aarav Sharma" onerror="this.remove()" />
            <span>AS</span>
          </div>
          <div>
            <div class="text-sm font-semibold text-slate-900">Aarav Sharma</div>
            <div class="text-xs text-slate-500">onerror fallback active</div>
          </div>
        </div>
        <div class="ds-avatar ds-avatar-md" style="background:#eff6ff;color:#2563eb;border-color:#bfdbfe;">ML</div>
        <div class="ds-avatar ds-avatar-sm" style="background:#fffbeb;color:#d97706;border-color:#fde68a;">JV</div>
      </div>
    `,
    tailwindCode: `<div class="w-11 h-11 rounded-full overflow-hidden inline-flex items-center justify-center font-bold text-sm border border-emerald-200 bg-emerald-50 text-emerald-700">
  <img src="/images/avatars/user.jpg" alt="User" class="w-full h-full object-cover" onerror="this.remove()" />
  <span>AS</span>
</div>`,
    tsxCode: `export function Avatar({ name, src }: { name: string; src?: string }) {
  const [failed, setFailed] = React.useState(false);
  const initials = name.trim().split(/\\s+/).map((p) => p[0]).join('').slice(0, 2).toUpperCase();
  return (
    <div className="w-10 h-10 rounded-full overflow-hidden inline-flex items-center justify-center font-bold text-xs bg-emerald-50 text-emerald-700 border border-emerald-200">
      {src && !failed ? <img src={src} alt={name} className="w-full h-full object-cover" onError={() => setFailed(true)} /> : <span>{initials}</span>}
    </div>
  );
}`,
    cssCode: `.ds-avatar {
  border-radius: var(--ds-radius-pill);
  overflow: hidden;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: var(--ds-font-weight-bold);
}`
  },
  {
    id: 'badges',
    name: 'Semantic Status Pills',
    phase: 'Phase 2.3',
    category: 'Atoms',
    description: 'Uniform 9999px pill badges for statuses, priority levels, and ERP categorization tags with 1px semantic borders.',
    previewHtml: `
      <div class="flex flex-wrap items-center gap-2.5">
        <span class="ds-pill ds-pill-success">● Active / Verified</span>
        <span class="ds-pill ds-pill-warning">● In Review / Pending</span>
        <span class="ds-pill ds-pill-danger">● Blocked / Critical</span>
        <span class="ds-pill ds-pill-info">● Integration Sync</span>
        <span class="ds-pill ds-pill-neutral">● Archived</span>
      </div>
    `,
    tailwindCode: `<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
  ● Active / Verified
</span>`,
    cssCode: `.ds-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 10px;
  border-radius: var(--ds-radius-pill);
  font-size: 12px;
  font-weight: var(--ds-font-weight-bold);
}`
  },
  {
    id: 'forms',
    name: 'Form Controls & Cascading Selects',
    phase: 'Phase 3.1 - 3.4',
    category: 'Forms',
    description: 'Accessible inputs with focus rings, validation states, toggle switches, and dependent cascading dropdowns where parent selection resets child options.',
    previewHtml: `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label class="block text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1.5">Department <span class="text-red-600">*</span></label>
          <select id="demoDeptSelect" class="ds-select" onchange="window.DSApp.updateDemoSubTeams(this.value)">
            <option value="Engineering">Engineering</option>
            <option value="Product">Product</option>
            <option value="Operations">Operations</option>
            <option value="Security">Security</option>
          </select>
        </div>
        <div>
          <label class="block text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1.5">Dependent Sub-Team</label>
          <select id="demoSubTeamSelect" class="ds-select">
            <option value="Design Systems">Design Systems</option>
            <option value="Frontend Infra">Frontend Infra</option>
            <option value="Platform API">Platform API</option>
          </select>
        </div>
        <div>
          <label class="block text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1.5">Validated Input</label>
          <input type="text" class="ds-input" placeholder="e.g. design.system@enterprise.io" />
        </div>
        <div class="flex items-end pb-2">
          <label class="inline-flex items-center gap-3 cursor-pointer">
            <span class="ds-switch">
              <input type="checkbox" checked onchange="window.DSApp.toast('Auto-sync toggled: ' + (this.checked ? 'ON' : 'OFF'))" />
              <span class="ds-switch-slider"></span>
            </span>
            <span class="text-sm font-medium text-slate-700">Live Backend Token Sync</span>
          </label>
        </div>
      </div>
    `,
    tailwindCode: `<select class="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm focus:border-[var(--ds-brand-primary)] focus:ring-2 focus:ring-emerald-500/20 outline-none">
  <option>Engineering</option>
  <option>Product</option>
</select>`,
    cssCode: `.ds-input:focus, .ds-select:focus {
  border-color: var(--ds-brand-primary);
  box-shadow: 0 0 0 3px rgba(0, 155, 77, 0.14);
}`
  },
  {
    id: 'kpis',
    name: 'KPI Cards & Floating Icon Badges',
    phase: 'Phase 5.2',
    category: 'Patterns',
    description: 'Dashboard metric cards featuring 36px rounded floating icon badges, trend pills, and tactile hover lift.',
    previewHtml: `
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div class="ds-card ds-card-interactive p-5">
          <div class="flex items-start justify-between">
            <div>
              <p class="text-xs font-semibold uppercase tracking-wider text-slate-500">Token Adoption</p>
              <p class="text-2xl font-extrabold text-slate-900 mt-1">96.4%</p>
            </div>
            <div class="ds-kpi-badge" style="background: var(--ds-brand-primary-light); color: var(--ds-brand-primary);">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>
            </div>
          </div>
          <div class="mt-3 flex items-center gap-2">
            <span class="ds-pill ds-pill-success">+4.2% MoM</span>
            <span class="text-xs text-slate-500">Across 14 micro-apps</span>
          </div>
        </div>
        <div class="ds-card ds-card-interactive p-5">
          <div class="flex items-start justify-between">
            <div>
              <p class="text-xs font-semibold uppercase tracking-wider text-slate-500">WCAG AA Score</p>
              <p class="text-2xl font-extrabold text-slate-900 mt-1">100%</p>
            </div>
            <div class="ds-kpi-badge" style="background: var(--ds-brand-navy-subtle); color: var(--ds-brand-navy);">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            </div>
          </div>
          <div class="mt-3 flex items-center gap-2">
            <span class="ds-pill ds-pill-info">Verified</span>
            <span class="text-xs text-slate-500">Zero contrast violations</span>
          </div>
        </div>
      </div>
    `,
    tailwindCode: `<div class="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:-translate-y-0.5 hover:shadow-md transition">
  <div class="flex items-start justify-between">
    <div>
      <p class="text-xs font-semibold uppercase text-slate-500">Token Adoption</p>
      <p class="text-2xl font-extrabold text-slate-900 mt-1">96.4%</p>
    </div>
    <div class="w-9 h-9 rounded-[10px] flex items-center justify-center bg-emerald-50 text-emerald-600">...</div>
  </div>
</div>`,
    cssCode: `.ds-kpi-badge {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}`
  },
  {
    id: 'overlays',
    name: 'Accessible Modals & Slide-in Drawers',
    phase: 'Phase 6.1 - 6.3',
    category: 'Overlays',
    description: 'Keyboard Escape dismissal, scroll-lock, backdrop blur, unsaved dirty-state guard, and split-pane master-detail drawer.',
    previewHtml: `
      <div class="flex flex-wrap items-center gap-3">
        <button type="button" class="ds-btn ds-btn-primary" onclick="window.DSApp.openRecordModal(null)">
          Open Create Modal (With Dirty Guard)
        </button>
        <button type="button" class="ds-btn ds-btn-neutral-hover" onclick="window.DSApp.openFirstDrawerDemo()">
          Open Master-Detail Drawer
        </button>
        <button type="button" class="ds-btn ds-btn-ghost" onclick="window.DSApp.toast('Sample toast notification!', 'success')">
          Trigger Toast
        </button>
      </div>
    `,
    tailwindCode: `<div class="fixed inset-0 bg-[#0d2847]/45 backdrop-blur-sm z-50 flex items-center justify-center p-4">
  <div class="bg-white rounded-2xl shadow-2xl w-full max-w-lg border border-slate-200 overflow-hidden">
    ...
  </div>
</div>`,
    cssCode: `.ds-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(13, 40, 71, 0.45);
  backdrop-filter: blur(4px);
  z-index: var(--ds-z-backdrop);
}`
  },
  {
    id: 'carousel',
    name: 'Carousels',
    category: 'Patterns',
    description: 'Categorized interactive carousels: Hero Banner, Card Slider, Testimonial Quote, Logo Marquee, and Thumbnail Gallery.',
    previewHtml: `
      <div class="space-y-2.5 w-full">
        <div class="flex flex-wrap gap-1">
          <span class="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[10px] font-bold">Hero &amp; Media</span>
          <span class="px-2 py-0.5 rounded bg-sky-50 text-sky-700 text-[10px] font-bold">Content &amp; Cards</span>
          <span class="px-2 py-0.5 rounded bg-violet-50 text-violet-700 text-[10px] font-bold">Social Proof</span>
          <span class="px-2 py-0.5 rounded bg-amber-50 text-amber-700 text-[10px] font-bold">Logos</span>
          <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px] font-bold">Gallery</span>
        </div>
        <div class="rounded-lg p-3 text-white flex items-center justify-between gap-2" style="background:linear-gradient(135deg,var(--ds-brand-navy),var(--ds-brand-primary));">
          <div>
            <div class="text-[10px] uppercase tracking-wider opacity-75">Hero Banner Slide 1/3</div>
            <div class="text-xs font-extrabold">Unified Multi-Tenant Tokens</div>
          </div>
          <div class="flex gap-1">
            <span class="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-[11px] font-bold">‹</span>
            <span class="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-[11px] font-bold">›</span>
          </div>
        </div>
        <div class="grid grid-cols-3 gap-1.5">
          <div class="p-1.5 rounded border border-emerald-500 bg-emerald-50/40 text-[10px] font-bold text-slate-800 truncate">1. Card Slider</div>
          <div class="p-1.5 rounded border border-slate-200 bg-white text-[10px] font-semibold text-slate-600 truncate">2. Testimonial</div>
          <div class="p-1.5 rounded border border-slate-200 bg-white text-[10px] font-semibold text-slate-600 truncate">3. Thumbnails</div>
        </div>
      </div>`,
    htmlCode: `import { Carousel } from '@enterprise/ds-ui';

// 1. Hero & Media
<Carousel variant="hero-banner" autoPlay />

// 2. Content & Cards
<Carousel variant="card-slider" />

// 3. Social Proof
<Carousel variant="testimonial" />

// 4. Logos & Partners
<Carousel variant="logo-marquee" />

// 5. Media Gallery
<Carousel variant="thumbnail-gallery" />`,
    cssCode: `/* Uses --ds-brand-navy, --ds-brand-primary, --ds-radius-lg, and --ds-radius-md */`
  }
];

window.DS_DEPARTMENT_TEAMS = {
  Engineering: ['Design Systems', 'Frontend Infra', 'Platform API', 'Developer Experience'],
  Product: ['Core Platform', 'Enterprise ERP', 'Analytics Studio', 'Mobile Suite'],
  Operations: ['Quality Assurance', 'Release Engineering', 'Customer Success'],
  Security: ['Governance', 'Identity & Access', 'Compliance Audit']
};

window.DS_ARCHITECTURES = [
  {
    id: 'layer-based',
    name: 'Layer-Based Architecture',
    badge: 'Classic Layered',
    summary: 'Uses common @enterprise/ds-ui & node_modules; organizes tenant files by technical layer.',
    treePreview: [
      '[COMMON] projects/node_modules + projects/shared/ds-ui (@enterprise/ds-ui)',
      '[TENANT] projects/tenants/<slug>/src/app/ (Tenant routes & globals.css)',
      '[TENANT] projects/tenants/<slug>/src/components/ (Tenant-only views)',
      '[TENANT] projects/tenants/<slug>/src/{hooks,services,types}/'
    ]
  },
  {
    id: 'feature-based',
    name: 'Feature-Based Architecture',
    badge: 'Domain Modular',
    summary: 'Uses common @enterprise/ds-ui & node_modules; isolates tenant domains in features/.',
    treePreview: [
      '[COMMON] projects/node_modules + projects/shared/ds-ui (@enterprise/ds-ui)',
      '[TENANT] projects/tenants/<slug>/src/app/ (Thin route shells)',
      '[TENANT] projects/tenants/<slug>/src/features/overview/{components,hooks,services,types}'
    ]
  },
  {
    id: 'hybrid',
    name: 'Hybrid Architecture',
    badge: 'Recommended',
    summary: 'Shared workspace core (@enterprise/ds-ui + runtime) + clean tenant feature modules.',
    treePreview: [
      '[COMMON] projects/node_modules + projects/shared/{ds-ui,runtime,tsconfig.base.json}',
      '[TENANT] projects/tenants/<slug>/tenant.config.json & src/app/globals.css',
      '[TENANT] projects/tenants/<slug>/src/features/workspace/ (Tenant domain modules)'
    ]
  }
];

window.DS_COMPONENT_GROUPS = [
  {
    group: 'Atoms & Actions',
    items: [
      { id: 'Button', label: 'Button.tsx', desc: 'Primary, neutral-to-brand, ghost, danger' },
      { id: 'IconButton', label: 'IconButton.tsx', desc: 'Accessible square icon trigger' },
      { id: 'StatusPill', label: 'StatusPill.tsx', desc: 'Semantic rounded status badges' },
      { id: 'Avatar', label: 'Avatar.tsx', desc: 'Image + initials fallback' },
      { id: 'Typography', label: 'Typography.tsx', desc: 'WCAG AA headings & muted text' }
    ]
  },
  {
    group: 'Forms & Inputs',
    items: [
      { id: 'Input', label: 'Input.tsx', desc: 'Focus ring + inline error state' },
      { id: 'Select', label: 'Select.tsx', desc: 'Accessible dropdown control' },
      { id: 'Textarea', label: 'Textarea.tsx', desc: 'Multi-line form input' },
      { id: 'Checkbox', label: 'Checkbox.tsx', desc: 'Branded checkbox control' },
      { id: 'Switch', label: 'Switch.tsx', desc: 'Accessible toggle switch' },
      { id: 'SearchBar', label: 'SearchBar.tsx', desc: 'Input with instant clear trigger' }
    ]
  },
  {
    group: 'Layout & Navigation',
    items: [
      { id: 'Card', label: 'Card.tsx', desc: 'Elevated surface container' },
      { id: 'Navbar', label: 'Navbar.tsx', desc: 'Sticky frosted top bar' },
      { id: 'Sidebar', label: 'Sidebar.tsx', desc: 'Section rail navigation' },
      { id: 'Tabs', label: 'Tabs.tsx', desc: 'Interactive view switcher' },
      { id: 'Breadcrumbs', label: 'Breadcrumbs.tsx', desc: 'Hierarchical path trail' }
    ]
  },
  {
    group: 'Data Display',
    items: [
      { id: 'DataTable', label: 'DataTable.tsx', desc: '#eaf0f6 branded enterprise table' },
      { id: 'KpiCard', label: 'KpiCard.tsx', desc: 'Metric card with trend delta' },
      { id: 'Pagination', label: 'Pagination.tsx', desc: 'Prev / Next page controller' },
      { id: 'EmptyState', label: 'EmptyState.tsx', desc: 'Graceful zero-results state' },
      { id: 'Skeleton', label: 'Skeleton.tsx', desc: 'Animated shimmer placeholder' }
    ]
  },
  {
    group: 'Overlays & Feedback',
    items: [
      { id: 'Modal', label: 'Modal.tsx', desc: 'Esc close + scroll lock dialog' },
      { id: 'Drawer', label: 'Drawer.tsx', desc: 'Slide-in detail panel' },
      { id: 'Toast', label: 'Toast.tsx', desc: 'Status notification banner' },
      { id: 'Alert', label: 'Alert.tsx', desc: 'Inline info/warning/danger callout' }
    ]
  }
];
