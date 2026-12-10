/**
 * Enterprise Design System - Dynamic Header & Footer Template Collection
 * Shared canonical registry used by the Node API, Project Scaffolder, and UI Studio.
 */

const HEADER_TEMPLATES = [
  {
    id: 'frosted-enterprise',
    name: 'Frosted Enterprise Bar',
    badge: 'Sticky Glass',
    category: 'Standard',
    description: 'Sticky frosted navbar with brand monogram, live status pill, dynamic route links, tenant switcher, and primary CTA.'
  },
  {
    id: 'centered-brand',
    name: 'Centered Brand & Split Nav',
    badge: 'Balanced',
    category: 'Editorial',
    description: 'Routes split cleanly on the left with centered tenant monogram, title, version chip, and action controls on the right.'
  },
  {
    id: 'command-navy',
    name: 'Dark Navy Command Header',
    badge: 'High Contrast',
    category: 'Enterprise',
    description: 'Brand-navy top telemetry utility bar (owner, architecture, router, status) paired with a crisp secondary route bar.'
  },
  {
    id: 'announcement-banner',
    name: 'Announcement Strip + Nav',
    badge: 'Product Launch',
    category: 'Marketing',
    description: 'Dynamic primary-colored announcement strip auto-filled from tenant description & version above a modern navigation bar.'
  },
  {
    id: 'floating-pill-dock',
    name: 'Floating Pill Dock',
    badge: 'Modern SaaS',
    category: 'Minimal',
    description: 'Elevated rounded floating container with soft shadow, pill-shaped route navigation, and compact owner badge.'
  },
  {
    id: 'editorial-masthead',
    name: 'Editorial Stacked Masthead',
    badge: '2-Row Classic',
    category: 'Portal',
    description: 'Bold two-tier masthead showcasing full tenant identity & compliance metadata above underlined route tabs.'
  },
  {
    id: 'clean-app-bar',
    name: 'Clean App Bar (User Pill)',
    badge: 'Minimal App',
    category: 'Minimal',
    description: 'Minimal white top bar with brand mark, soft-pill active route navigation, and a compact user profile pill on the right.'
  }
];

const FOOTER_TEMPLATES = [
  {
    id: 'enterprise-columns',
    name: '4-Column Enterprise Footer',
    badge: 'Comprehensive',
    category: 'Enterprise',
    description: 'Auto-populated brand summary, dynamic route directory, stack metadata, and multi-tenant switcher links with copyright.'
  },
  {
    id: 'minimal-single-bar',
    name: 'Minimal Single-Row Footer',
    badge: 'Compact',
    category: 'Minimal',
    description: 'Clean single-line footer with tenant monogram, inline route links, live status pill, and auto-generated copyright.'
  },
  {
    id: 'navy-cta-footer',
    name: 'Navy Band with CTA Strip',
    badge: 'High Impact',
    category: 'Marketing',
    description: 'Brand-navy footer featuring a dynamic workspace call-to-action banner, route links, and live theme color swatches.'
  },
  {
    id: 'centered-stack',
    name: 'Centered Brand & Pill Stack',
    badge: 'Centered',
    category: 'Editorial',
    description: 'Centered tenant emblem, dynamic description tagline, pill route buttons, and owner/version badges.'
  },
  {
    id: 'telemetry-bar',
    name: 'Developer & Token Telemetry',
    badge: 'Technical',
    category: 'Developer',
    description: 'Crisp bordered footer surfacing live CSS token values, route count, architecture type, and quick tenant jumps.'
  },
  {
    id: 'newsletter-split',
    name: 'Split Updates & Directory',
    badge: 'Interactive',
    category: 'SaaS',
    description: 'Left tenant release updates card auto-addressed to tenant & owner paired with dynamic route and workspace columns.'
  },
  {
    id: 'corporate-legal-bar',
    name: 'Corporate Legal & App Bar',
    badge: 'Ultra Minimal',
    category: 'Enterprise',
    description: 'Clean single-line corporate copyright notice on the left paired with application name & metadata on the right.'
  }
];

const SIDEBAR_TEMPLATES = [
  {
    id: 'classic-card',
    name: 'Classic Route Card',
    badge: 'Standard Card',
    category: 'Enterprise',
    description: 'Clean bordered card with TENANT ROUTES active pill, Tenant Tokens readout chips, and dark rail switch.'
  },
  {
    id: 'dark-rail',
    name: 'Dark Executive Sidebar',
    badge: 'Dark Slate',
    category: 'Enterprise',
    description: 'High-contrast slate-900 sidebar panel with illuminated active route pill and crisp dark-mode token chips.'
  },
  {
    id: 'navy-brand-panel',
    name: 'Navy Brand Panel',
    badge: 'High Contrast',
    category: 'Brand',
    description: 'Full brand-navy vertical navigation panel with frosted active route pill and tenant identity header.'
  },
  {
    id: 'slim-icon-rail',
    name: 'Compact Icon Rail',
    badge: 'High Density',
    category: 'Minimal',
    description: 'Ultra-compact vertical icon dock maximizing horizontal workspace width with route tooltips and token swatch.'
  },
  {
    id: 'floating-pill-nav',
    name: 'Borderless Pill Menu',
    badge: 'Modern SaaS',
    category: 'Minimal',
    description: 'Lightweight borderless navigation stack with subtle primary left indicator and inline token specs.'
  },
  {
    id: 'grouped-workspace-tree',
    name: 'Grouped Workspace Menu',
    badge: 'Structured',
    category: 'Portal',
    description: 'Organized tree sections grouping active routes, token summary badges, and runtime shortcuts.'
  },
  {
    id: 'none',
    name: 'None (Full-Width)',
    badge: 'Landing / SaaS',
    category: 'Marketing',
    description: 'Hides the sidebar completely so the page renders full-width—ideal for SaaS landing pages and marketing sites.'
  }
];

const SAAS_SECTION_TEMPLATES = [
  {
    id: 'hero',
    name: 'Hero Banner',
    badge: 'Above the Fold',
    category: 'Hero',
    description: 'Primary landing headline, value proposition, CTA buttons, and visual showcase.',
    variants: [
      { id: 'split-image', name: 'Split Headline + Visual' },
      { id: 'centered-gradient', name: 'Centered Gradient Hero' },
      { id: 'product-launch', name: 'Product Launch Showcase' }
    ]
  },
  {
    id: 'features',
    name: 'Feature Grid',
    badge: 'Capabilities',
    category: 'Features',
    description: 'Highlight core platform capabilities in a scannable bento or 3-column card grid.',
    variants: [
      { id: 'bento-grid', name: 'Bento Feature Grid' },
      { id: 'three-column', name: '3-Column Icon Cards' }
    ]
  },
  {
    id: 'pricing',
    name: 'Pricing Tiers',
    badge: 'Conversion',
    category: 'Pricing',
    description: 'Transparent SaaS pricing plans with highlighted recommended tier and feature checklist.',
    variants: [
      { id: 'three-tier', name: '3-Tier SaaS Pricing' },
      { id: 'two-tier', name: '2-Tier Starter / Pro' }
    ]
  },
  {
    id: 'testimonials',
    name: 'Customer Testimonials',
    badge: 'Social Proof',
    category: 'Social Proof',
    description: 'Customer quotes, avatars, roles, and company badges to build trust.',
    variants: [
      { id: 'grid-cards', name: '3-Column Quote Cards' },
      { id: 'spotlight', name: 'Featured Quote Spotlight' }
    ]
  },
  {
    id: 'faq',
    name: 'FAQ Accordion',
    badge: 'Objection Handling',
    category: 'Support',
    description: 'Expandable frequently asked questions for billing, security, and onboarding.',
    variants: [
      { id: 'accordion', name: 'Clean 2-Column / Stacked FAQ' }
    ]
  },
  {
    id: 'cta-newsletter',
    name: 'CTA & Newsletter Strip',
    badge: 'Lead Capture',
    category: 'CTA',
    description: 'High-contrast call-to-action band with email capture or demo booking button.',
    variants: [
      { id: 'centered', name: 'Centered Navy CTA Band' },
      { id: 'split-banner', name: 'Split Newsletter Banner' }
    ]
  },
  {
    id: 'workspace-hero',
    name: 'Tenant Hero Banner',
    badge: 'Workspace',
    category: 'Workspace',
    description: 'Branded navy-to-primary gradient hero banner with tenant title, route pill, and action buttons.',
    variants: [
      { id: 'default', name: 'Branded Gradient Banner' }
    ]
  },
  {
    id: 'workspace-kpi',
    name: 'Workspace KPI Cards',
    badge: 'Metrics',
    category: 'Workspace',
    description: '4-column tenant KPI strip showing Shared Library, Active Routes, Architecture, and Owner.',
    variants: [
      { id: 'four-col', name: '4-Column KPI Strip' }
    ]
  },
  {
    id: 'workspace-table',
    name: 'Workspace Activity Table',
    badge: 'Data',
    category: 'Workspace',
    description: 'Searchable & filterable tenant member directory table with status pills and avatars.',
    variants: [
      { id: 'default', name: 'Filterable Member Table' }
    ]
  },
  {
    id: 'grid-layout',
    name: 'Grid System',
    badge: 'Layout Grid',
    category: 'Layout',
    description: 'Responsive CSS Grid container variations (2-col, 3-col, 4-col, Bento, or 8/4 Split) for page sections.',
    variants: [
      { id: '2-col', name: '2-Column Equal Grid' },
      { id: '3-col', name: '3-Column Card Grid' },
      { id: '4-col', name: '4-Column Metric Grid' },
      { id: 'bento', name: 'Bento Asymmetric Grid' },
      { id: 'sidebar-main', name: '8 / 4 Split Grid' }
    ]
  },
  {
    id: 'flex-layout',
    name: 'Flex System',
    badge: 'Flexbox',
    category: 'Layout',
    description: 'Flexible CSS Flexbox container variations (Row Wrap, Space-Between, 50/50 Split, or Stack).',
    variants: [
      { id: 'row-wrap', name: 'Flex Row Wrap' },
      { id: 'space-between', name: 'Flex Space-Between Bar' },
      { id: 'split-50', name: 'Flex 50 / 50 Split' },
      { id: 'column-stack', name: 'Flex Vertical Stack' }
    ]
  },
  {
    id: 'grid-layout',
    name: 'Grid System',
    badge: 'Layout Grid',
    category: 'Layout',
    description: 'Responsive CSS Grid container variations (2-col, 3-col, 4-col, Bento, or 8/4 Split) for page sections.',
    variants: [
      { id: '2-col', name: '2-Column Equal Grid' },
      { id: '3-col', name: '3-Column Card Grid' },
      { id: '4-col', name: '4-Column Metric Grid' },
      { id: 'bento', name: 'Bento Asymmetric Grid' },
      { id: 'sidebar-main', name: '8 / 4 Split Grid' }
    ]
  },
  {
    id: 'flex-layout',
    name: 'Flex System',
    badge: 'Flexbox',
    category: 'Layout',
    description: 'Flexible CSS Flexbox container variations (Row Wrap, Space-Between, 50/50 Split, or Stack).',
    variants: [
      { id: 'row-wrap', name: 'Flex Row Wrap' },
      { id: 'space-between', name: 'Flex Space-Between Bar' },
      { id: 'split-50', name: 'Flex 50 / 50 Split' },
      { id: 'column-stack', name: 'Flex Vertical Stack' }
    ]
  },
  {
    id: 'stats',
    name: 'Stats & Metrics Band',
    badge: 'Social Proof',
    category: 'Social Proof',
    description: '4-column bold KPI & uptime callouts highlighting platform scale and reliability.',
    variants: [
      { id: 'cards', name: 'Clean Stat Cards' },
      { id: 'navy-band', name: 'High-Contrast Navy Strip' }
    ]
  },
  {
    id: 'logo-cloud',
    name: 'Customer Logo Cloud',
    badge: 'Trust',
    category: 'Social Proof',
    description: 'Compact partner and enterprise customer badge strip above or below the hero.',
    variants: [
      { id: 'grid', name: 'Pill Badge Strip' }
    ]
  },
  {
    id: 'stats',
    name: 'Stats & Metrics Band',
    badge: 'Social Proof',
    category: 'Social Proof',
    description: '4-column bold KPI & uptime callouts highlighting platform scale and reliability.',
    variants: [
      { id: 'cards', name: 'Clean Stat Cards' },
      { id: 'navy-band', name: 'High-Contrast Navy Strip' }
    ]
  },
  {
    id: 'logo-cloud',
    name: 'Customer Logo Cloud',
    badge: 'Trust',
    category: 'Social Proof',
    description: 'Compact partner and enterprise customer badge strip above or below the hero.',
    variants: [
      { id: 'grid', name: 'Pill Badge Strip' }
    ]
  },
  {
    id: 'grid-system',
    name: 'Grid System',
    badge: 'Layout Grid',
    category: 'Layout',
    description: 'Comprehensive CSS Grid container variations (1–6 cols, asymmetric splits, Bento, Masonry, Auto-Fit).',
    variants: [
      { id: '1-col', name: '1-Column Full Width' },
      { id: '2-col', name: '2-Column Equal (50/50)' },
      { id: '3-col', name: '3-Column Equal (33/33/33)' },
      { id: '4-col', name: '4-Column Equal (25/25/25/25)' },
      { id: '6-col', name: '6-Column Compact Grid' },
      { id: '8-4-split', name: '8 / 4 Asymmetric Split' },
      { id: '4-8-split', name: '4 / 8 Asymmetric Split' },
      { id: '3-6-3-split', name: '3 / 6 / 3 Holy Grail Grid' },
      { id: 'bento', name: 'Bento Asymmetric Grid' },
      { id: 'masonry', name: '3-Column Masonry Flow' },
      { id: 'auto-fit', name: 'Responsive Auto-Fit Cards' }
    ]
  },
  {
    id: 'flex-system',
    name: 'Flex System',
    badge: 'Flexbox',
    category: 'Layout',
    description: 'Flexible CSS Flexbox container variations (Row Wrap, Space-Between/Around, Splits, Center Stage, Stack).',
    variants: [
      { id: 'row-wrap', name: 'Flex Row Wrap' },
      { id: 'space-between', name: 'Flex Space-Between Bar' },
      { id: 'space-around', name: 'Flex Space-Around' },
      { id: '50-50-split', name: '50 / 50 Flex Split' },
      { id: '70-30-split', name: '70 / 30 Flex Split' },
      { id: 'center-stage', name: 'Centered Flex Stage' },
      { id: 'stack', name: 'Vertical Flex Stack' },
      { id: 'sidebar-flex', name: 'Fixed + Fluid Flex Row' }
    ]
  }
];

// Basic UI elements (Elements tab). Must stay in sync with UI_ELEMENT_TEMPLATES
// in js/templates-data.js (ids + variant ids); unknown types are dropped on save.
const UI_ELEMENT_TEMPLATES = [
  { id: 'el-heading', name: 'Heading', variants: ['h1', 'h2', 'h3', 'h4', 'eyebrow'] },
  { id: 'el-paragraph', name: 'Paragraph', variants: ['body', 'lead', 'small', 'two-col'] },
  { id: 'el-list', name: 'List', variants: ['bullet', 'numbered', 'check', 'arrow'] },
  { id: 'el-quote', name: 'Quote', variants: ['blockquote', 'pull'] },
  { id: 'el-callout', name: 'Callout / Alert', variants: ['info', 'success', 'warning', 'danger'] },
  { id: 'el-button', name: 'Button / CTA', variants: ['primary', 'secondary', 'outline', 'link', 'pair'] },
  { id: 'el-badges', name: 'Badges / Tags', variants: ['pill', 'outline'] },
  { id: 'el-image', name: 'Image', variants: ['wide', 'banner', 'square'] },
  { id: 'el-divider', name: 'Divider / Spacer', variants: ['line', 'dashed', 'labeled', 'spacer-sm', 'spacer-lg'] },
  { id: 'el-card', name: 'Text Card', variants: ['plain', 'accent'] },
  { id: 'el-keyvalue', name: 'Key–Value List', variants: ['stacked', 'grid'] },
  { id: 'el-table', name: 'Simple Table', variants: ['striped', 'bordered'] },
  { id: 'el-code', name: 'Code Block', variants: ['dark', 'light'] }
].map((el) => ({
  id: el.id,
  name: el.name,
  badge: 'Element',
  category: 'Element',
  group: 'element',
  description: `${el.name} UI element`,
  variants: el.variants.map((v) => ({ id: v, name: v }))
}));
SAAS_SECTION_TEMPLATES.push(...UI_ELEMENT_TEMPLATES);

const SAAS_BLUEPRINT_PRESET = {
  id: 'saas-landing',
  name: 'SaaS Website Landing',
  headerTemplate: 'announcement-banner',
  sidebarTemplate: 'none',
  footerTemplate: 'enterprise-columns',
  sections: [
    { type: 'hero', variant: 'split-image' },
    { type: 'features', variant: 'bento-grid' },
    { type: 'pricing', variant: 'three-tier' },
    { type: 'testimonials', variant: 'grid-cards' },
    { type: 'faq', variant: 'accordion' },
    { type: 'cta-newsletter', variant: 'centered' }
  ]
};

const VALID_HEADER_IDS = HEADER_TEMPLATES.map((t) => t.id);
const VALID_FOOTER_IDS = FOOTER_TEMPLATES.map((t) => t.id);
const VALID_SIDEBAR_IDS = SIDEBAR_TEMPLATES.map((t) => t.id);

function normalizeTemplateSelection(kind, value) {
  const fallback = kind === 'footer' ? 'enterprise-columns' : kind === 'sidebar' ? 'classic-card' : 'frosted-enterprise';
  if (value === undefined || value === null || String(value).trim() === '') return fallback;
  const raw = String(value).trim().toLowerCase();
  if (raw === 'random' || raw === 'auto') return 'random';
  const valid = kind === 'footer' ? VALID_FOOTER_IDS : kind === 'sidebar' ? VALID_SIDEBAR_IDS : VALID_HEADER_IDS;
  return valid.includes(raw) ? raw : fallback;
}

function pickRandomTemplateId(kind, excludeId = null) {
  const rawAll = kind === 'footer' ? VALID_FOOTER_IDS : kind === 'sidebar' ? VALID_SIDEBAR_IDS : VALID_HEADER_IDS;
  const all = kind === 'sidebar' ? rawAll.filter((id) => id !== 'none') : rawAll;
  const pool = all.filter((id) => id !== excludeId);
  const source = pool.length > 0 ? pool : all;
  return source[Math.floor(Math.random() * source.length)];
}

const VALID_SECTION_TYPES = SAAS_SECTION_TEMPLATES.map((s) => s.id);

function sanitizeSectionProps(rawProps) {
  if (!rawProps || typeof rawProps !== 'object') return undefined;
  const out = {};
  const keys = ['badge', 'title', 'subtitle', 'primaryCta', 'secondaryCta', 'tone', 'cols', 'gap', 'alignItems', 'justifyItems', 'direction', 'wrap', 'justifyContent', 'count', 'text', 'align'];
  for (const k of keys) {
    if (rawProps[k] !== undefined && rawProps[k] !== null) {
      out[k] = String(rawProps[k]).slice(0, 300);
    }
  }
  // Multi-line element content (paragraphs, list items, table rows, code).
  if (rawProps.body !== undefined && rawProps.body !== null) {
    out.body = String(rawProps.body).slice(0, 6000);
  }
  // Links / image sources: only http(s), site-relative, anchors and mailto.
  for (const k of ['href', 'src']) {
    if (rawProps[k] === undefined || rawProps[k] === null) continue;
    const u = String(rawProps[k]).trim().slice(0, 1000);
    if (u === '' || /^(https?:\/\/|\/|#|mailto:)/i.test(u)) out[k] = u;
  }
  if (Array.isArray(rawProps.items)) {
    const cleanItems = rawProps.items
      .filter((it) => it && typeof it === 'object')
      .slice(0, 12)
      .map((it) => {
        const clean = {};
        for (const field of ['label', 'title', 'subtitle', 'value', 'meta', 'colSpan', 'rowSpan', 'flexGrow', 'flexBasis', 'component']) {
          if (it[field] !== undefined && it[field] !== null) {
            clean[field] = String(it[field]).slice(0, 240);
          }
        }
        if (Array.isArray(it.blocks)) {
          clean.blocks = it.blocks
            .filter((b) => b && typeof b === 'object')
            .slice(0, 10)
            .map((b) => {
              const block = {
                component: String(b.component || 'card').slice(0, 40),
                title: b.title !== undefined && b.title !== null ? String(b.title).slice(0, 240) : '',
                html: b.html !== undefined && b.html !== null ? String(b.html).slice(0, 4000) : ''
              };
              // Basic UI elements inside grid/flex cells carry a style + content props.
              const elDef = UI_ELEMENT_TEMPLATES.find((e) => e.id === block.component);
              if (elDef) {
                const ids = elDef.variants.map((v) => v.id);
                block.variant = ids.includes(b.variant) ? b.variant : ids[0];
                const { items: _ignored, ...flatProps } = (b.props && typeof b.props === 'object') ? b.props : {};
                const elProps = sanitizeSectionProps(flatProps);
                if (elProps) block.props = elProps;
              }
              return block;
            });
        }
        return clean;
      })
      .filter((it) => Object.keys(it).length > 0);
    if (cleanItems.length > 0) {
      out.items = cleanItems;
    }
  }
  return Object.keys(out).length > 0 ? out : undefined;
}

function normalizeSections(sections) {
  if (!Array.isArray(sections)) return [];
  return sections
    .filter((item) => item && typeof item === 'object' && VALID_SECTION_TYPES.includes(String(item.type || '').trim()))
    .map((item) => {
      const def = SAAS_SECTION_TEMPLATES.find((s) => s.id === item.type);
      const validVariants = def ? def.variants.map((v) => v.id) : [];
      const variant = validVariants.includes(item.variant) ? item.variant : (validVariants[0] || 'default');
      const props = sanitizeSectionProps(item.props);
      return props ? { type: def.id, variant, props } : { type: def.id, variant };
    });
}

function normalizeRouteSections(routeSections) {
  if (!routeSections || typeof routeSections !== 'object' || Array.isArray(routeSections)) return {};
  const out = {};
  for (const [route, secs] of Object.entries(routeSections)) {
    const cleanRoute = String(route || '').trim();
    if (!cleanRoute) continue;
    out[cleanRoute] = normalizeSections(secs);
  }
  return out;
}

module.exports = {
  HEADER_TEMPLATES,
  FOOTER_TEMPLATES,
  SIDEBAR_TEMPLATES,
  SAAS_SECTION_TEMPLATES,
  SAAS_BLUEPRINT_PRESET,
  VALID_HEADER_IDS,
  VALID_FOOTER_IDS,
  VALID_SIDEBAR_IDS,
  VALID_SECTION_TYPES,
  normalizeTemplateSelection,
  pickRandomTemplateId,
  normalizeSections,
  normalizeRouteSections
};
