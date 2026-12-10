/**
 * Enterprise Design System - Dynamic Header & Footer Template Collection & Live Preview Renderer
 * Every preview derives 100% of its brand name, initials, routes, owner, version, status,
 * description, and theme tokens dynamically from the tenant context — zero hardcoding.
 */

(function (global) {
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

  // Basic UI elements ("Elements" tab). Stored in the same sections list as
  // `{ type, variant, props }`, but unlike sections they can be added many
  // times per page. `defaults` seed props on add; `fields` drive the inline
  // editor (a field with `variants` only shows for those variants).
  const ALIGN_FIELD = { key: 'align', label: 'Align', type: 'select', options: ['left', 'center', 'right'] };
  const UI_ELEMENT_TEMPLATES = [
    {
      id: 'el-heading', group: 'element', name: 'Heading', badge: 'Typography', category: 'Text',
      description: 'Page or section title (H1–H4), or an eyebrow + heading + subtitle block.',
      variants: [
        { id: 'h1', name: 'H1 · Page Title' },
        { id: 'h2', name: 'H2 · Section Title' },
        { id: 'h3', name: 'H3 · Sub-section' },
        { id: 'h4', name: 'H4 · Small Heading' },
        { id: 'eyebrow', name: 'Eyebrow + Heading + Subtitle' }
      ],
      defaults: { text: 'Section heading', badge: 'Overview', subtitle: 'A short supporting line that explains this section.' },
      fields: [
        { key: 'text', label: 'Heading', type: 'text' },
        { key: 'badge', label: 'Eyebrow', type: 'text', variants: ['eyebrow'] },
        { key: 'subtitle', label: 'Subtitle', type: 'text', variants: ['eyebrow'] },
        ALIGN_FIELD
      ]
    },
    {
      id: 'el-paragraph', group: 'element', name: 'Paragraph', badge: 'Typography', category: 'Text',
      description: 'Body copy in lead, regular, small/muted or two-column styles. Blank lines start a new paragraph.',
      variants: [
        { id: 'body', name: 'Body Text' },
        { id: 'lead', name: 'Lead (Intro) Text' },
        { id: 'small', name: 'Small / Muted Text' },
        { id: 'two-col', name: 'Two-Column Text' }
      ],
      defaults: { body: 'Use this paragraph to describe the page. Keep sentences short and scannable so readers can quickly understand the value.\n\nA second paragraph can add supporting detail, examples or next steps.' },
      fields: [{ key: 'body', label: 'Text', type: 'textarea' }, ALIGN_FIELD]
    },
    {
      id: 'el-richtext', group: 'element', name: 'Rich Text Editor', badge: 'WYSIWYG', category: 'Text',
      description: 'Full formatted text editor with bold, italic, underline, headings, lists, and links.',
      variants: [
        { id: 'default', name: 'Standard Prose' },
        { id: 'card', name: 'Elevated Card' }
      ],
      defaults: { html: '<p>Write <strong>formatted</strong> text, <em>headings</em>, <u>underlines</u>, or bulleted lists here.</p>' },
      fields: [{ key: 'html', label: 'Formatted Content', type: 'richtext' }]
    },
    {
      id: 'el-list', group: 'element', name: 'List', badge: 'Typography', category: 'Text',
      description: 'Bulleted, numbered, checklist or arrow list. One item per line.',
      variants: [
        { id: 'bullet', name: 'Bulleted List' },
        { id: 'numbered', name: 'Numbered List' },
        { id: 'check', name: 'Checklist (✓)' },
        { id: 'arrow', name: 'Arrow List (→)' }
      ],
      defaults: { title: '', body: 'First key point\nSecond key point\nThird key point' },
      fields: [{ key: 'title', label: 'Title (optional)', type: 'text' }, { key: 'body', label: 'Items (one per line)', type: 'textarea' }]
    },
    {
      id: 'el-quote', group: 'element', name: 'Quote', badge: 'Typography', category: 'Text',
      description: 'Blockquote with a side rule, or a large centered pull quote with attribution.',
      variants: [
        { id: 'blockquote', name: 'Blockquote' },
        { id: 'pull', name: 'Pull Quote (Centered)' }
      ],
      defaults: { body: 'Design is not just what it looks like and feels like. Design is how it works.', subtitle: 'Product Team' },
      fields: [{ key: 'body', label: 'Quote', type: 'textarea' }, { key: 'subtitle', label: 'Attribution', type: 'text' }]
    },
    {
      id: 'el-callout', group: 'element', name: 'Callout / Alert', badge: 'Feedback', category: 'Feedback',
      description: 'Highlighted note box in info, success, warning or danger tone.',
      variants: [
        { id: 'info', name: 'Info' },
        { id: 'success', name: 'Success' },
        { id: 'warning', name: 'Warning' },
        { id: 'danger', name: 'Danger' }
      ],
      defaults: { title: 'Heads up', body: 'This is an important note that readers should not miss.' },
      fields: [{ key: 'title', label: 'Title', type: 'text' }, { key: 'body', label: 'Message', type: 'textarea' }]
    },
    {
      id: 'el-button', group: 'element', name: 'Button / CTA', badge: 'Action', category: 'Action',
      description: 'Primary, secondary, outline or text-link button, or a primary + secondary pair.',
      variants: [
        { id: 'primary', name: 'Primary Button' },
        { id: 'secondary', name: 'Secondary Button' },
        { id: 'outline', name: 'Outline Button' },
        { id: 'link', name: 'Text Link →' },
        { id: 'pair', name: 'Primary + Secondary Pair' }
      ],
      defaults: { text: 'Get started', href: '#', secondaryCta: 'Learn more' },
      fields: [
        { key: 'text', label: 'Label', type: 'text' },
        { key: 'href', label: 'Link (URL or /route)', type: 'text' },
        { key: 'secondaryCta', label: 'Second label', type: 'text', variants: ['pair'] },
        ALIGN_FIELD
      ]
    },
    {
      id: 'el-badges', group: 'element', name: 'Badges / Tags', badge: 'Labels', category: 'Labels',
      description: 'Row of pill or outline tags. Separate tags with commas or new lines.',
      variants: [
        { id: 'pill', name: 'Filled Pills' },
        { id: 'outline', name: 'Outline Tags' }
      ],
      defaults: { body: 'Design, Engineering, Accessibility, Performance' },
      fields: [{ key: 'body', label: 'Tags', type: 'textarea' }, ALIGN_FIELD]
    },
    {
      id: 'el-image', group: 'element', name: 'Image', badge: 'Media', category: 'Media',
      description: 'Responsive image with alt text and optional caption. Shows a branded placeholder until a URL is set.',
      variants: [
        { id: 'wide', name: 'Wide (16:9)' },
        { id: 'banner', name: 'Banner (21:9)' },
        { id: 'square', name: 'Square (1:1)' }
      ],
      defaults: { src: '', text: 'Illustration', subtitle: '' },
      fields: [
        { key: 'src', label: 'Image URL', type: 'text' },
        { key: 'text', label: 'Alt text', type: 'text' },
        { key: 'subtitle', label: 'Caption', type: 'text' }
      ]
    },
    {
      id: 'el-divider', group: 'element', name: 'Divider / Spacer', badge: 'Spacing', category: 'Spacing',
      description: 'Horizontal rule (solid, dashed or labeled) or blank vertical space.',
      variants: [
        { id: 'line', name: 'Solid Line' },
        { id: 'dashed', name: 'Dashed Line' },
        { id: 'labeled', name: 'Line with Label' },
        { id: 'spacer-sm', name: 'Small Spacer' },
        { id: 'spacer-lg', name: 'Large Spacer' }
      ],
      defaults: { text: 'OR' },
      fields: [{ key: 'text', label: 'Label', type: 'text', variants: ['labeled'] }]
    },
    {
      id: 'el-card', group: 'element', name: 'Text Card', badge: 'Container', category: 'Container',
      description: 'Simple bordered card with a title, text and an optional link.',
      variants: [
        { id: 'plain', name: 'Plain Card' },
        { id: 'accent', name: 'Accent Border Card' }
      ],
      defaults: { title: 'Card title', body: 'Short supporting text that describes this card.', text: 'Read more', href: '#' },
      fields: [
        { key: 'title', label: 'Title', type: 'text' },
        { key: 'body', label: 'Text', type: 'textarea' },
        { key: 'text', label: 'Link label (optional)', type: 'text' },
        { key: 'href', label: 'Link (URL or /route)', type: 'text' }
      ]
    },
    {
      id: 'el-keyvalue', group: 'element', name: 'Key–Value List', badge: 'Data', category: 'Data',
      description: 'Label / value pairs for details and specs. One "Label: Value" per line.',
      variants: [
        { id: 'stacked', name: 'Stacked Rows' },
        { id: 'grid', name: '2-Column Grid' }
      ],
      defaults: { title: 'Details', body: 'Plan: Pro\nSeats: 25\nRenewal: 12 Jan 2027\nOwner: Operations' },
      fields: [{ key: 'title', label: 'Title (optional)', type: 'text' }, { key: 'body', label: 'Rows (Label: Value)', type: 'textarea' }]
    },
    {
      id: 'el-table', group: 'element', name: 'Simple Table', badge: 'Data', category: 'Data',
      description: 'Static table. First line is the header; separate cells with commas.',
      variants: [
        { id: 'striped', name: 'Striped Rows' },
        { id: 'bordered', name: 'Bordered Grid' }
      ],
      defaults: { title: '', body: 'Name, Role, Status\nAarav Sharma, Architect, Active\nMaya Lin, Designer, Active\nKaran Mehta, Engineer, In Review' },
      fields: [{ key: 'title', label: 'Title (optional)', type: 'text' }, { key: 'body', label: 'Rows (comma separated)', type: 'textarea' }]
    },
    {
      id: 'el-code', group: 'element', name: 'Code Block', badge: 'Technical', category: 'Technical',
      description: 'Monospaced code or command snippet with a filename label.',
      variants: [
        { id: 'dark', name: 'Dark Theme' },
        { id: 'light', name: 'Light Theme' }
      ],
      defaults: { text: 'example.ts', body: "import { Button } from '@enterprise/ds-ui';\n\nexport default function Page() {\n  return <Button>Save</Button>;\n}" },
      fields: [{ key: 'text', label: 'Filename', type: 'text' }, { key: 'body', label: 'Code', type: 'textarea' }]
    }
  ];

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

  function esc(val) {
    return String(val ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatRouteLabel(route) {
    if (!route || route === '/') return 'Home';
    return route
      .replace(/^\/+/, '')
      .split(/[\/_-]+/)
      .filter(Boolean)
      .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
      .join(' ');
  }

  // Menu tree for previews — same rules as buildMenuNodes in projects/shared/ds-ui/src/utils/menu.ts:
  // a page joins the group named in its `group` field; older configs fall back to indent under the group above.
  function buildNavTree(menuMeta, rawRoutes, surface) {
    const meta = menuMeta || {};
    const order = Array.from(new Set([...(Array.isArray(meta.__order) ? meta.__order : []), ...rawRoutes]));
    const isGroupKey = (k) => String(k).startsWith('group:') || Boolean(meta[k]?.isGroup);
    const showOn = (vis) => (vis === 'hidden' ? false : surface === 'header' ? vis !== 'sidebar' : vis !== 'header');
    const nodes = [];
    const groups = new Map();
    order.forEach((key) => {
      if (!isGroupKey(key)) return;
      const m = meta[key] || {};
      groups.set(key, { type: 'group', key, label: String(m.label || String(key).replace(/^group:/, '')).trim(), defaultOpen: Boolean(m.defaultOpen), children: [] });
    });
    // Single walk in menu order so groups and links keep their builder positions.
    let activeGroup = null;
    order.forEach((key) => {
      if (isGroupKey(key)) {
        activeGroup = groups.get(key) || null;
        if (activeGroup && showOn(meta[key]?.visibility || 'both')) nodes.push(activeGroup);
        return;
      }
      if (!rawRoutes.includes(key)) return;
      const m = meta[key] || {};
      if (!showOn(m.visibility || 'both')) return;
      const hasField = Object.prototype.hasOwnProperty.call(m, 'group');
      const target = hasField
        ? (m.group ? groups.get(m.group) : null)
        : (Number(m.indent || 0) > 0 ? activeGroup : null);
      if (target) target.children.push({ route: key });
      else nodes.push({ type: 'link', route: key });
    });
    return nodes.filter((n) => n.type === 'link' || n.children.length > 0);
  }

  // Header nav: itemFn(route, index) renders one nav item in the template's own style (index 0 = active).
  // A group renders through the same itemFn with a pseudo-route '/<Label> ▾' and index -1 (never active),
  // with its pages in a hover dropdown.
  function renderHeaderNavTree(nodes, itemFn) {
    let idx = 0;
    return nodes.map((node) => {
      if (node.type === 'link') return itemFn(node.route, idx++);
      const items = node.children
        .map((ch) => `<span class="block px-2.5 py-1 rounded-md text-[11px] font-semibold text-slate-700 hover:bg-slate-100 whitespace-nowrap">${esc(formatRouteLabel(ch.route))}</span>`)
        .join('');
      return `<span class="relative inline-flex group/navgrp" title="${esc(node.label)}: ${node.children.length} page(s)">${itemFn(`/${node.label} ▾`, -1)}<span class="hidden group-hover/navgrp:block absolute left-0 top-full pt-1 z-40"><span class="block min-w-[150px] rounded-lg border border-slate-200 bg-white shadow-lg p-1 text-left">${items}</span></span></span>`;
    }).join('');
  }

  // Sidebar nav: groups render as a small heading; pages show indented beneath only when the
  // group is set to start open (builder "Open"). Closed groups show ▸ and their page count.
  function renderSideNavTree(nodes, itemFn) {
    let idx = 0;
    return nodes.map((node) => {
      if (node.type === 'link') return itemFn(node.route, idx++);
      const heading = `<div class="flex items-center justify-between px-1 pt-1.5 text-[9px] font-extrabold uppercase tracking-wider" style="opacity:0.7"><span class="truncate">${esc(node.label)}</span><span>${node.children.length} ${node.defaultOpen ? '▾' : '▸'}</span></div>`;
      if (!node.defaultOpen) return heading;
      const children = node.children.map((ch) => itemFn(ch.route, idx++)).join('');
      return `${heading}
        <div class="space-y-1" style="margin-left:8px;padding-left:6px;border-left:1px solid rgba(148,163,184,0.45)">${children}</div>`;
    }).join('');
  }

  function buildTenantContext(tenant) {
    const t = tenant || {};
    const name = String(t.name || 'Enterprise Tenant').trim();
    const slug = String(t.slug || 'enterprise-tenant').trim();
    const initials = name
      .split(/\s+/)
      .map((p) => p[0] || '')
      .join('')
      .slice(0, 2)
      .toUpperCase() || 'DS';
    const rawRoutes = Array.isArray(t.routes) && t.routes.length > 0 ? t.routes : ['/'];
    const menuMeta = (t.menuMeta && typeof t.menuMeta === 'object') ? t.menuMeta : {};
    const routes = rawRoutes.filter((r) => (menuMeta[r]?.visibility || 'both') !== 'hidden');
    const primary = t.theme?.brandPrimary || '#009b4d';
    const navy = t.theme?.brandNavy || '#0d2847';
    const radius = t.theme?.radiusMd || '8px';
    return {
      name,
      slug,
      initials,
      logoUrl: t.logoUrl || (slug === 'hellob2c' ? 'http://127.0.0.1:3100/tenants/hellob2c/logo-sm.png' : `http://127.0.0.1:3100/tenants/${slug}/logo-sm.svg`),
      description: t.description || `${name} workspace powered by Enterprise Design System tokens.`,
      owner: t.owner || 'Platform Team',
      version: t.version || '1.0.0',
      status: t.status || 'Active',
      architecture: t.architecture || 'hybrid',
      router: t.router || 'App Router',
      complianceScore: t.complianceScore ?? 95,
      routes,
      headerNav: buildNavTree(menuMeta, rawRoutes, 'header'),
      sideNav: buildNavTree(menuMeta, rawRoutes, 'sidebar'),
      primary,
      navy,
      radius,
      year: new Date().getFullYear()
    };
  }

  function resolveRandomId(kind, selectedId, seedKey = '') {
    const list = kind === 'footer' ? FOOTER_TEMPLATES : kind === 'sidebar' ? SIDEBAR_TEMPLATES : HEADER_TEMPLATES;
    if (selectedId && selectedId !== 'random' && list.some((x) => x.id === selectedId)) {
      return selectedId;
    }
    if (seedKey) {
      let hash = 0;
      for (let i = 0; i < seedKey.length; i++) {
        hash = (hash * 31 + seedKey.charCodeAt(i)) >>> 0;
      }
      return list[hash % list.length].id;
    }
    return list[Math.floor(Math.random() * list.length)].id;
  }

  function pickRandomId(kind, excludeId = null) {
    const base = kind === 'footer' ? FOOTER_TEMPLATES : kind === 'sidebar' ? SIDEBAR_TEMPLATES : HEADER_TEMPLATES;
    const list = base.filter((x) => x.id !== excludeId);
    const pool = list.length ? list : base;
    return pool[Math.floor(Math.random() * pool.length)].id;
  }

  function renderHeaderPreview(templateId, tenantInput) {
    const d = buildTenantContext(tenantInput);
    const id = resolveRandomId('header', templateId, d.slug);
    const headerNav = (itemFn) => renderHeaderNavTree(d.headerNav, itemFn);
    const navHtml = (activeStyle, normalStyle) =>
      headerNav((r, idx) => `<span class="px-2.5 py-1 text-[11px] font-semibold transition" style="${idx === 0 ? activeStyle : normalStyle};border-radius:${esc(d.radius)}">${esc(formatRouteLabel(r))}</span>`);

    if (id === 'centered-brand') {
      return `
        <div class="bg-white border border-slate-200 rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-1.5 flex-wrap">
            ${navHtml(`background:${esc(d.primary)}15;color:${esc(d.primary)}`, 'color:#475569')}
          </div>
          <div class="flex items-center gap-2">
            <span class="w-7 h-7 rounded-full text-white text-[10px] font-extrabold inline-flex items-center justify-center" style="background:${esc(d.navy)}">${esc(d.initials)}</span>
            <div class="text-center">
              <div class="text-xs font-extrabold leading-tight" style="color:${esc(d.navy)}">${esc(d.name)}</div>
              <div class="text-[9.5px] font-mono text-slate-400">v${esc(d.version)} • ${esc(d.owner)}</div>
            </div>
          </div>
          <div class="flex items-center gap-2">
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">● ${esc(d.status)}</span>
            <span class="px-2.5 py-1 text-[11px] font-bold text-white" style="background:${esc(d.primary)};border-radius:${esc(d.radius)}">Launch</span>
          </div>
        </div>
      `;
    }

    if (id === 'command-navy') {
      return `
        <div class="rounded-xl overflow-hidden border border-slate-200 shadow-xs">
          <div class="px-4 py-1.5 text-[10px] text-white/90 flex items-center justify-between gap-2" style="background:${esc(d.navy)}">
            <span class="font-mono truncate">${esc(d.slug)} • ${esc(d.architecture)} • ${esc(d.router)}</span>
            <span class="font-semibold shrink-0">Owner: ${esc(d.owner)} • ${esc(d.status)}</span>
          </div>
          <div class="bg-white px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
            <div class="flex items-center gap-2">
              <span class="w-7 h-7 text-white text-[10px] font-extrabold inline-flex items-center justify-center" style="background:${esc(d.primary)};border-radius:${esc(d.radius)}">${esc(d.initials)}</span>
              <span class="text-xs font-extrabold" style="color:${esc(d.navy)}">${esc(d.name)}</span>
            </div>
            <div class="flex items-center gap-1.5 flex-wrap">
              ${navHtml(`background:${esc(d.navy)};color:#fff`, 'color:#475569')}
            </div>
          </div>
        </div>
      `;
    }

    if (id === 'announcement-banner') {
      return `
        <div class="rounded-xl overflow-hidden border border-slate-200 bg-white">
          <div class="px-4 py-1.5 text-[10.5px] font-semibold text-white text-center truncate" style="background:${esc(d.primary)}">
            ${esc(d.name)} v${esc(d.version)} — ${esc(d.description)}
          </div>
          <div class="px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
            <div class="flex items-center gap-2">
              <span class="w-7 h-7 rounded-lg text-white text-[10px] font-extrabold inline-flex items-center justify-center" style="background:${esc(d.navy)}">${esc(d.initials)}</span>
              <span class="text-xs font-extrabold" style="color:${esc(d.navy)}">${esc(d.name)}</span>
            </div>
            <div class="flex items-center gap-1.5 flex-wrap">
              ${navHtml(`color:${esc(d.primary)};background:#f8fafc;border:1px solid ${esc(d.primary)}40`, 'color:#475569')}
            </div>
            <span class="px-2.5 py-1 text-[11px] font-bold text-white" style="background:${esc(d.navy)};border-radius:${esc(d.radius)}">+ Action</span>
          </div>
        </div>
      `;
    }

    if (id === 'floating-pill-dock') {
      return `
        <div class="p-2 bg-slate-100 rounded-xl">
          <div class="bg-white rounded-full px-4 py-2 shadow-sm border border-slate-200 flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <span class="w-7 h-7 rounded-full text-white text-[10px] font-extrabold inline-flex items-center justify-center" style="background:${esc(d.primary)}">${esc(d.initials)}</span>
              <span class="text-xs font-extrabold" style="color:${esc(d.navy)}">${esc(d.name)}</span>
            </div>
            <div class="flex items-center gap-1 bg-slate-100 p-1 rounded-full">
              ${headerNav((r, i) => `<span class="px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold ${i === 0 ? 'bg-white shadow-xs text-slate-900' : 'text-slate-600'}">${esc(formatRouteLabel(r))}</span>`)}
            </div>
            <span class="text-[10.5px] font-bold px-2.5 py-1 rounded-full text-white" style="background:${esc(d.navy)}">${esc(d.owner)}</span>
          </div>
        </div>
      `;
    }

    if (id === 'clean-app-bar') {
      return `<div class="rounded-lg border border-slate-200 bg-white px-3.5 py-2 flex items-center justify-between gap-3"><div class="flex items-center gap-3 min-w-0"><span class="w-6 h-6 rounded-lg text-white text-[10px] font-extrabold flex items-center justify-center shrink-0" style="background:${esc(d.primary)};">${esc(d.initials)}</span><div class="flex items-center gap-1.5 text-[11px] font-semibold">${headerNav((r, i) => `<span class="px-2.5 py-1 rounded-full ${i === 0 ? 'font-bold text-slate-900' : 'text-slate-600'}" style="${i === 0 ? `background:${esc(d.primary)}22;` : ''}">${esc(r === '/' ? 'Dashboard' : r.replace('/', ''))}</span>`)}</div></div><div class="flex items-center gap-2 px-2.5 py-1 rounded-full border border-slate-200 bg-slate-50/70 shrink-0"><span class="w-5 h-5 rounded-full bg-slate-200 text-slate-600 text-[10px] font-bold flex items-center justify-center">A</span><div class="leading-tight"><div class="text-[10.5px] font-bold text-slate-800">Admin User</div><div class="text-[9px] text-slate-400">admin</div></div><span class="text-[10px] text-slate-400">⌄</span></div></div>`;
    }
    if (id === 'clean-app-bar') {
      return `<div class="h-10 rounded-lg border border-slate-200 bg-white px-2.5 flex items-center justify-between"><div class="flex items-center gap-2"><span class="w-4 h-4 rounded bg-emerald-600"></span><span class="w-10 h-4 rounded-full bg-amber-100"></span><span class="w-10 h-2 rounded bg-slate-200"></span></div><span class="w-14 h-5 rounded-full border border-slate-200 bg-slate-50"></span></div>`;
    }
    if (id === 'editorial-masthead') {
      return `
        <div class="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div class="px-4 py-3 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2">
            <div>
              <div class="text-sm font-black tracking-tight" style="color:${esc(d.navy)}">${esc(d.name)}</div>
              <div class="text-[10px] text-slate-500">Maintained by ${esc(d.owner)} • ${esc(d.complianceScore)}% DS Compliance</div>
            </div>
            <div class="flex items-center gap-2">
              <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700">v${esc(d.version)}</span>
              <span class="px-2.5 py-1 text-[11px] font-bold text-white" style="background:${esc(d.primary)};border-radius:${esc(d.radius)}">Open Studio</span>
            </div>
          </div>
          <div class="px-4 flex items-center gap-4 bg-slate-50/70">
            ${headerNav((r, i) => `<span class="py-2 text-[11px] font-bold border-b-2" style="${i === 0 ? `border-color:${esc(d.primary)};color:${esc(d.navy)}` : 'border-color:transparent;color:#64748b'}">${esc(formatRouteLabel(r))}</span>`)}
          </div>
        </div>
      `;
    }

    // Default: frosted-enterprise
    return `
      <div class="bg-white/95 border border-slate-200 rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 shadow-xs">
        <div class="flex items-center gap-2.5">
          ${d.logoUrl
            ? `<img src="${esc(d.logoUrl)}" alt="${esc(d.name)}" class="h-8 w-auto object-contain" />`
            : `<span class="w-8 h-8 text-white text-[11px] font-extrabold inline-flex items-center justify-center shadow-xs" style="background:${esc(d.primary)};border-radius:${esc(d.radius)}">${esc(d.initials)}</span>
          <div>
            <div class="flex items-center gap-1.5">
              <span class="text-xs font-extrabold" style="color:${esc(d.navy)}">${esc(d.name)}</span>
              <span class="px-1.5 py-0.5 rounded-full text-[9.5px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">● ${esc(d.status)}</span>
            </div>
            <div class="text-[9.5px] font-mono text-slate-400">${esc(d.architecture)} • ${esc(d.router)}</div>
          </div>`}
        </div>
        <div class="flex items-center gap-1.5 flex-wrap">
          ${navHtml(`background:${esc(d.primary)};color:#fff`, 'color:#475569;background:#f8fafc')}
        </div>
        <span class="px-2.5 py-1 text-[11px] font-bold text-white" style="background:${esc(d.primary)};border-radius:${esc(d.radius)}">+ Quick Action</span>
      </div>
    `;
  }

  function renderFooterPreview(templateId, tenantInput) {
    const d = buildTenantContext(tenantInput);
    const id = resolveRandomId('footer', templateId, d.slug);
    const routeLinks = d.routes.map((r) => `<span>${esc(formatRouteLabel(r))}</span>`).join('');

    if (id === 'minimal-single-bar') {
      return `
        <div class="bg-white border border-slate-200 rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <div class="flex items-center gap-2">
            ${d.logoUrl
              ? `<img src="${esc(d.logoUrl)}" alt="${esc(d.name)}" class="h-6 w-auto object-contain" />`
              : `<span class="w-5 h-5 rounded text-white text-[9px] font-extrabold inline-flex items-center justify-center" style="background:${esc(d.primary)}">${esc(d.initials)}</span>
            <span class="font-bold" style="color:${esc(d.navy)}">${esc(d.name)}</span>`}
            <span class="text-slate-400">• © ${d.year} ${esc(d.owner)}</span>
          </div>
          <div class="flex items-center gap-3 font-medium text-slate-600">${routeLinks}</div>
          <span class="font-mono text-[10px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">v${esc(d.version)} • ${esc(d.status)}</span>
        </div>
      `;
    }

    if (id === 'navy-cta-footer') {
      return `
        <div class="rounded-xl p-4 text-white space-y-3" style="background:${esc(d.navy)}">
          <div class="rounded-lg p-3 bg-white/10 border border-white/15 flex flex-wrap items-center justify-between gap-2">
            <div>
              <div class="text-xs font-extrabold">${esc(d.name)} Workspace</div>
              <div class="text-[10px] text-white/75 truncate max-w-xs">${esc(d.description)}</div>
            </div>
            <span class="px-2.5 py-1 text-[10.5px] font-bold text-white" style="background:${esc(d.primary)};border-radius:${esc(d.radius)}">Explore Routes (${d.routes.length})</span>
          </div>
          <div class="flex flex-wrap items-center justify-between gap-2 text-[10px] text-white/75 pt-1 border-t border-white/15">
            <span>© ${d.year} ${esc(d.name)} • ${esc(d.owner)}</span>
            <div class="flex items-center gap-3">${routeLinks}</div>
          </div>
        </div>
      `;
    }

    if (id === 'centered-stack') {
      return `
        <div class="bg-white border border-slate-200 rounded-xl p-4 text-center space-y-2.5">
          <div class="inline-flex items-center gap-2">
            ${d.logoUrl
              ? `<img src="${esc(d.logoUrl)}" alt="${esc(d.name)}" class="h-7 w-auto object-contain" />`
              : `<span class="w-6 h-6 rounded-full text-white text-[10px] font-extrabold inline-flex items-center justify-center" style="background:${esc(d.primary)}">${esc(d.initials)}</span>
            <span class="text-xs font-extrabold" style="color:${esc(d.navy)}">${esc(d.name)}</span>`}
          </div>
          <p class="text-[10.5px] text-slate-500 max-w-md mx-auto">${esc(d.description)}</p>
          <div class="flex flex-wrap justify-center gap-1.5">
            ${d.routes.map((r) => `<span class="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-semibold">${esc(formatRouteLabel(r))}</span>`).join('')}
          </div>
          <div class="text-[9.5px] text-slate-400">Owner: ${esc(d.owner)} • v${esc(d.version)} • © ${d.year}</div>
        </div>
      `;
    }

    if (id === 'telemetry-bar') {
      return `
        <div class="bg-slate-900 text-slate-200 rounded-xl p-3.5 text-[10.5px] font-mono space-y-2">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="font-bold text-white">${esc(d.name)} (${esc(d.slug)})</span>
            <span class="px-2 py-0.5 rounded bg-white/10">${esc(d.architecture)} • ${esc(d.router)}</span>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-800"><span class="w-2 h-2 rounded-full" style="background:${esc(d.primary)}"></span>${esc(d.primary)}</span>
            <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-800"><span class="w-2 h-2 rounded-full" style="background:${esc(d.navy)}"></span>${esc(d.navy)}</span>
            <span class="text-slate-400">Routes: ${d.routes.length}</span>
            <span class="text-slate-400">Owner: ${esc(d.owner)}</span>
          </div>
        </div>
      `;
    }

    if (id === 'newsletter-split') {
      return `
        <div class="bg-white border border-slate-200 rounded-xl p-4 grid grid-cols-1 sm:grid-cols-12 gap-3 text-[10.5px]">
          <div class="sm:col-span-7 bg-slate-50 rounded-lg p-3 border border-slate-100 space-y-1.5">
            <div class="font-extrabold" style="color:${esc(d.navy)}">${esc(d.name)} Updates</div>
            <div class="text-slate-500">Release notes from ${esc(d.owner)} (v${esc(d.version)})</div>
            <div class="flex gap-1.5 pt-1">
              <span class="flex-1 bg-white border border-slate-200 rounded px-2 py-1 text-slate-400">team@${esc(d.slug)}.io</span>
              <span class="px-2.5 py-1 text-white font-bold rounded" style="background:${esc(d.primary)}">Subscribe</span>
            </div>
          </div>
          <div class="sm:col-span-5 flex flex-col justify-between">
            <div>
              <div class="font-bold uppercase text-[9.5px] text-slate-400 mb-1">Workspace Routes</div>
              <div class="flex flex-wrap gap-1.5 text-slate-600 font-semibold">${routeLinks}</div>
            </div>
            <div class="text-[9.5px] text-slate-400 pt-2">© ${d.year} ${esc(d.name)}</div>
          </div>
        </div>
      `;
    }

    if (id === 'corporate-legal-bar') {
      return `
        <div class="rounded-lg bg-white border-t border-slate-200 px-3 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[10.5px] text-slate-500">
          <span>© 2026 ${esc(d.owner)}. All rights reserved.</span>
          <span>${esc(d.name)} · v${esc(d.version)}</span>
        </div>`;
    }

    // Default: enterprise-columns
    const meta = (tenantInput && tenantInput.menuMeta) || {};
    const footerRoutes = d.routes.filter((r) => {
      const m = meta[r];
      if (!m) return true;
      if (m.visibility === 'hidden') return false;
      if (m.footer !== undefined) return Boolean(m.footer);
      if (m.visibility) return m.visibility === 'footer' || m.visibility === 'all';
      return true;
    });
    const groupsMap = new Map();
    footerRoutes.forEach((r) => {
      const m = meta[r] || {};
      const gKey = m.group || '__ungrouped__';
      const gLabel = m.group && meta[m.group]?.label ? meta[m.group].label : 'Links';
      if (!groupsMap.has(gKey)) groupsMap.set(gKey, { label: gLabel, items: [] });
      groupsMap.get(gKey).items.push({ route: r, label: m.label || formatRouteLabel(r) });
    });
    const groupedCols = Array.from(groupsMap.values()).map((g) => `
      <div class="space-y-1">
        <div class="font-bold uppercase text-[9.5px] text-slate-400">${esc(g.label)}</div>
        <div class="flex flex-col gap-0.5 text-slate-600 font-medium">
          ${g.items.map((it) => `<span>${esc(it.label)}</span>`).join('')}
        </div>
      </div>
    `).join('');

    return `
      <div class="bg-white border border-slate-200 rounded-xl p-4 space-y-3 text-[10.5px]">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <div class="flex items-center gap-1.5 mb-1">
              ${d.logoUrl
                ? `<img src="${esc(d.logoUrl)}" alt="${esc(d.name)}" class="h-6 w-auto object-contain" />`
                : `<span class="w-5 h-5 rounded text-white text-[9px] font-extrabold inline-flex items-center justify-center" style="background:${esc(d.primary)}">${esc(d.initials)}</span>
              <span class="font-extrabold" style="color:${esc(d.navy)}">${esc(d.name)}</span>`}
            </div>
            <p class="text-slate-500 line-clamp-2">${esc(d.description)}</p>
          </div>
          <div class="md:col-span-3 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            ${groupedCols}
          </div>
        </div>
        <div class="pt-2 border-t border-slate-100 flex items-center justify-between text-[9.5px] text-slate-400">
          <span>© ${d.year} ${esc(d.name)}. Powered by @enterprise/ds-ui.</span>
          <span>Status: ${esc(d.status)}</span>
        </div>
      </div>
    `;
  }

  function renderHeaderWireframe(id) {
    if (id === 'random') {
      return `<div class="h-10 rounded-lg border border-dashed border-emerald-400 bg-emerald-50/60 px-2.5 flex items-center justify-between"><div class="flex items-center gap-1.5"><span class="w-4 h-4 rounded bg-emerald-600"></span><span class="w-12 h-2 rounded bg-emerald-700/40"></span></div><span class="text-[10px] font-bold text-emerald-700">Auto-Shuffle Pool</span></div>`;
    }
    if (id === 'centered-brand') {
      return `<div class="h-10 rounded-lg border border-slate-200 bg-white px-2.5 flex items-center justify-between"><div class="flex gap-1"><span class="w-5 h-1.5 rounded bg-slate-300"></span><span class="w-5 h-1.5 rounded bg-slate-300"></span></div><div class="flex items-center gap-1"><span class="w-4 h-4 rounded-full bg-slate-800"></span><span class="w-10 h-2 rounded bg-slate-700"></span></div><span class="w-8 h-3.5 rounded bg-emerald-500"></span></div>`;
    }
    if (id === 'command-navy') {
      return `<div class="h-10 rounded-lg border border-slate-200 overflow-hidden bg-white flex flex-col"><div class="h-3.5 bg-slate-800 px-2 flex items-center justify-between"><span class="w-10 h-1 rounded bg-white/40"></span><span class="w-8 h-1 rounded bg-white/40"></span></div><div class="flex-1 px-2.5 flex items-center justify-between"><span class="w-12 h-2 rounded bg-slate-700"></span><div class="flex gap-1"><span class="w-5 h-1.5 rounded bg-slate-300"></span><span class="w-5 h-1.5 rounded bg-slate-300"></span></div></div></div>`;
    }
    if (id === 'announcement-banner') {
      return `<div class="h-10 rounded-lg border border-slate-200 overflow-hidden bg-white flex flex-col"><div class="h-3 bg-emerald-600 flex items-center justify-center"><span class="w-20 h-1 rounded bg-white/70"></span></div><div class="flex-1 px-2.5 flex items-center justify-between"><span class="w-10 h-2 rounded bg-slate-700"></span><div class="flex gap-1"><span class="w-5 h-1.5 rounded bg-slate-300"></span><span class="w-6 h-3 rounded bg-slate-800"></span></div></div></div>`;
    }
    if (id === 'floating-pill-dock') {
      return `<div class="h-10 rounded-lg bg-slate-100 px-2 flex items-center"><div class="w-full h-7 rounded-full bg-white border border-slate-200 px-2 flex items-center justify-between"><span class="w-4 h-4 rounded-full bg-emerald-600"></span><div class="flex gap-1 bg-slate-100 px-1.5 py-0.5 rounded-full"><span class="w-4 h-1.5 rounded-full bg-white"></span><span class="w-4 h-1.5 rounded-full bg-slate-300"></span></div><span class="w-7 h-3 rounded-full bg-slate-800"></span></div></div>`;
    }
    if (id === 'clean-app-bar') {
      return `<div class="rounded-lg border border-slate-200 bg-white px-3.5 py-2 flex items-center justify-between gap-3"><div class="flex items-center gap-3 min-w-0"><span class="w-6 h-6 rounded-lg text-white text-[10px] font-extrabold flex items-center justify-center shrink-0" style="background:${esc(d.primary)};">${esc(d.initials)}</span><div class="flex items-center gap-1.5 text-[11px] font-semibold">${d.routes.map((r, i) => `<span class="px-2.5 py-1 rounded-full ${i === 0 ? 'font-bold text-slate-900' : 'text-slate-600'}" style="${i === 0 ? `background:${esc(d.primary)}22;` : ''}">${esc(r === '/' ? 'Dashboard' : r.replace('/', ''))}</span>`).join('')}</div></div><div class="flex items-center gap-2 px-2.5 py-1 rounded-full border border-slate-200 bg-slate-50/70 shrink-0"><span class="w-5 h-5 rounded-full bg-slate-200 text-slate-600 text-[10px] font-bold flex items-center justify-center">A</span><div class="leading-tight"><div class="text-[10.5px] font-bold text-slate-800">Admin User</div><div class="text-[9px] text-slate-400">admin</div></div><span class="text-[10px] text-slate-400">⌄</span></div></div>`;
    }
    if (id === 'clean-app-bar') {
      return `<div class="h-10 rounded-lg border border-slate-200 bg-white px-2.5 flex items-center justify-between"><div class="flex items-center gap-2"><span class="w-4 h-4 rounded bg-emerald-600"></span><span class="w-10 h-4 rounded-full bg-amber-100"></span><span class="w-10 h-2 rounded bg-slate-200"></span></div><span class="w-14 h-5 rounded-full border border-slate-200 bg-slate-50"></span></div>`;
    }
    if (id === 'editorial-masthead') {
      return `<div class="h-10 rounded-lg border border-slate-200 bg-white overflow-hidden flex flex-col"><div class="flex-1 px-2.5 flex items-center justify-between"><span class="w-14 h-2.5 rounded bg-slate-800"></span><span class="w-6 h-2.5 rounded bg-emerald-500"></span></div><div class="h-3.5 bg-slate-50 border-t border-slate-100 px-2.5 flex items-end gap-2"><span class="w-6 h-1.5 border-b-2 border-emerald-600"></span><span class="w-6 h-1.5"></span><span class="w-6 h-1.5"></span></div></div>`;
    }
    return `<div class="h-10 rounded-lg border border-slate-200 bg-white px-2.5 flex items-center justify-between"><div class="flex items-center gap-1.5"><span class="w-4 h-4 rounded bg-emerald-600"></span><span class="w-12 h-2 rounded bg-slate-700"></span></div><div class="flex gap-1"><span class="w-5 h-2 rounded bg-emerald-500"></span><span class="w-5 h-2 rounded bg-slate-200"></span></div><span class="w-8 h-3.5 rounded bg-emerald-600"></span></div>`;
  }

  function renderFooterWireframe(id) {
    if (id === 'random') {
      return `<div class="h-11 rounded-lg border border-dashed border-emerald-400 bg-emerald-50/60 px-2.5 flex items-center justify-between"><div class="flex items-center gap-1.5"><span class="w-4 h-4 rounded bg-emerald-600"></span><span class="w-12 h-2 rounded bg-emerald-700/40"></span></div><span class="text-[10px] font-bold text-emerald-700">Auto-Shuffle Pool</span></div>`;
    }
    if (id === 'minimal-single-bar') {
      return `<div class="h-11 rounded-lg border border-slate-200 bg-white px-2.5 flex items-center justify-between"><span class="w-14 h-2 rounded bg-slate-700"></span><div class="flex gap-1.5"><span class="w-5 h-1.5 rounded bg-slate-300"></span><span class="w-5 h-1.5 rounded bg-slate-300"></span></div><span class="w-8 h-3 rounded-full bg-slate-100"></span></div>`;
    }
    if (id === 'navy-cta-footer') {
      return `<div class="h-11 rounded-lg bg-slate-800 p-1.5 flex flex-col justify-between"><div class="h-4 rounded bg-white/15 px-1.5 flex items-center justify-between"><span class="w-14 h-1.5 rounded bg-white/70"></span><span class="w-6 h-2.5 rounded bg-emerald-500"></span></div><div class="flex justify-between px-1"><span class="w-10 h-1 rounded bg-white/40"></span><span class="w-8 h-1 rounded bg-white/40"></span></div></div>`;
    }
    if (id === 'centered-stack') {
      return `<div class="h-11 rounded-lg border border-slate-200 bg-white p-1.5 flex flex-col items-center justify-center gap-1"><span class="w-12 h-2 rounded bg-slate-700"></span><div class="flex gap-1"><span class="w-5 h-2 rounded-full bg-slate-200"></span><span class="w-5 h-2 rounded-full bg-slate-200"></span><span class="w-5 h-2 rounded-full bg-slate-200"></span></div></div>`;
    }
    if (id === 'telemetry-bar') {
      return `<div class="h-11 rounded-lg bg-slate-900 p-1.5 flex flex-col justify-between"><div class="flex justify-between px-1"><span class="w-12 h-1.5 rounded bg-white/70"></span><span class="w-8 h-1.5 rounded bg-slate-700"></span></div><div class="flex gap-1 px-1"><span class="w-6 h-2 rounded bg-emerald-500/70"></span><span class="w-6 h-2 rounded bg-sky-500/70"></span><span class="w-8 h-2 rounded bg-slate-700"></span></div></div>`;
    }
    if (id === 'newsletter-split') {
      return `<div class="h-11 rounded-lg border border-slate-200 bg-white p-1.5 grid grid-cols-12 gap-1.5 items-center"><div class="col-span-7 h-7 rounded bg-slate-100 px-1.5 flex items-center gap-1"><span class="flex-1 h-3 rounded bg-white border border-slate-200"></span><span class="w-6 h-3 rounded bg-emerald-600"></span></div><div class="col-span-5 grid grid-cols-2 gap-1"><span class="h-2 rounded bg-slate-300"></span><span class="h-2 rounded bg-slate-300"></span><span class="h-2 rounded bg-slate-200"></span><span class="h-2 rounded bg-slate-200"></span></div></div>`;
    }
    return `<div class="h-11 rounded-lg border border-slate-200 bg-white p-1.5 grid grid-cols-4 gap-1.5 items-center"><div class="space-y-1"><span class="block w-8 h-2 rounded bg-slate-700"></span><span class="block w-10 h-1 rounded bg-slate-300"></span></div><div class="space-y-1"><span class="block w-7 h-1.5 rounded bg-slate-300"></span><span class="block w-6 h-1.5 rounded bg-slate-200"></span></div><div class="space-y-1"><span class="block w-7 h-1.5 rounded bg-slate-300"></span><span class="block w-6 h-1.5 rounded bg-slate-200"></span></div><div class="space-y-1"><span class="block w-7 h-1.5 rounded bg-slate-300"></span><span class="block w-6 h-1.5 rounded bg-slate-200"></span></div></div>`;
  }

  function renderSidebarPreview(templateId, tenant, opts = {}) {
    const ctx = buildTenantContext(tenant);
    const id = templateId === 'random'
      ? resolveRandomId('sidebar', 'random', ctx.slug)
      : (templateId || 'classic-card');
    const radius = esc(ctx.radius || '8px');
    const routes = ctx.routes;
    const sideNav = (itemFn) => renderSideNavTree(ctx.sideNav, itemFn);
    const density = esc(tenant?.theme?.density || 'standard');

    const routeLabel = (r) => (r === '/' ? '/ (Home Overview)' : esc(r));
    const randomBadge = opts.showRandomTag || templateId === 'random'
      ? `<div class="mb-1.5 text-[9px] font-bold uppercase tracking-wider text-emerald-700">Random Pick → ${esc(SIDEBAR_TEMPLATES.find((s) => s.id === id)?.name || id)}</div>`
      : '';

    if (id === 'dark-rail') {
      return `
        <div class="rounded-xl bg-slate-900 border border-slate-800 text-slate-100 p-3 space-y-2.5 shadow-sm">
          ${randomBadge}
          <div class="text-[9.5px] font-bold uppercase tracking-wider text-slate-400">Tenant Routes</div>
          <div class="space-y-1">
            ${sideNav((r, idx) => `
              <div class="flex items-center justify-between px-2.5 py-1.5 text-[11px] font-semibold" style="border-radius:${radius};${idx === 0 ? `background:${esc(ctx.primary)};color:#fff;` : 'color:#cbd5e1;background:rgba(30,41,59,0.55);'}">
                <span class="truncate">${routeLabel(r)}</span><span class="text-[10px] opacity-80">→</span>
              </div>
            `)}
          </div>
          <div class="pt-2 border-t border-slate-800 space-y-1 text-[10px]">
            <div class="flex items-center justify-between"><span class="text-slate-400">Primary</span><span class="font-mono font-bold px-1.5 py-0.5 rounded text-white" style="background:${esc(ctx.primary)}">${esc(ctx.primary)}</span></div>
            <div class="flex items-center justify-between"><span class="text-slate-400">Shape</span><span class="font-mono text-slate-300">${radius} · ${density}</span></div>
          </div>
        </div>`;
    }

    if (id === 'navy-brand-panel') {
      return `
        <div class="rounded-xl text-white p-3 space-y-2.5 shadow-sm border border-white/10" style="background:linear-gradient(180deg, ${esc(ctx.navy)} 0%, #071936 100%);">
          ${randomBadge}
          <div class="flex items-center gap-2 pb-2 border-b border-white/15">
            <span class="w-6 h-6 rounded-md flex items-center justify-center text-[10px] font-extrabold text-white shrink-0" style="background:${esc(ctx.primary)}">${esc(ctx.initials)}</span>
            <div class="min-w-0">
              <div class="text-[11px] font-bold truncate">${esc(ctx.name)}</div>
              <div class="text-[9px] text-white/65 truncate">${routes.length} Active Routes</div>
            </div>
          </div>
          <div class="space-y-1">
            ${sideNav((r, idx) => `
              <div class="flex items-center justify-between px-2.5 py-1.5 text-[11px] font-semibold" style="border-radius:${radius};${idx === 0 ? `background:${esc(ctx.primary)};color:#fff;` : 'background:rgba(255,255,255,0.08);color:rgba(255,255,255,0.88);'}">
                <span class="truncate">${routeLabel(r)}</span><span class="text-[10px] opacity-80">→</span>
              </div>
            `)}
          </div>
          <div class="pt-1.5 border-t border-white/15 flex items-center justify-between text-[10px] text-white/75">
            <span>Tokens</span><span class="font-mono">${esc(ctx.primary)} · ${density}</span>
          </div>
        </div>`;
    }

    if (id === 'slim-icon-rail') {
      const icons = ['⌂', '▤', '◉', '⚙'];
      return `
        <div class="flex items-stretch gap-2">
          <div class="w-12 rounded-xl bg-white border border-slate-200 p-1.5 flex flex-col items-center justify-between gap-2 shadow-sm shrink-0">
            <span class="w-7 h-7 rounded-lg flex items-center justify-center text-[10px] font-extrabold text-white" style="background:${esc(ctx.navy)}">${esc(ctx.initials)}</span>
            <div class="space-y-1.5 flex flex-col items-center">
              ${routes.map((r, idx) => `
                <span title="${routeLabel(r)}" class="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold" style="${idx === 0 ? `background:${esc(ctx.primary)};color:#fff;` : 'background:#f1f5f9;color:#475569;'}">${icons[idx % icons.length]}</span>
              `).join('')}
            </div>
            <span class="w-5 h-5 rounded-full border border-slate-200" style="background:${esc(ctx.primary)}"></span>
          </div>
          <div class="flex-1 rounded-xl border border-dashed border-slate-200 bg-slate-50/70 p-2.5 flex flex-col justify-center">
            ${randomBadge}
            <div class="text-[11px] font-bold text-slate-700">64px Slim Icon Dock</div>
            <div class="text-[10px] text-slate-500 mt-0.5">${routes.map((r) => esc(r)).join(' · ')}</div>
            <div class="text-[10px] font-mono text-slate-400 mt-1">${esc(ctx.primary)} · ${radius}</div>
          </div>
        </div>`;
    }

    if (id === 'floating-pill-nav') {
      return `
        <div class="p-2.5 space-y-2">
          ${randomBadge}
          <div class="text-[9.5px] font-bold uppercase tracking-wider text-slate-400">Navigation</div>
          <div class="space-y-1">
            ${sideNav((r, idx) => `
              <div class="flex items-center justify-between px-2.5 py-1.5 text-[11px] font-semibold" style="border-radius:9999px;${idx === 0 ? `background:${esc(ctx.primary)}18;color:${esc(ctx.primary)};border-left:3px solid ${esc(ctx.primary)};` : 'color:#334155;'}">
                <span class="truncate">${routeLabel(r)}</span>
                <span class="w-1.5 h-1.5 rounded-full" style="background:${idx === 0 ? esc(ctx.primary) : '#cbd5e1'}"></span>
              </div>
            `)}
          </div>
          <div class="pt-1.5 flex items-center gap-1.5 text-[10px] text-slate-500">
            <span class="w-2.5 h-2.5 rounded-full" style="background:${esc(ctx.primary)}"></span>
            <span class="font-mono">${esc(ctx.primary)}</span>
            <span>·</span>
            <span>${density}</span>
          </div>
        </div>`;
    }

    if (id === 'grouped-workspace-tree') {
      return `
        <div class="rounded-xl bg-white border border-slate-200 p-3 space-y-2 shadow-sm">
          ${randomBadge}
          <div class="flex items-center justify-between">
            <span class="text-[9.5px] font-bold uppercase tracking-wider text-slate-400">Workspace Tree</span>
            <span class="px-1.5 py-0.5 rounded bg-slate-100 text-[9.5px] font-bold text-slate-600">${routes.length}</span>
          </div>
          <div class="space-y-1 pl-1.5 border-l-2 border-slate-200">
            ${sideNav((r, idx) => `
              <div class="flex items-center justify-between px-2 py-1 text-[11px] font-semibold" style="border-radius:${radius};${idx === 0 ? `background:${esc(ctx.navy)};color:#fff;` : 'color:#334155;background:#f8fafc;'}">
                <span class="truncate">${routeLabel(r)}</span>
                <span class="text-[9px] opacity-75">→</span>
              </div>
            `)}
          </div>
          <div class="pt-2 border-t border-slate-100 flex items-center justify-between text-[10px]">
            <span class="font-semibold text-slate-600">@enterprise/ds-ui</span>
            <span class="font-mono font-bold px-1.5 py-0.5 rounded text-white" style="background:${esc(ctx.primary)}">${esc(ctx.primary)}</span>
          </div>
        </div>`;
    }

    if (id === 'none') {
      return `
        <div class="rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-3 text-center space-y-1">
          <div class="text-[10px] font-bold uppercase tracking-wider text-slate-500">Full-Width Mode</div>
          <div class="text-[11px] text-slate-500">Sidebar hidden for landing &amp; marketing pages</div>
        </div>`;
    }

    // Default: classic-card (matches user screenshot)
    return `
      <div class="rounded-xl bg-white border border-slate-200 p-3 space-y-2.5 shadow-sm">
        ${randomBadge}
        <div class="text-[9.5px] font-bold uppercase tracking-wider text-slate-400">Tenant Routes</div>
        <div class="space-y-1">
          ${sideNav((r, idx) => `
            <div class="flex items-center justify-between px-2.5 py-1.5 text-[11px] font-semibold" style="border-radius:${radius};${idx === 0 ? `background:${esc(ctx.primary)};color:#fff;` : 'color:#1e293b;background:#f8fafc;'}">
              <span class="truncate">${routeLabel(r)}</span>
              <span class="text-[10px] opacity-80">→</span>
            </div>
          `)}
        </div>
        <div class="pt-2 border-t border-slate-100 space-y-1 text-[10px]">
          <div class="flex items-center justify-between">
            <span class="font-bold uppercase tracking-wider text-slate-400 text-[9px]">Tenant Tokens</span>
            <span class="font-semibold" style="color:${esc(ctx.primary)}">Edit Tokens ↗</span>
          </div>
          <div class="flex items-center justify-between"><span class="text-slate-600">Primary</span><span class="font-mono font-bold px-1.5 py-0.5 rounded-full text-white" style="background:${esc(ctx.primary)}">${esc(ctx.primary)}</span></div>
          <div class="flex items-center justify-between"><span class="text-slate-600">Navy</span><span class="font-mono font-bold px-1.5 py-0.5 rounded-full text-white" style="background:${esc(ctx.navy)}">${esc(ctx.navy)}</span></div>
          <div class="flex items-center justify-between text-slate-500"><span>Shape / Density</span><span class="font-mono">${radius} · ${density}</span></div>
        </div>
      </div>`;
  }

  // Short " · Heading, Button" label of what a grid/flex cell contains.
  function cellBlockSummary(it) {
    const blocks = Array.isArray(it?.blocks) ? it.blocks : [];
    const names = blocks.map((b) => {
      const el = UI_ELEMENT_TEMPLATES.find((e) => e.id === b.component);
      const widgetNames = { card: 'Card', kpi: 'KPI', button: 'Button', pill: 'Pill', input: 'Input', avatar: 'Avatar', alert: 'Alert', media: 'Media', html: 'HTML' };
      return el ? el.name : (widgetNames[b.component] || b.component || 'Card');
    });
    return names.length ? `<span class="ml-1 font-normal text-slate-500">· ${esc(names.join(', '))}</span>` : '';
  }

  function renderCellBlocksInspector(secIdx, selCell, selItem) {
    const blocks = Array.isArray(selItem?.blocks) && selItem.blocks.length
      ? selItem.blocks
      : [{ component: selItem?.component || 'card', title: selItem?.title || '', html: '' }];
    const widgetOpts = [['card', 'Card'], ['kpi', 'KPI Metric'], ['button', 'Button'], ['pill', 'Status Pill'], ['input', 'Input'], ['avatar', 'Avatar'], ['alert', 'Alert'], ['media', 'Media'], ['html', 'Custom HTML']];
    const elementOpts = UI_ELEMENT_TEMPLATES.map((e) => [e.id, e.name]);
    const optionList = (cur) => `
      <optgroup label="Widgets">${widgetOpts.map(([v, l]) => `<option value="${v}" ${cur === v ? 'selected' : ''}>${l}</option>`).join('')}</optgroup>
      <optgroup label="Text & Content Elements">${elementOpts.map(([v, l]) => `<option value="${v}" ${cur === v ? 'selected' : ''}>${esc(l)}</option>`).join('')}</optgroup>`;
    const ctl = 'rounded border border-violet-200 bg-white px-1.5 py-0.5 text-[10px]';
    const attrs = (bIdx) => `data-fg-idx="${secIdx}" data-fg-cell="${selCell}" data-fg-bidx="${bIdx}"`;
    // Style + content fields for a basic UI element placed in a cell.
    const elementEditor = (b, bIdx) => {
      const def = UI_ELEMENT_TEMPLATES.find((e) => e.id === b.component);
      if (!def) return '';
      const pr = { ...(def.defaults || {}), ...(b.props || {}) };
      const variant = def.variants.some((v) => v.id === b.variant) ? b.variant : def.variants[0].id;
      const variantSel = def.variants.length > 1
        ? `<select data-fg-block-prop="variant" ${attrs(bIdx)} class="${ctl}">${def.variants.map((v) => `<option value="${esc(v.id)}" ${v.id === variant ? 'selected' : ''}>${esc(v.name)}</option>`).join('')}</select>`
        : '';
      const fields = (def.fields || []).filter((f) => !f.variants || f.variants.includes(variant)).map((f) => {
        const a = `data-fg-block-elprop="${esc(f.key)}" ${attrs(bIdx)} title="${esc(f.label)}"`;
        const val = pr[f.key] ?? '';
        if (f.type === 'textarea') {
          return `<textarea ${a} rows="3" placeholder="${esc(f.label)}" class="w-full ${ctl} ${def.id === 'el-code' ? 'font-mono' : ''}">${esc(val)}</textarea>`;
        }
        if (f.type === 'richtext') {
          const btnCls = 'px-1.5 py-0.5 rounded border border-slate-200 bg-white hover:bg-slate-100 text-[10.5px] font-bold text-slate-700 cursor-pointer';
          const exec = (cmd, arg = null) => `event.preventDefault();const ed=this.closest('.ds-rte-wrap').querySelector('[contenteditable]');ed.focus();document.execCommand('${cmd}',false,${arg ? `'${arg}'` : 'null'});ed.dispatchEvent(new Event('input',{bubbles:true}));`;
          const linkExec = `event.preventDefault();const u=prompt('Enter URL (https://...)','https://');if(u){const ed=this.closest('.ds-rte-wrap').querySelector('[contenteditable]');ed.focus();document.execCommand('createLink',false,u);ed.dispatchEvent(new Event('input',{bubbles:true}));}`;
          return `
            <div class="ds-rte-wrap w-full rounded-lg border border-violet-200 bg-white overflow-hidden">
              <div class="flex flex-wrap items-center gap-1 px-2 py-1 bg-slate-50 border-b border-slate-200">
                <button type="button" class="${btnCls}" title="Bold" onmousedown="${exec('bold')}">B</button>
                <button type="button" class="${btnCls} italic" title="Italic" onmousedown="${exec('italic')}">I</button>
                <button type="button" class="${btnCls} underline" title="Underline" onmousedown="${exec('underline')}">U</button>
                <button type="button" class="${btnCls} line-through" title="Strikethrough" onmousedown="${exec('strikeThrough')}">S</button>
                <span class="w-px h-3.5 bg-slate-200 mx-0.5"></span>
                <button type="button" class="${btnCls}" title="Heading 2" onmousedown="${exec('formatBlock', 'H2')}">H2</button>
                <button type="button" class="${btnCls}" title="Heading 3" onmousedown="${exec('formatBlock', 'H3')}">H3</button>
                <button type="button" class="${btnCls}" title="Paragraph" onmousedown="${exec('formatBlock', 'P')}">P</button>
                <span class="w-px h-3.5 bg-slate-200 mx-0.5"></span>
                <button type="button" class="${btnCls}" title="Bullet List" onmousedown="${exec('insertUnorderedList')}">• List</button>
                <button type="button" class="${btnCls}" title="Numbered List" onmousedown="${exec('insertOrderedList')}">1. List</button>
                <button type="button" class="${btnCls}" title="Insert Link" onmousedown="${linkExec}">🔗</button>
                <button type="button" class="${btnCls} text-red-600" title="Clear Formatting" onmousedown="${exec('removeFormat')}">Clear</button>
              </div>
              <div contenteditable="true" class="min-h-[90px] max-h-[240px] overflow-y-auto px-2.5 py-2 text-xs text-slate-800 leading-relaxed focus:outline-none [&_h2]:text-base [&_h2]:font-bold [&_h3]:text-sm [&_h3]:font-bold [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_a]:text-emerald-700 [&_a]:underline" oninput="const ta=this.nextElementSibling;ta.value=this.innerHTML;ta.dispatchEvent(new Event('input',{bubbles:true}));">${val || ''}</div>
              <textarea ${a} class="hidden">${esc(val)}</textarea>
            </div>
          `;
        }
        if (f.type === 'select') {
          return `<select ${a} class="${ctl}">${f.options.map((o) => `<option value="${esc(o)}" ${o === (val || f.options[0]) ? 'selected' : ''}>${esc(f.label)}: ${esc(o)}</option>`).join('')}</select>`;
        }
        return `<input type="text" ${a} value="${esc(val)}" placeholder="${esc(f.label)}" class="flex-1 min-w-[110px] ${ctl}" />`;
      });
      return `<div class="w-full flex flex-wrap items-center gap-1.5 pl-1">${variantSel}${fields.join('')}</div>`;
    };
    return `
      <div class="w-full pt-1.5 mt-1 border-t border-violet-200/70 space-y-1.5">
        <div class="flex items-center justify-between">
          <span class="text-[9.5px] font-bold uppercase tracking-wider text-violet-700">Cell Elements (${blocks.length})</span>
          <button type="button" data-fg-add-block="1" data-fg-idx="${secIdx}" data-fg-cell="${selCell}" class="px-2 py-0.5 rounded bg-violet-600 text-white text-[10px] font-bold cursor-pointer">+ Add Element</button>
        </div>
        ${blocks.map((b, bIdx) => {
          const comp = b.component || 'card';
          const isEl = comp.startsWith('el-');
          return `
          <div class="flex flex-wrap items-center gap-1.5 bg-white/80 p-1 rounded border border-violet-200/60">
            <select data-fg-block-prop="component" ${attrs(bIdx)} class="rounded border border-violet-200 bg-white px-1 py-0.5 text-[10px]">
              ${optionList(comp)}
            </select>
            ${isEl
              ? '<span class="flex-1"></span>'
              : comp === 'html'
                ? `<textarea data-fg-block-prop="html" ${attrs(bIdx)} rows="2" placeholder="<div class='p-2'>Custom HTML...</div>" class="flex-1 min-w-[140px] rounded border border-violet-200 bg-white px-1.5 py-0.5 text-[10px] font-mono">${esc(b.html || '')}</textarea>`
                : `<input type="text" data-fg-block-prop="title" ${attrs(bIdx)} value="${esc(b.title || '')}" placeholder="Label..." class="flex-1 min-w-[90px] rounded border border-violet-200 bg-white px-1.5 py-0.5 text-[10px]" />`
            }
            ${blocks.length > 1 ? `<button type="button" data-fg-remove-block="${bIdx}" data-fg-idx="${secIdx}" data-fg-cell="${selCell}" class="px-1.5 py-0.5 rounded bg-red-50 text-red-600 text-[10px] font-bold cursor-pointer">✕</button>` : ''}
            ${isEl ? elementEditor(b, bIdx) : ''}
          </div>`;
        }).join('')}
      </div>`;
  }

  // ---- Basic UI element helpers (mirrored in ds-ui UiElement.tsx) ----
  function elLines(body) {
    return String(body ?? '').split('\n').map((l) => l.trim()).filter(Boolean);
  }
  function elTags(body) {
    return String(body ?? '').split(/[,\n]/).map((l) => l.trim()).filter(Boolean);
  }
  function elSafeUrl(url) {
    const u = String(url ?? '').trim();
    return /^(https?:\/\/|\/|#|mailto:)/i.test(u) ? u : '';
  }

  function renderElementPreview(type, variant, tenant, props = {}) {
    const ctx = buildTenantContext(tenant);
    const def = UI_ELEMENT_TEMPLATES.find((e) => e.id === type) || {};
    const pr = { ...(def.defaults || {}), ...(props || {}) };
    const v = variant || def.variants?.[0]?.id;
    const p = esc(ctx.primary);
    const n = esc(ctx.navy);
    const align = ['center', 'right'].includes(pr.align) ? pr.align : 'left';
    const alignCls = align === 'center' ? 'text-center' : align === 'right' ? 'text-right' : 'text-left';
    const justifyCls = align === 'center' ? 'justify-center' : align === 'right' ? 'justify-end' : 'justify-start';
    const wrap = (inner, extra = '') => `<div class="rounded-xl bg-white border border-slate-200 px-3.5 py-3 ${extra}">${inner}</div>`;
    const titleHtml = pr.title ? `<div class="text-[11px] font-bold text-slate-800 mb-1.5">${esc(pr.title)}</div>` : '';

    if (type === 'el-richtext') {
      const content = pr.html || '<p>Formatted rich text content.</p>';
      const inner = `<div class="text-xs text-slate-700 leading-relaxed space-y-1.5 [&_h2]:text-base [&_h2]:font-extrabold [&_h2]:text-[var(--ds-brand-navy)] [&_h3]:text-sm [&_h3]:font-bold [&_h3]:text-[var(--ds-brand-navy)] [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_a]:underline">${content}</div>`;
      return v === 'card' ? wrap(inner) : `<div class="px-1 py-1">${inner}</div>`;
    }
    if (type === 'el-heading') {
      if (v === 'eyebrow') {
        return wrap(`<div class="${alignCls} space-y-1">
          <div class="text-[9px] font-bold uppercase tracking-wider" style="color:${p}">${esc(pr.badge)}</div>
          <div class="text-sm font-extrabold" style="color:${n}">${esc(pr.text)}</div>
          <div class="text-[10px] text-slate-500">${esc(pr.subtitle)}</div>
        </div>`);
      }
      const size = { h1: 'text-lg', h2: 'text-sm', h3: 'text-xs', h4: 'text-[11px]' }[v] || 'text-sm';
      return wrap(`<div class="${alignCls} ${size} font-extrabold leading-tight" style="color:${n}">${esc(pr.text)}</div>`);
    }
    if (type === 'el-paragraph') {
      const paras = String(pr.body ?? '').split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean);
      const size = v === 'lead' ? 'text-xs text-slate-700' : v === 'small' ? 'text-[9px] text-slate-400' : 'text-[10px] text-slate-600';
      const inner = paras.map((t) => `<p class="${size} leading-relaxed">${esc(t)}</p>`).join('');
      return wrap(v === 'two-col'
        ? `<div class="grid grid-cols-2 gap-3 ${alignCls}">${inner}</div>`
        : `<div class="space-y-1.5 ${alignCls}">${inner}</div>`);
    }
    if (type === 'el-list') {
      const items = elLines(pr.body);
      const marker = (i) => v === 'numbered'
        ? `<span class="shrink-0 w-4 h-4 rounded-full text-[8px] font-bold text-white flex items-center justify-center" style="background:${p}">${i + 1}</span>`
        : v === 'check'
          ? `<span class="shrink-0 font-bold" style="color:${p}">✓</span>`
          : v === 'arrow'
            ? `<span class="shrink-0 font-bold" style="color:${p}">→</span>`
            : `<span class="shrink-0 w-1.5 h-1.5 mt-1 rounded-full" style="background:${p}"></span>`;
      return wrap(`${titleHtml}<ul class="space-y-1">${items.map((t, i) => `<li class="flex items-start gap-1.5 text-[10px] text-slate-600">${marker(i)}<span>${esc(t)}</span></li>`).join('')}</ul>`);
    }
    if (type === 'el-quote') {
      if (v === 'pull') {
        return wrap(`<div class="text-center space-y-1"><div class="text-lg leading-none font-serif" style="color:${p}">&ldquo;</div><div class="text-xs font-semibold italic text-slate-800">${esc(pr.body)}</div>${pr.subtitle ? `<div class="text-[9px] font-bold text-slate-400 uppercase tracking-wider">— ${esc(pr.subtitle)}</div>` : ''}</div>`);
      }
      return wrap(`<div class="pl-3 border-l-4 space-y-1" style="border-color:${p}"><div class="text-[10.5px] italic text-slate-700">${esc(pr.body)}</div>${pr.subtitle ? `<div class="text-[9px] font-bold text-slate-400">— ${esc(pr.subtitle)}</div>` : ''}</div>`);
    }
    if (type === 'el-callout') {
      const tones = {
        info: ['bg-sky-50 border-sky-200 text-sky-900', 'ℹ'],
        success: ['bg-emerald-50 border-emerald-200 text-emerald-900', '✓'],
        warning: ['bg-amber-50 border-amber-200 text-amber-900', '!'],
        danger: ['bg-red-50 border-red-200 text-red-900', '✕']
      };
      const [cls, icon] = tones[v] || tones.info;
      return `<div class="rounded-xl border px-3 py-2.5 flex items-start gap-2 ${cls}"><span class="shrink-0 w-4 h-4 rounded-full bg-white/70 text-[9px] font-extrabold flex items-center justify-center">${icon}</span><div class="min-w-0"><div class="text-[10.5px] font-bold">${esc(pr.title)}</div><div class="text-[10px] opacity-90">${esc(pr.body)}</div></div></div>`;
    }
    if (type === 'el-button') {
      const btn = (label, kind) => kind === 'primary'
        ? `<span class="px-3 py-1.5 rounded-md text-[10px] font-bold text-white" style="background:${p}">${esc(label)}</span>`
        : kind === 'secondary'
          ? `<span class="px-3 py-1.5 rounded-md text-[10px] font-bold bg-slate-100" style="color:${n}">${esc(label)}</span>`
          : kind === 'outline'
            ? `<span class="px-3 py-1.5 rounded-md text-[10px] font-bold border" style="border-color:${p};color:${p}">${esc(label)}</span>`
            : `<span class="text-[10px] font-bold underline underline-offset-2" style="color:${p}">${esc(label)} →</span>`;
      const inner = v === 'pair' ? btn(pr.text, 'primary') + btn(pr.secondaryCta, 'secondary') : btn(pr.text, v);
      return wrap(`<div class="flex flex-wrap items-center gap-2 ${justifyCls}">${inner}</div>`);
    }
    if (type === 'el-badges') {
      const tags = elTags(pr.body);
      return wrap(`<div class="flex flex-wrap gap-1.5 ${justifyCls}">${tags.map((t) => v === 'outline'
        ? `<span class="px-2 py-0.5 rounded-md border border-slate-300 text-[9.5px] font-semibold text-slate-600">${esc(t)}</span>`
        : `<span class="px-2 py-0.5 rounded-full text-[9.5px] font-bold text-white" style="background:${p}">${esc(t)}</span>`).join('')}</div>`);
    }
    if (type === 'el-image') {
      const ratio = v === 'square' ? 'aspect-square max-w-[160px] mx-auto' : v === 'banner' ? 'aspect-[21/9]' : 'aspect-video';
      const src = elSafeUrl(pr.src);
      const media = src
        ? `<img src="${esc(src)}" alt="${esc(pr.text)}" class="w-full ${ratio} object-cover rounded-lg" />`
        : `<div class="w-full ${ratio} rounded-lg flex items-center justify-center text-[10px] font-bold text-white" style="background:linear-gradient(135deg,${n},${p})">🖼 ${esc(pr.text || 'Image')}</div>`;
      return wrap(`${media}${pr.subtitle ? `<div class="text-[9px] text-slate-400 text-center mt-1">${esc(pr.subtitle)}</div>` : ''}`);
    }
    if (type === 'el-divider') {
      if (v === 'spacer-sm' || v === 'spacer-lg') {
        return `<div class="${v === 'spacer-lg' ? 'h-10' : 'h-5'} rounded-lg border border-dashed border-slate-200 bg-slate-50/60 flex items-center justify-center text-[9px] font-semibold text-slate-400">${v === 'spacer-lg' ? 'Large' : 'Small'} spacer</div>`;
      }
      if (v === 'labeled') {
        return `<div class="flex items-center gap-2 py-1.5"><span class="flex-1 h-px bg-slate-300"></span><span class="text-[9px] font-bold uppercase tracking-wider text-slate-400">${esc(pr.text)}</span><span class="flex-1 h-px bg-slate-300"></span></div>`;
      }
      return `<div class="py-1.5"><div class="border-t ${v === 'dashed' ? 'border-dashed' : ''} border-slate-300"></div></div>`;
    }
    if (type === 'el-card') {
      const href = elSafeUrl(pr.href);
      return `<div class="rounded-xl bg-white border border-slate-200 p-3 space-y-1 ${v === 'accent' ? 'border-l-4' : ''}" ${v === 'accent' ? `style="border-left-color:${p}"` : ''}>
        <div class="text-[11px] font-bold" style="color:${n}">${esc(pr.title)}</div>
        <div class="text-[10px] text-slate-500">${esc(pr.body)}</div>
        ${pr.text && href ? `<div class="text-[10px] font-bold" style="color:${p}">${esc(pr.text)} →</div>` : ''}
      </div>`;
    }
    if (type === 'el-keyvalue') {
      const rows = elLines(pr.body).map((l) => {
        const i = l.indexOf(':');
        return i === -1 ? [l, ''] : [l.slice(0, i).trim(), l.slice(i + 1).trim()];
      });
      const inner = v === 'grid'
        ? `<div class="grid grid-cols-2 gap-2">${rows.map(([k, val]) => `<div class="p-1.5 rounded-md bg-slate-50 border border-slate-100"><div class="text-[8.5px] font-bold uppercase text-slate-400">${esc(k)}</div><div class="text-[10px] font-semibold text-slate-800">${esc(val)}</div></div>`).join('')}</div>`
        : `<div class="divide-y divide-slate-100">${rows.map(([k, val]) => `<div class="flex justify-between gap-3 py-1 text-[10px]"><span class="text-slate-500">${esc(k)}</span><span class="font-semibold text-slate-800">${esc(val)}</span></div>`).join('')}</div>`;
      return wrap(titleHtml + inner);
    }
    if (type === 'el-table') {
      const rows = elLines(pr.body).map((l) => l.split(',').map((c) => c.trim()));
      const [head = [], ...body] = rows;
      const cell = v === 'bordered' ? 'border border-slate-200' : '';
      return wrap(`${titleHtml}<table class="w-full text-left text-[9.5px] ${v === 'bordered' ? 'border-collapse' : ''}">
        <thead><tr class="text-[8.5px] font-bold uppercase text-slate-400 ${v === 'bordered' ? 'bg-slate-50' : 'border-b border-slate-200'}">${head.map((h) => `<th class="py-1 px-1.5 ${cell}">${esc(h)}</th>`).join('')}</tr></thead>
        <tbody>${body.map((r, i) => `<tr class="${v === 'striped' && i % 2 ? 'bg-slate-50' : ''}">${head.map((_, ci) => `<td class="py-1 px-1.5 text-slate-600 ${cell}">${esc(r[ci] || '')}</td>`).join('')}</tr>`).join('')}</tbody>
      </table>`);
    }
    if (type === 'el-code') {
      const dark = v !== 'light';
      return `<div class="rounded-xl overflow-hidden border ${dark ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-slate-50'}">
        ${pr.text ? `<div class="px-3 py-1 text-[9px] font-mono font-semibold ${dark ? 'text-slate-400 border-b border-slate-800' : 'text-slate-500 border-b border-slate-200'}">${esc(pr.text)}</div>` : ''}
        <pre class="px-3 py-2 text-[9.5px] leading-relaxed font-mono overflow-x-auto ${dark ? 'text-slate-100' : 'text-slate-800'}">${esc(pr.body)}</pre>
      </div>`;
    }
    return wrap(`<div class="text-[10px] text-slate-400">Unknown element: ${esc(type)}</div>`);
  }

  function renderSectionPreview(type, variant, tenant, props = {}, secIdx = null) {
    if (String(type || '').startsWith('el-')) return renderElementPreview(type, variant, tenant, props);
    const ctx = buildTenantContext(tenant);
    const p = esc(ctx.primary);
    const n = esc(ctx.navy);
    const name = esc(ctx.name);
    if (type === 'hero') {
      if (variant === 'centered-gradient') {
        return `<div class="rounded-xl p-5 text-center text-white space-y-2" style="background:linear-gradient(135deg,${n},${p})">
          <div class="inline-block px-2 py-0.5 rounded-full text-[9px] font-bold bg-white/15 uppercase tracking-wider">${name} Platform</div>
          <div class="text-sm font-extrabold">Ship enterprise apps 10x faster</div>
          <div class="text-[10px] opacity-85 max-w-xs mx-auto">Unified design tokens, multi-tenant runtime, and production components.</div>
          <div class="pt-1 flex justify-center gap-2"><span class="px-2.5 py-1 rounded-md text-[10px] font-bold bg-white text-slate-900">Start Free</span><span class="px-2.5 py-1 rounded-md text-[10px] font-semibold border border-white/30">Book Demo</span></div>
        </div>`;
      }
      if (variant === 'product-launch') {
        return `<div class="rounded-xl border border-slate-200 bg-white p-4 space-y-2.5">
          <div class="flex items-center justify-between"><span class="px-2 py-0.5 rounded-full text-[9px] font-bold text-white" style="background:${p}">v2.0 Launch</span><span class="text-[10px] text-slate-400">${name}</span></div>
          <div class="text-sm font-extrabold text-slate-900">The modern workspace for ${name}</div>
          <div class="h-12 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-[10px] text-slate-400 font-semibold">Interactive Product Preview</div>
        </div>`;
      }
      return `<div class="rounded-xl border border-slate-200 bg-white p-4 grid grid-cols-12 gap-3 items-center">
        <div class="col-span-7 space-y-1.5">
          <span class="inline-block px-2 py-0.5 rounded-full text-[9px] font-bold text-white" style="background:${p}">SaaS Platform</span>
          <div class="text-sm font-extrabold text-slate-900 leading-tight">Build &amp; scale with ${name}</div>
          <div class="text-[10px] text-slate-500">Enterprise-ready workflows powered by your design system.</div>
          <div class="pt-1 flex gap-1.5"><span class="px-2.5 py-1 rounded-md text-[10px] font-bold text-white" style="background:${p}">Get Started</span><span class="px-2.5 py-1 rounded-md text-[10px] font-semibold bg-slate-100 text-slate-700">Live Demo</span></div>
        </div>
        <div class="col-span-5 h-20 rounded-lg flex items-center justify-center text-[10px] font-bold text-white" style="background:linear-gradient(135deg,${n},${p})">Hero Visual</div>
      </div>`;
    }
    if (type === 'features') {
      return `<div class="rounded-xl border border-slate-200 bg-white p-3.5 space-y-2">
        <div class="flex items-center justify-between"><span class="text-xs font-bold text-slate-800">Platform Capabilities</span><span class="text-[9px] text-slate-400">${esc(variant || 'bento-grid')}</span></div>
        <div class="grid grid-cols-3 gap-2">
          <div class="p-2 rounded-lg bg-slate-50 border border-slate-100"><div class="w-4 h-4 rounded mb-1" style="background:${p}"></div><div class="text-[10px] font-bold text-slate-800">Fast Setup</div><div class="text-[9px] text-slate-500">Deploy in minutes</div></div>
          <div class="p-2 rounded-lg bg-slate-50 border border-slate-100"><div class="w-4 h-4 rounded mb-1" style="background:${n}"></div><div class="text-[10px] font-bold text-slate-800">Token Sync</div><div class="text-[9px] text-slate-500">Live CSS variables</div></div>
          <div class="p-2 rounded-lg bg-slate-50 border border-slate-100"><div class="w-4 h-4 rounded mb-1" style="background:${p}"></div><div class="text-[10px] font-bold text-slate-800">Enterprise</div><div class="text-[9px] text-slate-500">SOC2 &amp; SSO ready</div></div>
        </div>
      </div>`;
    }
    if (type === 'pricing') {
      const cols = variant === 'two-tier' ? 2 : 3;
      return `<div class="rounded-xl border border-slate-200 bg-white p-3.5 space-y-2">
        <div class="text-xs font-bold text-slate-800 text-center">Simple, transparent pricing</div>
        <div class="grid grid-cols-${cols} gap-2">
          <div class="p-2 rounded-lg border border-slate-200 text-center"><div class="text-[10px] font-bold text-slate-700">Starter</div><div class="text-xs font-extrabold text-slate-900 mt-0.5">$29</div></div>
          <div class="p-2 rounded-lg text-center text-white" style="background:${n};border:1px solid ${p}"><div class="text-[10px] font-bold">Pro</div><div class="text-xs font-extrabold mt-0.5">$79</div></div>
          ${cols === 3 ? '<div class="p-2 rounded-lg border border-slate-200 text-center"><div class="text-[10px] font-bold text-slate-700">Enterprise</div><div class="text-xs font-extrabold text-slate-900 mt-0.5">Custom</div></div>' : ''}
        </div>
      </div>`;
    }
    if (type === 'testimonials') {
      return `<div class="rounded-xl border border-slate-200 bg-white p-3.5 space-y-2">
        <div class="text-xs font-bold text-slate-800">Trusted by product teams</div>
        <div class="grid grid-cols-2 gap-2">
          <div class="p-2 rounded-lg bg-slate-50 border border-slate-100 text-[10px] text-slate-600">"Cut our UI delivery time in half." <div class="font-bold text-slate-800 mt-1">— VP Engineering</div></div>
          <div class="p-2 rounded-lg bg-slate-50 border border-slate-100 text-[10px] text-slate-600">"Seamless multi-tenant theming." <div class="font-bold text-slate-800 mt-1">— Design Lead</div></div>
        </div>
      </div>`;
    }
    if (type === 'faq') {
      return `<div class="rounded-xl border border-slate-200 bg-white p-3.5 space-y-1.5">
        <div class="text-xs font-bold text-slate-800">Frequently Asked Questions</div>
        <div class="px-2.5 py-1.5 rounded-lg bg-slate-50 text-[10px] font-semibold text-slate-700 flex justify-between"><span>Can we customize design tokens?</span><span>+</span></div>
        <div class="px-2.5 py-1.5 rounded-lg bg-slate-50 text-[10px] font-semibold text-slate-700 flex justify-between"><span>Is multi-tenant routing supported?</span><span>+</span></div>
      </div>`;
    }
    if (type === 'workspace-hero') {
      return `<div class="rounded-xl p-4 text-white flex items-center justify-between gap-3" style="background:linear-gradient(125deg,${n} 0%,${p} 100%)">
        <div class="space-y-1 min-w-0">
          <div class="inline-block px-2 py-0.5 rounded-full text-[8.5px] font-bold bg-white/15 uppercase tracking-wider">@enterprise/ds-ui Connected</div>
          <div class="text-sm font-extrabold truncate">${name}</div>
          <div class="text-[9.5px] opacity-85 truncate">Enterprise React + Next.js application powered by Design System tokens.</div>
        </div>
        <div class="flex gap-1.5 shrink-0">
          <span class="px-2 py-1 rounded text-[9px] font-bold text-white" style="background:${p}">Inspect Specs</span>
          <span class="px-2 py-1 rounded text-[9px] font-bold bg-white text-slate-900">Open Modal</span>
        </div>
      </div>`;
    }
    if (type === 'workspace-kpi') {
      return `<div class="grid grid-cols-4 gap-2">
        <div class="p-2 rounded-lg bg-white border border-slate-200"><div class="text-[8px] font-bold uppercase text-slate-400">Library</div><div class="text-[11px] font-extrabold text-slate-800">@enterprise/ds-ui</div></div>
        <div class="p-2 rounded-lg bg-white border border-slate-200"><div class="text-[8px] font-bold uppercase text-slate-400">Routes</div><div class="text-[11px] font-extrabold text-slate-800">${ctx.routes.length}</div></div>
        <div class="p-2 rounded-lg bg-white border border-slate-200"><div class="text-[8px] font-bold uppercase text-slate-400">Arch</div><div class="text-[11px] font-extrabold text-slate-800">${esc(ctx.architecture)}</div></div>
        <div class="p-2 rounded-lg bg-white border border-slate-200"><div class="text-[8px] font-bold uppercase text-slate-400">Owner</div><div class="text-[11px] font-extrabold text-slate-800 truncate">${esc(ctx.owner)}</div></div>
      </div>`;
    }
    if (type === 'workspace-table') {
      return `<div class="rounded-xl border border-slate-200 bg-white p-3 space-y-2">
        <div class="flex items-center justify-between"><span class="text-xs font-bold text-slate-800">Tenant Workspace Activity</span><span class="px-2 py-0.5 rounded text-[9px] font-bold text-white" style="background:${p}">4 Members</span></div>
        <div class="space-y-1 text-[10px] text-slate-600">
          <div class="flex justify-between py-1 border-b border-slate-100"><span class="font-semibold">Aarav Sharma</span><span>Design Tokens · Active</span></div>
          <div class="flex justify-between py-1"><span class="font-semibold">Maya Lin</span><span>Shared UI · Active</span></div>
        </div>
      </div>`;
    }
    if (type === 'grid-layout') {
      const v = variant || '3-col';
      const box = (label, span = '') => `<div class="${span} p-2.5 rounded-lg border border-dashed border-slate-300 bg-slate-50/80 text-center"><div class="text-[10px] font-bold text-slate-700">${label}</div><div class="text-[9px] text-slate-400">Grid Cell</div></div>`;
      const inner = v === '2-col'
        ? `<div class="grid grid-cols-2 gap-2">${box('Col 1')}${box('Col 2')}</div>`
        : v === '4-col'
          ? `<div class="grid grid-cols-4 gap-2">${box('Col 1')}${box('Col 2')}${box('Col 3')}${box('Col 4')}</div>`
          : v === 'bento'
            ? `<div class="grid grid-cols-3 gap-2">${box('Span 2', 'col-span-2')}${box('Span 1')}${box('Span 1')}${box('Span 2', 'col-span-2')}</div>`
            : v === 'sidebar-main'
              ? `<div class="grid grid-cols-12 gap-2">${box('Main (8 cols)', 'col-span-8')}${box('Aside (4 cols)', 'col-span-4')}</div>`
              : `<div class="grid grid-cols-3 gap-2">${box('Col 1')}${box('Col 2')}${box('Col 3')}</div>`;
      return `<div class="rounded-xl border border-slate-200 bg-white p-3 space-y-2">
        <div class="flex items-center justify-between"><span class="text-xs font-bold text-slate-800">Grid System (${esc(v)})</span><span class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-violet-50 text-violet-700 border border-violet-200">CSS Grid</span></div>
        ${inner}
      </div>`;
    }
    if (type === 'flex-layout') {
      const v = variant || 'row-wrap';
      const item = (label, cls = 'flex-1 min-w-[70px]') => `<div class="${cls} p-2.5 rounded-lg border border-dashed border-emerald-300 bg-emerald-50/50 text-center"><div class="text-[10px] font-bold text-emerald-900">${label}</div><div class="text-[9px] text-emerald-600">Flex Item</div></div>`;
      const inner = v === 'space-between'
        ? `<div class="flex flex-wrap items-center justify-between gap-2">${item('Left Group', 'px-3')}${item('Right Group', 'px-3')}</div>`
        : v === 'split-50'
          ? `<div class="flex gap-2">${item('50% Pane A')}${item('50% Pane B')}</div>`
          : v === 'column-stack'
            ? `<div class="flex flex-col gap-1.5">${item('Stack Item 1', 'w-full')}${item('Stack Item 2', 'w-full')}</div>`
            : `<div class="flex flex-wrap gap-2">${item('Flex 1')}${item('Flex 2')}${item('Flex 3')}</div>`;
      return `<div class="rounded-xl border border-slate-200 bg-white p-3 space-y-2">
        <div class="flex items-center justify-between"><span class="text-xs font-bold text-slate-800">Flex System (${esc(v)})</span><span class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">Flexbox</span></div>
        ${inner}
      </div>`;
    }
    if (type === 'grid-system') {
      const cols = Number(props?.cols) || (variant === '4-col' ? 4 : variant === '3-col' ? 3 : variant === '6-col' ? 6 : variant === '1-col' ? 1 : 2);
      const gap = Number(props?.gap ?? 8);
      const align = props?.alignItems || 'stretch';
      const justify = props?.justifyItems || 'stretch';
      const count = Number(props?.count) || cols;
      const items = Array.isArray(props?.items) ? props.items : [];
      const selCell = props?._selectedCell !== undefined && props?._selectedCell !== null ? Number(props._selectedCell) : null;
      const selItem = selCell !== null ? (items[selCell] || {}) : null;
      const cellInspector = secIdx !== null && selCell !== null && selCell < count ? `
        <div class="flex flex-wrap items-center gap-2 px-2 py-1.5 mb-2 rounded-lg bg-violet-50 border border-violet-200 text-[10px]">
          <span class="font-extrabold text-violet-800">Cell ${selCell + 1}:</span>
          <label class="flex items-center gap-1 font-semibold text-slate-600">Col Span
            <select data-fg-cell-prop="colSpan" data-fg-idx="${secIdx}" data-fg-cell="${selCell}" class="rounded border border-violet-200 bg-white px-1 py-0.5 text-[10px]">
              ${[1, 2, 3, 4, 6].map((n) => `<option value="${n}" ${Number(selItem?.colSpan || 1) === n ? 'selected' : ''}>${n}</option>`).join('')}
            </select>
          </label>
          <label class="flex items-center gap-1 font-semibold text-slate-600">Row Span
            <select data-fg-cell-prop="rowSpan" data-fg-idx="${secIdx}" data-fg-cell="${selCell}" class="rounded border border-violet-200 bg-white px-1 py-0.5 text-[10px]">
              ${[1, 2, 3, 4].map((n) => `<option value="${n}" ${Number(selItem?.rowSpan || 1) === n ? 'selected' : ''}>${n}</option>`).join('')}
            </select>
          </label>
          <label class="flex items-center gap-1 font-semibold text-slate-600">Element
            <select data-fg-cell-prop="component" data-fg-idx="${secIdx}" data-fg-cell="${selCell}" class="rounded border border-violet-200 bg-white px-1 py-0.5 text-[10px]">
              ${[['card', 'Card'], ['kpi', 'KPI Metric'], ['button', 'Button'], ['pill', 'Status Pill'], ['input', 'Input'], ['avatar', 'Avatar'], ['alert', 'Alert'], ['media', 'Media']].map(([val, lbl]) => `<option value="${val}" ${(selItem?.component || 'card') === val ? 'selected' : ''}>${lbl}</option>`).join('')}
            </select>
          </label>
          <input type="text" data-fg-cell-prop="title" data-fg-idx="${secIdx}" data-fg-cell="${selCell}" value="${esc(selItem?.title || '')}" placeholder="Label..." class="w-24 rounded border border-violet-200 bg-white px-1.5 py-0.5 text-[10px]" />
          ${renderCellBlocksInspector(secIdx, selCell, selItem)}
        </div>` : '';
      const toolbar = secIdx !== null ? `
        <div class="flex flex-wrap items-center gap-1.5 pb-2 mb-2 border-b border-slate-100 text-[10px]">
          <label class="flex items-center gap-1 font-semibold text-slate-600">Cols
            <select data-fg-prop="cols" data-fg-idx="${secIdx}" class="rounded border border-slate-200 bg-slate-50 px-1 py-0.5 text-[10px]">
              ${[1, 2, 3, 4, 6].map((c) => `<option value="${c}" ${c === cols ? 'selected' : ''}>${c}</option>`).join('')}
            </select>
          </label>
          <label class="flex items-center gap-1 font-semibold text-slate-600">Gap
            <select data-fg-prop="gap" data-fg-idx="${secIdx}" class="rounded border border-slate-200 bg-slate-50 px-1 py-0.5 text-[10px]">
              ${[0, 4, 8, 12, 16, 24].map((g) => `<option value="${g}" ${g === gap ? 'selected' : ''}>${g}px</option>`).join('')}
            </select>
          </label>
          <label class="flex items-center gap-1 font-semibold text-slate-600">Align
            <select data-fg-prop="alignItems" data-fg-idx="${secIdx}" class="rounded border border-slate-200 bg-slate-50 px-1 py-0.5 text-[10px]">
              ${['stretch', 'start', 'center', 'end'].map((a) => `<option value="${a}" ${a === align ? 'selected' : ''}>${a}</option>`).join('')}
            </select>
          </label>
          <label class="flex items-center gap-1 font-semibold text-slate-600">Justify
            <select data-fg-prop="justifyItems" data-fg-idx="${secIdx}" class="rounded border border-slate-200 bg-slate-50 px-1 py-0.5 text-[10px]">
              ${['stretch', 'start', 'center', 'end'].map((j) => `<option value="${j}" ${j === justify ? 'selected' : ''}>${j}</option>`).join('')}
            </select>
          </label>
          <div class="flex items-center gap-1 ml-auto">
            <button type="button" data-fg-count="-1" data-fg-idx="${secIdx}" class="px-1.5 py-0.5 rounded border border-slate-200 bg-white font-bold cursor-pointer">-</button>
            <span class="font-bold text-slate-700">${count}</span>
            <button type="button" data-fg-count="1" data-fg-idx="${secIdx}" class="px-1.5 py-0.5 rounded border border-slate-200 bg-white font-bold cursor-pointer">+</button>
          </div>
        </div>` : '';
      return `<div class="rounded-xl border border-slate-200 bg-white p-3 space-y-1.5">
        <div class="flex items-center justify-between text-[10px] font-bold text-slate-700"><span>CSS Grid (${cols} cols · ${gap}px gap)</span><span class="px-1.5 py-0.5 rounded bg-slate-100 text-[9px] text-slate-500">grid</span></div>
        ${toolbar}
        ${cellInspector}
        <div style="display:grid;grid-template-columns:repeat(${cols},minmax(0,1fr));gap:${gap}px;align-items:${align};justify-items:${justify};">
          ${Array.from({ length: count }).map((_, i) => {
            const it = items[i] || {};
            const cs = Number(it.colSpan || 1);
            const rs = Number(it.rowSpan || 1);
            const isSel = selCell === i;
            return `<button type="button" draggable="true" data-fg-select-cell="${i}" data-fg-idx="${secIdx}" style="grid-column:span ${cs} / span ${cs};grid-row:span ${rs} / span ${rs};" class="w-full min-h-[34px] rounded-lg border ${isSel ? 'border-violet-600 bg-violet-50 ring-2 ring-violet-300' : 'border-dashed border-slate-300 bg-slate-50 hover:border-slate-400'} flex items-center justify-center text-[9px] font-semibold text-slate-600 px-2 cursor-grab active:cursor-grabbing">Col ${i + 1}${cs > 1 || rs > 1 ? ` (${cs}×${rs})` : ''}${cellBlockSummary(it)}</button>`;
          }).join('')}
        </div>
      </div>`;
    }
    if (type === 'flex-system') {
      const dir = props?.direction || (variant === 'stack' ? 'column' : 'row');
      const wrap = props?.wrap || 'wrap';
      const justify = props?.justifyContent || (variant === 'space-between' ? 'space-between' : variant === 'space-around' ? 'space-around' : variant === 'center-stage' ? 'center' : 'flex-start');
      const align = props?.alignItems || 'stretch';
      const gap = Number(props?.gap ?? 8);
      const count = Number(props?.count) || 3;
      const items = Array.isArray(props?.items) ? props.items : [];
      const selCell = props?._selectedCell !== undefined && props?._selectedCell !== null ? Number(props._selectedCell) : null;
      const selItem = selCell !== null ? (items[selCell] || {}) : null;
      const cellInspector = secIdx !== null && selCell !== null && selCell < count ? `
        <div class="flex flex-wrap items-center gap-2 px-2 py-1.5 mb-2 rounded-lg bg-violet-50 border border-violet-200 text-[10px]">
          <span class="font-extrabold text-violet-800">Item ${selCell + 1}:</span>
          <label class="flex items-center gap-1 font-semibold text-slate-600">Grow
            <select data-fg-cell-prop="flexGrow" data-fg-idx="${secIdx}" data-fg-cell="${selCell}" class="rounded border border-violet-200 bg-white px-1 py-0.5 text-[10px]">
              ${[0, 1, 2, 3].map((n) => `<option value="${n}" ${Number(selItem?.flexGrow ?? 1) === n ? 'selected' : ''}>${n}</option>`).join('')}
            </select>
          </label>
          <label class="flex items-center gap-1 font-semibold text-slate-600">Basis
            <select data-fg-cell-prop="flexBasis" data-fg-idx="${secIdx}" data-fg-cell="${selCell}" class="rounded border border-violet-200 bg-white px-1 py-0.5 text-[10px]">
              ${['auto', '25%', '33%', '50%', '100%'].map((b) => `<option value="${b}" ${(selItem?.flexBasis || 'auto') === b ? 'selected' : ''}>${b}</option>`).join('')}
            </select>
          </label>
          <label class="flex items-center gap-1 font-semibold text-slate-600">Element
            <select data-fg-cell-prop="component" data-fg-idx="${secIdx}" data-fg-cell="${selCell}" class="rounded border border-violet-200 bg-white px-1 py-0.5 text-[10px]">
              ${[['card', 'Card'], ['kpi', 'KPI Metric'], ['button', 'Button'], ['pill', 'Status Pill'], ['input', 'Input'], ['avatar', 'Avatar'], ['alert', 'Alert'], ['media', 'Media']].map(([val, lbl]) => `<option value="${val}" ${(selItem?.component || 'card') === val ? 'selected' : ''}>${lbl}</option>`).join('')}
            </select>
          </label>
          <input type="text" data-fg-cell-prop="title" data-fg-idx="${secIdx}" data-fg-cell="${selCell}" value="${esc(selItem?.title || '')}" placeholder="Label..." class="w-24 rounded border border-violet-200 bg-white px-1.5 py-0.5 text-[10px]" />
          ${renderCellBlocksInspector(secIdx, selCell, selItem)}
        </div>` : '';
      const toolbar = secIdx !== null ? `
        <div class="flex flex-wrap items-center gap-1.5 pb-2 mb-2 border-b border-slate-100 text-[10px]">
          <label class="flex items-center gap-1 font-semibold text-slate-600">Dir
            <select data-fg-prop="direction" data-fg-idx="${secIdx}" class="rounded border border-slate-200 bg-slate-50 px-1 py-0.5 text-[10px]">
              ${['row', 'row-reverse', 'column', 'column-reverse'].map((d) => `<option value="${d}" ${d === dir ? 'selected' : ''}>${d}</option>`).join('')}
            </select>
          </label>
          <label class="flex items-center gap-1 font-semibold text-slate-600">Wrap
            <select data-fg-prop="wrap" data-fg-idx="${secIdx}" class="rounded border border-slate-200 bg-slate-50 px-1 py-0.5 text-[10px]">
              ${['wrap', 'nowrap'].map((w) => `<option value="${w}" ${w === wrap ? 'selected' : ''}>${w}</option>`).join('')}
            </select>
          </label>
          <label class="flex items-center gap-1 font-semibold text-slate-600">Justify
            <select data-fg-prop="justifyContent" data-fg-idx="${secIdx}" class="rounded border border-slate-200 bg-slate-50 px-1 py-0.5 text-[10px]">
              ${['flex-start', 'center', 'flex-end', 'space-between', 'space-around', 'space-evenly'].map((j) => `<option value="${j}" ${j === justify ? 'selected' : ''}>${j}</option>`).join('')}
            </select>
          </label>
          <label class="flex items-center gap-1 font-semibold text-slate-600">Align
            <select data-fg-prop="alignItems" data-fg-idx="${secIdx}" class="rounded border border-slate-200 bg-slate-50 px-1 py-0.5 text-[10px]">
              ${['stretch', 'flex-start', 'center', 'flex-end'].map((a) => `<option value="${a}" ${a === align ? 'selected' : ''}>${a}</option>`).join('')}
            </select>
          </label>
          <label class="flex items-center gap-1 font-semibold text-slate-600">Gap
            <select data-fg-prop="gap" data-fg-idx="${secIdx}" class="rounded border border-slate-200 bg-slate-50 px-1 py-0.5 text-[10px]">
              ${[0, 4, 8, 12, 16, 24].map((g) => `<option value="${g}" ${g === gap ? 'selected' : ''}>${g}px</option>`).join('')}
            </select>
          </label>
          <div class="flex items-center gap-1 ml-auto">
            <button type="button" data-fg-count="-1" data-fg-idx="${secIdx}" class="px-1.5 py-0.5 rounded border border-slate-200 bg-white font-bold cursor-pointer">-</button>
            <span class="font-bold text-slate-700">${count}</span>
            <button type="button" data-fg-count="1" data-fg-idx="${secIdx}" class="px-1.5 py-0.5 rounded border border-slate-200 bg-white font-bold cursor-pointer">+</button>
          </div>
        </div>` : '';
      return `<div class="rounded-xl border border-slate-200 bg-white p-3 space-y-1.5">
        <div class="flex items-center justify-between text-[10px] font-bold text-slate-700"><span>Flexbox (${dir} · ${justify})</span><span class="px-1.5 py-0.5 rounded bg-slate-100 text-[9px] text-slate-500">flex</span></div>
        ${toolbar}
        ${cellInspector}
        <div style="display:flex;flex-direction:${dir};flex-wrap:${wrap};justify-content:${justify};align-items:${align};gap:${gap}px;">
          ${Array.from({ length: count }).map((_, i) => {
            const it = items[i] || {};
            const fg = it.flexGrow !== undefined ? Number(it.flexGrow) : 1;
            const fb = it.flexBasis || 'auto';
            const isSel = selCell === i;
            return `<button type="button" draggable="true" data-fg-select-cell="${i}" data-fg-idx="${secIdx}" style="flex-grow:${fg};flex-basis:${fb};" class="min-w-[72px] min-h-[28px] rounded-lg border ${isSel ? 'border-violet-600 bg-violet-50 ring-2 ring-violet-300' : 'border-dashed border-slate-300 bg-slate-50 hover:border-slate-400'} flex items-center justify-center text-[9px] font-semibold text-slate-600 px-2.5 cursor-grab active:cursor-grabbing">Item ${i + 1}${fb !== 'auto' ? ` (${fb})` : ''}${cellBlockSummary(it)}</button>`;
          }).join('')}
        </div>
      </div>`;
    }
    return `<div class="rounded-xl p-4 text-white flex items-center justify-between gap-3" style="background:${n}">
      <div><div class="text-xs font-extrabold">Ready to launch with ${name}?</div><div class="text-[10px] opacity-80">Start your 14-day free trial today.</div></div>
      <span class="px-3 py-1.5 rounded-lg text-[10px] font-bold text-white shrink-0" style="background:${p}">Get Started</span>
    </div>`;
  }

  global.DS_LAYOUT_TEMPLATES = {
    headers: HEADER_TEMPLATES,
    footers: FOOTER_TEMPLATES,
    sidebars: SIDEBAR_TEMPLATES,
    sections: [...SAAS_SECTION_TEMPLATES, ...UI_ELEMENT_TEMPLATES],
    elements: UI_ELEMENT_TEMPLATES,
    blueprints: [SAAS_BLUEPRINT_PRESET],
    formatRouteLabel,
    buildTenantContext,
    resolveRandomId,
    pickRandomId,
    renderHeaderPreview,
    renderFooterPreview,
    renderSidebarPreview,
    renderSectionPreview,
    renderHeaderWireframe,
    renderFooterWireframe
  };
})(window);
