/**
 * Enterprise Design System - Node.js JavaScript Backend Server
 * Zero-dependency HTTP REST API + Static File Server with JSON persistence.
 * Run: node server.js (defaults to http://localhost:3000)
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const { URL } = require('url');
const scaffolder = require('./lib/project-scaffolder');
const layoutTemplates = require('./lib/layout-templates');

const PORT = Number(process.env.PORT) || 3456;
const HOST = process.env.HOST || '127.0.0.1';
const ROOT_DIR = __dirname;
const DATA_DIR = path.join(ROOT_DIR, 'data');
const DB_PATH = path.join(DATA_DIR, 'db.json');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2'
};

const DEFAULT_TOKENS = {
  brandPrimary: '#009b4d',
  brandPrimaryHover: '#007a3d',
  brandPrimaryLight: '#eaf8f0',
  brandPrimaryBorder: '#bbf7d0',
  brandNavy: '#0d2847',
  brandNavySubtle: '#eaf0f6',
  accentBlue: '#2563eb',
  borderFocus: '#009b4d',
  bgPage: '#f8fafc',
  bgSurface: '#ffffff',
  bgSubtle: '#f1f5f9',
  borderDefault: '#e2e8f0',
  textMain: '#0f172a',
  textMuted: '#64748b',
  stateSuccess: '#16a34a',
  stateWarning: '#d97706',
  stateDanger: '#dc2626',
  stateInfo: '#0284c7',
  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  fontHeading: 'inherit',
  fontMono: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
  fontBase: '14px',
  lineHeightBase: '1.5',
  letterSpacingHeading: '-0.02em',
  radiusMd: '8px',
  radiusLg: '12px',
  shadowStyle: 'subtle',
  density: 'standard',
  presetName: 'Enterprise Emerald & Navy'
};

function sanitizeThemePayload(input, fallback = DEFAULT_TOKENS) {
  const src = input && typeof input === 'object' ? input : {};
  const out = {};
  for (const key of Object.keys(DEFAULT_TOKENS)) {
    if (key === 'presetName') continue;
    const val = src[key] !== undefined && String(src[key]).trim() !== ''
      ? String(src[key]).trim()
      : fallback[key];
    if (val !== undefined) out[key] = val;
  }
  return out;
}

function createSeedProjects() {
  return [
    {
      id: 'PRJ-1001',
      name: 'Enterprise ERP Portal',
      slug: 'enterprise-erp-portal',
      description: 'Core procurement, inventory, and supplier compliance portal built on Next.js App Router.',
      owner: 'Aarav Sharma',
      framework: 'React 19 + Next.js 15',
      architecture: 'hybrid',
      router: 'App Router',
      styling: 'Tailwind CSS + DS Tokens',
      typescript: true,
      status: 'Active',
      version: '1.4.0',
      complianceScore: 98,
      components: ['Button', 'StatusPill', 'Avatar', 'DataTable'],
      routes: ['/', '/dashboard', '/vendors'],
      theme: {
        brandPrimary: '#009b4d',
        brandPrimaryHover: '#007a3d',
        brandNavy: '#0d2847',
        accentBlue: '#2563eb',
        radiusMd: '8px'
      },
      updatedAt: '2026-11-25'
    },
    {
      id: 'PRJ-1002',
      name: 'Analytics Command Hub',
      slug: 'analytics-command-hub',
      description: 'Executive telemetry & KPI dashboard featuring 3-tier filtering and Master-Detail drawers.',
      owner: 'Maya Lin',
      framework: 'React 19 + Next.js 15',
      architecture: 'hybrid',
      router: 'App Router',
      styling: 'Tailwind CSS + DS Tokens',
      typescript: true,
      status: 'In Review',
      version: '0.9.2',
      complianceScore: 92,
      components: ['Button', 'StatusPill', 'DataTable'],
      routes: ['/', '/reports'],
      theme: {
        brandPrimary: '#4f46e5',
        brandPrimaryHover: '#4338ca',
        brandNavy: '#1e1b4b',
        accentBlue: '#0ea5e9',
        radiusMd: '10px'
      },
      updatedAt: '2026-11-24'
    },
    {
      id: 'PRJ-1003',
      name: 'Vendor Onboarding Workspace',
      slug: 'vendor-onboarding-workspace',
      description: 'Multi-step vendor verification portal with cascading forms and quality gate checks.',
      owner: 'Karan Mehta',
      framework: 'React 19 + Next.js 15',
      router: 'Pages Router',
      styling: 'Tailwind CSS + DS Tokens',
      typescript: true,
      status: 'Draft',
      version: '0.3.0',
      complianceScore: 86,
      components: ['Button', 'StatusPill', 'Avatar'],
      routes: ['/'],
      theme: {
        brandPrimary: '#0d9488',
        brandPrimaryHover: '#0f766e',
        brandNavy: '#0f2942',
        accentBlue: '#3b82f6',
        radiusMd: '8px'
      },
      updatedAt: '2026-11-23'
    }
  ];
}

function createSeedDatabase() {
  return {
    meta: {
      systemName: 'Enterprise Design System',
      version: '2.0.0',
      updatedAt: new Date().toISOString()
    },
    tokens: { ...DEFAULT_TOKENS },
    projects: createSeedProjects(),
    records: [
      {
        id: 'DS-1001',
        name: 'Aarav Sharma',
        email: 'aarav.sharma@enterprise.io',
        initials: 'AS',
        avatarColor: '#eaf8f0',
        avatarTextColor: '#009b4d',
        department: 'Engineering',
        subTeam: 'Design Systems',
        role: 'Principal UI Architect',
        status: 'Active',
        priority: 'High',
        complianceScore: 98,
        updatedAt: '2026-11-24'
      },
      {
        id: 'DS-1002',
        name: 'Maya Lin',
        email: 'maya.lin@enterprise.io',
        initials: 'ML',
        avatarColor: '#eff6ff',
        avatarTextColor: '#2563eb',
        department: 'Product',
        subTeam: 'Core Platform',
        role: 'Staff Product Designer',
        status: 'Active',
        priority: 'Normal',
        complianceScore: 95,
        updatedAt: '2026-11-23'
      },
      {
        id: 'DS-1003',
        name: 'Julian Vance',
        email: 'julian.vance@enterprise.io',
        initials: 'JV',
        avatarColor: '#fffbeb',
        avatarTextColor: '#d97706',
        department: 'Engineering',
        subTeam: 'Frontend Infra',
        role: 'Accessibility Lead',
        status: 'In Review',
        priority: 'Critical',
        complianceScore: 88,
        updatedAt: '2026-11-22'
      },
      {
        id: 'DS-1004',
        name: 'Elena Rostova',
        email: 'elena.rostova@enterprise.io',
        initials: 'ER',
        avatarColor: '#fef2f2',
        avatarTextColor: '#dc2626',
        department: 'Operations',
        subTeam: 'Quality Assurance',
        role: 'Release Gate Owner',
        status: 'Blocked',
        priority: 'Critical',
        complianceScore: 72,
        updatedAt: '2026-11-21'
      },
      {
        id: 'DS-1005',
        name: 'Karan Mehta',
        email: 'karan.mehta@enterprise.io',
        initials: 'KM',
        avatarColor: '#f0f9ff',
        avatarTextColor: '#0284c7',
        department: 'Product',
        subTeam: 'Enterprise ERP',
        role: 'UX Engineer',
        status: 'Active',
        priority: 'Normal',
        complianceScore: 93,
        updatedAt: '2026-11-20'
      },
      {
        id: 'DS-1006',
        name: 'Sophia Chen',
        email: 'sophia.chen@enterprise.io',
        initials: 'SC',
        avatarColor: '#f5f3ff',
        avatarTextColor: '#7c3aed',
        department: 'Security',
        subTeam: 'Governance',
        role: 'Compliance Auditor',
        status: 'In Review',
        priority: 'High',
        complianceScore: 91,
        updatedAt: '2026-11-19'
      }
    ],
    checklist: [
      { id: 'TKN-01', cat: 'tokens', category: 'Tokens & Foundations', priority: 'Critical', title: 'CSS Custom Properties Token File (tokens.css)', rule: ':root { --ds-brand-primary: #009b4d; --ds-brand-navy: #0d2847; }', completed: true },
      { id: 'TKN-02', cat: 'tokens', category: 'Tokens & Foundations', priority: 'Critical', title: 'WCAG AA Color Contrast Verification', rule: 'Text-to-surface contrast >= 4.5:1 (normal) / 3:1 (large)', completed: true },
      { id: 'TKN-03', cat: 'tokens', category: 'Tokens & Foundations', priority: 'High', title: '4px / 8px Spatial Grid & Radius Scale', rule: '--ds-space-1..10 & --ds-radius-sm/md/lg/pill', completed: true },
      { id: 'TKN-04', cat: 'tokens', category: 'Tokens & Foundations', priority: 'Normal', title: 'Z-Index Layering Architecture', rule: 'dropdown(1000) < sticky(1100) < backdrop(1200) < modal(1300) < toast(1400)', completed: true },
      { id: 'LAY-01', cat: 'layout', category: 'Layout & Hierarchy', priority: 'Critical', title: 'Three-Tier Dashboard Hierarchy', rule: 'Row 1: KPI Cards -> Row 2: Filter Bar -> Row 3: Data Grid', completed: true },
      { id: 'LAY-02', cat: 'layout', category: 'Layout & Hierarchy', priority: 'High', title: 'Sticky Frosted Control Bars', rule: 'position: sticky; backdrop-filter: blur(14px);', completed: true },
      { id: 'LAY-03', cat: 'layout', category: 'Layout & Hierarchy', priority: 'High', title: 'Split-Pane Master-Detail Drawer Canvas', rule: '280px+ summary rail paired with detail inspection canvas', completed: false },
      { id: 'LAY-04', cat: 'layout', category: 'Layout & Hierarchy', priority: 'Normal', title: '36px Rounded Floating KPI Icon Badges', rule: 'width: 36px; height: 36px; border-radius: 10px;', completed: true },
      { id: 'TBL-01', cat: 'tables', category: 'Tables & Grids', priority: 'Critical', title: 'Soft-Tint Branded Table Header (#eaf0f6)', rule: 'background: var(--ds-brand-navy-subtle); color: var(--ds-brand-navy);', completed: true },
      { id: 'TBL-02', cat: 'tables', category: 'Tables & Grids', priority: 'High', title: 'Row Hover & Selection Highlighting', rule: 'tr:hover td { background: var(--ds-bg-hover); }', completed: true },
      { id: 'TBL-03', cat: 'tables', category: 'Tables & Grids', priority: 'High', title: 'Empty States & Loading Skeletons', rule: 'Graceful empty-state illustration + CTA reset button', completed: false },
      { id: 'TBL-04', cat: 'tables', category: 'Tables & Grids', priority: 'Normal', title: 'Table Footer Pagination & Page Sizer', rule: 'Rows per page (5 / 10 / 25) + active page controls', completed: false },
      { id: 'BTN-01', cat: 'buttons', category: 'Buttons & Badges', priority: 'Critical', title: 'Neutral-to-Brand Hover Micro-Transition', rule: 'Neutral border -> Primary fill + white SVG stroke on hover', completed: true },
      { id: 'BTN-02', cat: 'buttons', category: 'Buttons & Badges', priority: 'High', title: 'Consistent Action Button Sizing & Alignment', rule: 'inline-flex; align-items: center; gap: 6px; white-space: nowrap;', completed: true },
      { id: 'BTN-03', cat: 'buttons', category: 'Buttons & Badges', priority: 'Normal', title: 'Tactile Card Lift & Shadow Affordance', rule: 'card:hover { transform: translateY(-2px); box-shadow: var(--ds-shadow-hover); }', completed: true },
      { id: 'BTN-04', cat: 'buttons', category: 'Buttons & Badges', priority: 'Normal', title: 'Standardized Status Pill Badges', rule: 'border-radius: 9999px; font-size: 12px; font-weight: 700;', completed: true },
      { id: 'FRM-01', cat: 'forms', category: 'Forms & Modals', priority: 'Critical', title: 'View-to-Edit 1:1 Schema Completeness', rule: 'Every property in Detail Drawer has a matching input in Edit Modal', completed: false },
      { id: 'FRM-02', cat: 'forms', category: 'Forms & Modals', priority: 'High', title: 'Cascading Dependent Dropdown Mappings', rule: 'Department selection dynamically computes Sub-Team options', completed: false },
      { id: 'FRM-03', cat: 'forms', category: 'Forms & Modals', priority: 'High', title: 'Keyboard Escape & Scroll-Lock Teardown', rule: 'Escape key closes active modal/drawer; body scroll frozen', completed: false },
      { id: 'FRM-04', cat: 'forms', category: 'Forms & Modals', priority: 'Normal', title: 'Unsaved Changes Dirty-State Guard', rule: 'Confirm before discarding modified modal inputs on backdrop click', completed: false },
      { id: 'FDB-01', cat: 'feedback', category: 'Feedback & State', priority: 'Critical', title: 'Two-Tier Avatar Graceful Fallback', rule: 'img onerror swaps automatically to computed initials badge', completed: true },
      { id: 'FDB-02', cat: 'feedback', category: 'Feedback & State', priority: 'Critical', title: 'Defensive Null-Safe Property Chaining', rule: '(item.label ?? "").toLowerCase().trim().includes(q)', completed: true },
      { id: 'FDB-03', cat: 'feedback', category: 'Feedback & State', priority: 'High', title: 'In-Memory Optimistic UI Sync', rule: 'Instant state update paired with async backend persistence', completed: false },
      { id: 'FDB-04', cat: 'feedback', category: 'Feedback & State', priority: 'High', title: 'Compound Multi-Filter Pipeline', rule: 'Single pure pipeline combining Search + Department + Status + Priority', completed: false },
      { id: 'AST-01', cat: 'assets', category: 'Asset Hygiene', priority: 'Critical', title: 'Local Asset & Offline Resilience', rule: 'Zero hard dependency on external media assets for avatars/icons', completed: true },
      { id: 'AST-02', cat: 'assets', category: 'Asset Hygiene', priority: 'Critical', title: 'Strict Data Schema Contracts', rule: 'Validated field contracts across frontend JS and REST API', completed: true },
      { id: 'AST-03', cat: 'assets', category: 'Asset Hygiene', priority: 'High', title: 'Zero-Error Runtime Verification', rule: 'Clean HTTP status handling, JSON validation, and zero console errors', completed: false },
      { id: 'AST-04', cat: 'assets', category: 'Asset Hygiene', priority: 'Normal', title: 'Structured Directory Organization', rule: 'Separated tokens/, css/, js/, data/, and root documentation', completed: true }
    ],
    auditLogs: [
      {
        id: 'LOG-100',
        action: 'SYSTEM_BOOT',
        target: 'Design System v2.0',
        detail: 'Initialized token store, 6 enterprise records, and 28 quality standards.',
        timestamp: new Date().toISOString()
      }
    ]
  };
}

function ensureDatabase() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  let db;
  if (!fs.existsSync(DB_PATH)) {
    db = createSeedDatabase();
    fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), 'utf8');
  } else {
    try {
      const raw = fs.readFileSync(DB_PATH, 'utf8');
      db = JSON.parse(raw);
    } catch (err) {
      db = createSeedDatabase();
      fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), 'utf8');
    }
  }
  if (!Array.isArray(db.projects)) {
    db.projects = createSeedProjects();
    writeDatabase(db);
  }
  // Ensure shared multi-tenant workspace & tenant configs exist on disk
  scaffolder.ensureSharedWorkspace(db.tokens);
  const seenIds = new Set();
  let dbMutated = false;
  for (const proj of db.projects) {
    if (!proj.id || seenIds.has(proj.id)) {
      let nextNum = 1001 + db.projects.length;
      while (seenIds.has(`PRJ-${nextNum}`) || db.projects.some((p) => p !== proj && p.id === `PRJ-${nextNum}`)) {
        nextNum++;
      }
      proj.id = `PRJ-${nextNum}`;
      dbMutated = true;
    }
    seenIds.add(proj.id);

    if (!proj.headerTemplate) {
      proj.headerTemplate = layoutTemplates.VALID_HEADER_IDS[0];
      dbMutated = true;
    }
    if (!proj.footerTemplate) {
      proj.footerTemplate = layoutTemplates.VALID_FOOTER_IDS[0];
      dbMutated = true;
    }
    scaffolder.migrateLegacyTenantIfNeeded(proj.slug);
    const dir = scaffolder.getProjectDir(proj.slug);
    const cfgPath = path.join(dir, 'tenant.config.json');
    if (!fs.existsSync(cfgPath)) {
      scaffolder.scaffoldProjectToDisk(proj, db.tokens, { overwriteConfig: false, overwritePages: false });
    } else {
      try {
        const existingCfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
        if (!existingCfg.headerTemplate || !existingCfg.footerTemplate) {
          existingCfg.headerTemplate = proj.headerTemplate;
          existingCfg.footerTemplate = proj.footerTemplate;
          fs.writeFileSync(cfgPath, JSON.stringify(existingCfg, null, 2), 'utf8');
        }
      } catch {
        // ignore invalid json
      }
    }
  }
  if (dbMutated) {
    writeDatabase(db);
  }
  return db;
}

function writeDatabase(db) {
  db.meta = db.meta || {};
  db.meta.updatedAt = new Date().toISOString();
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), 'utf8');
}

function appendAudit(db, action, target, detail) {
  db.auditLogs = db.auditLogs || [];
  db.auditLogs.unshift({
    id: `LOG-${Date.now().toString().slice(-5)}`,
    action,
    target,
    detail,
    timestamp: new Date().toISOString()
  });
  db.auditLogs = db.auditLogs.slice(0, 50);
}

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload, null, 2);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  });
  res.end(body);
}

function parseJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 1024 * 1024) {
        reject(new Error('Request payload too large'));
      }
    });
    req.on('end', () => {
      if (!raw.trim()) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('Invalid JSON payload'));
      }
    });
    req.on('error', reject);
  });
}

function computeInitials(name) {
  const parts = String(name || 'User').trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'DS';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

const AVATAR_PALETTES = [
  { bg: '#eaf8f0', text: '#009b4d' },
  { bg: '#eff6ff', text: '#2563eb' },
  { bg: '#fffbeb', text: '#d97706' },
  { bg: '#f0f9ff', text: '#0284c7' },
  { bg: '#f5f3ff', text: '#7c3aed' }
];

function validateRecordInput(body, isPartial = false) {
  const errors = [];
  if (!isPartial || body.name !== undefined) {
    if (!String(body.name || '').trim()) errors.push('Name is required.');
  }
  if (!isPartial || body.email !== undefined) {
    const email = String(body.email || '').trim();
    if (!email || !email.includes('@')) errors.push('Valid email is required.');
  }
  if (!isPartial || body.department !== undefined) {
    if (!String(body.department || '').trim()) errors.push('Department is required.');
  }
  if (!isPartial || body.role !== undefined) {
    if (!String(body.role || '').trim()) errors.push('Role is required.');
  }
  return errors;
}

async function handleApi(req, res, urlObj) {
  const mediaMatch = urlObj.pathname.match(/^\/api\/tenants\/([a-zA-Z0-9_-]+)\/media$/);
  if (mediaMatch) {
    const slug = mediaMatch[1];
    const mediaDir = path.join(ROOT_DIR, 'projects', 'shared', 'runtime', 'public', 'tenants', slug);
    if (req.method === 'GET') {
      const files = fs.existsSync(mediaDir)
        ? fs.readdirSync(mediaDir).filter((f) => !fs.statSync(path.join(mediaDir, f)).isDirectory())
        : [];
      return sendJson(res, 200, {
        files: files.map((name) => ({ name, url: `/tenants/${slug}/${name}` }))
      });
    }
    if (req.method === 'POST') {
      const chunks = [];
      let total = 0;
      for await (const chunk of req) {
        total += chunk.length;
        if (total > 25 * 1024 * 1024) {
          return sendJson(res, 413, { error: 'File too large (max 25MB)' });
        }
        chunks.push(chunk);
      }
      const body = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
      const safeName = String(body.filename || '').replace(/[^a-zA-Z0-9._-]/g, '_');
      if (!safeName || !body.dataBase64) {
        return sendJson(res, 400, { error: 'filename and dataBase64 are required' });
      }
      fs.mkdirSync(mediaDir, { recursive: true });
      const b64 = String(body.dataBase64).replace(/^data:[^;]+;base64,/, '');
      fs.writeFileSync(path.join(mediaDir, safeName), Buffer.from(b64, 'base64'));
      return sendJson(res, 200, { ok: true, name: safeName, url: `/tenants/${slug}/${safeName}` });
    }
    if (req.method === 'DELETE') {
      const safeName = String(urlObj.searchParams.get('name') || '').replace(/[^a-zA-Z0-9._-]/g, '_');
      if (!safeName) return sendJson(res, 400, { error: 'name is required' });
      const target = path.join(mediaDir, safeName);
      if (fs.existsSync(target)) fs.unlinkSync(target);
      return sendJson(res, 200, { ok: true, deleted: safeName });
    }
  }
  const pathname = urlObj.pathname;
  const method = req.method;

  if (method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    });
    res.end();
    return;
  }

  const db = ensureDatabase();

  // Health endpoint
  if (pathname === '/api/health' && method === 'GET') {
    const completedCount = db.checklist.filter((c) => c.completed).length;
    sendJson(res, 200, {
      service: 'enterprise-design-system',
      status: 'online',
      runtime: `Node.js ${process.version}`,
      uptimeSeconds: Math.round(process.uptime()),
      projectsCount: db.projects.length,
      recordsCount: db.records.length,
      checklistProgress: {
        completed: completedCount,
        total: db.checklist.length,
        percentage: db.checklist.length ? Math.round((completedCount / db.checklist.length) * 100) : 0
      },
      updatedAt: db.meta.updatedAt
    });
    return;
  }

  // Tokens endpoints
  if (pathname === '/api/tokens' && method === 'GET') {
    sendJson(res, 200, { tokens: db.tokens, defaults: DEFAULT_TOKENS });
    return;
  }

  if (pathname === '/api/tokens' && method === 'PUT') {
    const body = await parseJsonBody(req);
    const allowedKeys = Object.keys(DEFAULT_TOKENS);
    for (const key of allowedKeys) {
      if (body[key] !== undefined && String(body[key]).trim() !== '') {
        db.tokens[key] = String(body[key]).trim();
      }
    }
    appendAudit(db, 'TOKENS_UPDATED', 'Theme Studio', `Updated design tokens (${db.tokens.presetName || 'Custom'})`);
    writeDatabase(db);
    sendJson(res, 200, { tokens: db.tokens, message: 'Design tokens saved to backend.' });
    return;
  }

  if (pathname === '/api/tokens/reset' && method === 'POST') {
    db.tokens = { ...DEFAULT_TOKENS };
    appendAudit(db, 'TOKENS_RESET', 'Theme Studio', 'Restored default Enterprise Emerald & Navy tokens.');
    writeDatabase(db);
    sendJson(res, 200, { tokens: db.tokens, message: 'Tokens reset to enterprise defaults.' });
    return;
  }

  // Records CRUD endpoints
  if (pathname === '/api/records' && method === 'GET') {
    const q = (urlObj.searchParams.get('q') || '').toLowerCase().trim();
    const department = urlObj.searchParams.get('department') || 'all';
    const status = urlObj.searchParams.get('status') || 'all';
    const priority = urlObj.searchParams.get('priority') || 'all';

    const filtered = db.records.filter((r) => {
      const matchQuery = !q || [r.id, r.name, r.email, r.role, r.department, r.subTeam]
        .some((field) => String(field || '').toLowerCase().includes(q));
      const matchDept = department === 'all' || r.department === department;
      const matchStatus = status === 'all' || r.status === status;
      const matchPriority = priority === 'all' || r.priority === priority;
      return matchQuery && matchDept && matchStatus && matchPriority;
    });

    sendJson(res, 200, {
      records: filtered,
      total: db.records.length,
      filteredTotal: filtered.length
    });
    return;
  }

  if (pathname === '/api/records' && method === 'POST') {
    const body = await parseJsonBody(req);
    const errors = validateRecordInput(body, false);
    if (errors.length > 0) {
      sendJson(res, 400, { error: errors.join(' ') });
      return;
    }
    const nextNum = 1001 + db.records.length + Math.floor(Math.random() * 90);
    const palette = AVATAR_PALETTES[db.records.length % AVATAR_PALETTES.length];
    const newRecord = {
      id: `DS-${nextNum}`,
      name: String(body.name).trim(),
      email: String(body.email).trim(),
      initials: computeInitials(body.name),
      avatarColor: palette.bg,
      avatarTextColor: palette.text,
      department: String(body.department).trim(),
      subTeam: String(body.subTeam || 'General').trim(),
      role: String(body.role).trim(),
      status: ['Active', 'In Review', 'Blocked'].includes(body.status) ? body.status : 'Active',
      priority: ['Critical', 'High', 'Normal'].includes(body.priority) ? body.priority : 'Normal',
      complianceScore: Math.max(0, Math.min(100, Number(body.complianceScore ?? 90))),
      updatedAt: new Date().toISOString().slice(0, 10)
    };
    db.records.unshift(newRecord);
    appendAudit(db, 'RECORD_CREATED', newRecord.id, `Created ${newRecord.name} (${newRecord.department} / ${newRecord.subTeam})`);
    writeDatabase(db);
    sendJson(res, 201, { record: newRecord, message: 'Record created.' });
    return;
  }

  const recordMatch = pathname.match(/^\/api\/records\/([^/]+)$/);
  if (recordMatch) {
    const recordId = decodeURIComponent(recordMatch[1]);
    const idx = db.records.findIndex((r) => r.id === recordId);

    if (method === 'PUT' || method === 'PATCH') {
      if (idx === -1) {
        sendJson(res, 404, { error: `Record ${recordId} not found.` });
        return;
      }
      if (Array.isArray(body.deleteRouteFolders) && body.deleteRouteFolders.length > 0 && updated.slug) {
        const appRoot = path.resolve(__dirname, 'projects', 'tenants', updated.slug, 'src', 'app');
        for (const r of body.deleteRouteFolders) {
          const clean = String(r || '').replace(/^\/+/, '').replace(/\/+$/, '');
          if (!clean || clean === 'api') continue;
          const targetDir = path.resolve(appRoot, clean);
          if (targetDir.startsWith(appRoot + path.sep) && fs.existsSync(targetDir)) {
            fs.rmSync(targetDir, { recursive: true, force: true });
          }
        }
      }
      const body = await parseJsonBody(req);
      const errors = validateRecordInput(body, true);
      if (errors.length > 0) {
        sendJson(res, 400, { error: errors.join(' ') });
        return;
      }
      const current = db.records[idx];
      const updatedName = body.name !== undefined ? String(body.name).trim() : current.name;
      const updated = {
        ...current,
        name: updatedName,
        initials: computeInitials(updatedName),
        email: body.email !== undefined ? String(body.email).trim() : current.email,
        department: body.department !== undefined ? String(body.department).trim() : current.department,
        subTeam: body.subTeam !== undefined ? String(body.subTeam).trim() : current.subTeam,
        role: body.role !== undefined ? String(body.role).trim() : current.role,
        status: ['Active', 'In Review', 'Blocked'].includes(body.status) ? body.status : current.status,
        priority: ['Critical', 'High', 'Normal'].includes(body.priority) ? body.priority : current.priority,
        complianceScore: body.complianceScore !== undefined ? Math.max(0, Math.min(100, Number(body.complianceScore))) : current.complianceScore,
        updatedAt: new Date().toISOString().slice(0, 10)
      };
      db.records[idx] = updated;
      appendAudit(db, 'RECORD_UPDATED', recordId, `Updated ${updated.name} -> ${updated.status}`);
      writeDatabase(db);
      sendJson(res, 200, { record: updated, message: 'Record updated.' });
      return;
    }

    if (method === 'DELETE') {
      if (idx === -1) {
        sendJson(res, 404, { error: `Record ${recordId} not found.` });
        return;
      }
      const [removed] = db.records.splice(idx, 1);
      appendAudit(db, 'RECORD_DELETED', recordId, `Deleted record ${removed.name}`);
      writeDatabase(db);
      sendJson(res, 200, { deleted: removed, message: 'Record deleted.' });
      return;
    }
  }

  // Checklist endpoints
  if (pathname === '/api/checklist' && method === 'GET') {
    sendJson(res, 200, { checklist: db.checklist });
    return;
  }

  if (pathname === '/api/checklist/bulk' && method === 'PUT') {
    const body = await parseJsonBody(req);
    const completed = Boolean(body.completed);
    db.checklist = db.checklist.map((item) => ({ ...item, completed }));
    appendAudit(db, 'CHECKLIST_BULK', 'Quality Gate', `Marked all ${db.checklist.length} standards as ${completed ? 'Verified' : 'Pending'}`);
    writeDatabase(db);
    sendJson(res, 200, { checklist: db.checklist });
    return;
  }

  if (pathname === '/api/checklist/reset' && method === 'POST') {
    const seed = createSeedDatabase();
    db.checklist = seed.checklist;
    appendAudit(db, 'CHECKLIST_RESET', 'Quality Gate', 'Reset checklist to baseline standards.');
    writeDatabase(db);
    sendJson(res, 200, { checklist: db.checklist });
    return;
  }

  const checklistMatch = pathname.match(/^\/api\/checklist\/([^/]+)$/);
  if (checklistMatch && (method === 'PATCH' || method === 'PUT')) {
    const itemId = decodeURIComponent(checklistMatch[1]);
    const item = db.checklist.find((c) => c.id === itemId);
    if (!item) {
      sendJson(res, 404, { error: `Standard ${itemId} not found.` });
      return;
    }
    const body = await parseJsonBody(req);
    item.completed = Boolean(body.completed);
    appendAudit(db, 'STANDARD_TOGGLED', item.id, `${item.title} marked ${item.completed ? 'Verified' : 'Pending'}`);
    writeDatabase(db);
    sendJson(res, 200, { item });
    return;
  }

  // Dynamic Header & Footer Template Collection Endpoint
  if (pathname === '/api/templates' && method === 'GET') {
    sendJson(res, 200, {
      headers: layoutTemplates.HEADER_TEMPLATES,
      footers: layoutTemplates.FOOTER_TEMPLATES,
      sidebars: layoutTemplates.SIDEBAR_TEMPLATES,
      sections: layoutTemplates.SAAS_SECTION_TEMPLATES,
      blueprints: [layoutTemplates.SAAS_BLUEPRINT_PRESET]
    });
    return;
  }

  // React + Next.js Projects End-to-End Lifecycle Endpoints
  if (pathname === '/api/projects/reorder' && method === 'PUT') {
    const body = await parseJsonBody(req);
    const orderedIds = Array.isArray(body.orderedIds) ? body.orderedIds.map(String) : [];
    const byId = new Map(db.projects.map((p) => [p.id, p]));
    const reordered = [];
    for (const id of orderedIds) {
      if (byId.has(id)) {
        reordered.push(byId.get(id));
        byId.delete(id);
      }
    }
    for (const remaining of byId.values()) {
      reordered.push(remaining);
    }
    db.projects = reordered;
    writeDatabase(db);
    sendJson(res, 200, { projects: db.projects, message: 'Project order saved.' });
    return;
  }

  if (pathname === '/api/projects' && method === 'GET') {
    const q = (urlObj.searchParams.get('q') || '').toLowerCase().trim();
    const status = urlObj.searchParams.get('status') || 'all';
    const router = urlObj.searchParams.get('router') || 'all';

    const projects = (db.projects || []).filter((p) => {
      const matchQ = !q || [p.id, p.name, p.slug, p.owner, p.description]
        .some((f) => String(f || '').toLowerCase().includes(q));
      const matchStatus = status === 'all' || p.status === status;
      const matchRouter = router === 'all' || p.router === router;
      return matchQ && matchStatus && matchRouter;
    }).map((p) => ({
      ...p,
      fileCount: scaffolder.listProjectFiles(p).length
    }));

    sendJson(res, 200, { projects, total: (db.projects || []).length });
    return;
  }

  if (pathname === '/api/projects' && method === 'POST') {
    const body = await parseJsonBody(req);
    const name = String(body.name || '').trim();
    if (!name) {
      sendJson(res, 400, { error: 'Project name is required.' });
      return;
    }
    const baseSlug = scaffolder.toSafeSlug(body.slug || name);
    let slug = baseSlug;
    let counter = 2;
    while (db.projects.some((p) => p.slug === slug)) {
      slug = `${baseSlug}-${counter++}`;
    }

    let newProjId = `PRJ-${1001 + db.projects.length}`;
    let idAttempt = 1001 + db.projects.length;
    while (db.projects.some((p) => p.id === newProjId)) {
      idAttempt++;
      newProjId = `PRJ-${idAttempt}`;
    }

    const project = {
      id: newProjId,
      name,
      slug,
      description: String(body.description || 'Enterprise React + Next.js application powered by Design System tokens.').trim(),
      owner: String(body.owner || 'Platform Team').trim(),
      framework: String(body.framework || 'React 19 + Next.js 15').trim(),
      architecture: scaffolder.normalizeArchitecture(body.architecture),
      router: body.router === 'Pages Router' ? 'Pages Router' : 'App Router',
      styling: String(body.styling || 'Tailwind CSS + DS Tokens').trim(),
      typescript: body.typescript !== false,
      status: ['Draft', 'Active', 'In Review', 'Archived'].includes(body.status) ? body.status : 'Active',
      version: String(body.version || '0.1.0').trim(),
      complianceScore: Math.max(0, Math.min(100, Number(body.complianceScore ?? 95))),
      headerTemplate: body.randomizeTemplates
        ? layoutTemplates.pickRandomTemplateId('header')
        : layoutTemplates.normalizeTemplateSelection('header', body.headerTemplate),
      footerTemplate: body.randomizeTemplates
        ? layoutTemplates.pickRandomTemplateId('footer')
        : layoutTemplates.normalizeTemplateSelection('footer', body.footerTemplate),
      sidebarTemplate: body.randomizeTemplates
        ? layoutTemplates.pickRandomTemplateId('sidebar')
        : layoutTemplates.normalizeTemplateSelection('sidebar', body.sidebarTemplate),
      rightSidebarTemplate: layoutTemplates.normalizeTemplateSelection('sidebar', body.rightSidebarTemplate || 'none'),
      sidebarPosition: ['left', 'right', 'both'].includes(body.sidebarPosition) ? body.sidebarPosition : 'left',
      sections: layoutTemplates.normalizeSections(body.sections),
      routeSections: layoutTemplates.normalizeRouteSections(body.routeSections),
      components: Array.isArray(body.components) && body.components.length ? body.components : ['Button', 'StatusPill', 'Avatar', 'DataTable'],
      routes: Array.isArray(body.routes) && body.routes.length ? body.routes : ['/'],
      theme: sanitizeThemePayload(body.theme, db.tokens),
      updatedAt: new Date().toISOString().slice(0, 10)
    };

    const files = scaffolder.scaffoldProjectToDisk(project, db.tokens, { overwriteConfig: true, overwritePages: true });
    const teamMembers = scaffolder.writeTenantMembers(project.slug, body.members);
    db.projects.unshift(project);
    appendAudit(db, 'PROJECT_CREATED', project.slug, `Created & scaffolded ${project.name} (${files.length} files in /projects/${project.slug})`);
    writeDatabase(db);
    sendJson(res, 201, { project: { ...project, fileCount: files.length, memberCount: teamMembers.length }, files, message: `Project ${project.name} created and scaffolded.` });
    return;
  }

  const projectActionMatch = pathname.match(/^\/api\/projects\/([^/]+)\/(scaffold|routes|files|randomize-layout)$/);
  if (projectActionMatch) {
    const projectId = decodeURIComponent(projectActionMatch[1]);
    const action = projectActionMatch[2];
    const project = db.projects.find((p) => p.id === projectId || p.slug === projectId);
    if (!project) {
      sendJson(res, 404, { error: `Project ${projectId} not found.` });
      return;
    }

    if (action === 'randomize-layout' && method === 'POST') {
      if (Array.isArray(body.deleteRouteFolders) && body.deleteRouteFolders.length > 0 && updated.slug) {
        const appRoot = path.resolve(__dirname, 'projects', 'tenants', updated.slug, 'src', 'app');
        for (const r of body.deleteRouteFolders) {
          const clean = String(r || '').replace(/^\/+/, '').replace(/\/+$/, '');
          if (!clean || clean === 'api') continue;
          const targetDir = path.resolve(appRoot, clean);
          if (targetDir.startsWith(appRoot + path.sep) && fs.existsSync(targetDir)) {
            fs.rmSync(targetDir, { recursive: true, force: true });
          }
        }
      }
      const body = await parseJsonBody(req);
      const mode = body.mode === 'auto' ? 'auto' : 'pick';
      project.headerTemplate = mode === 'auto'
        ? 'random'
        : layoutTemplates.pickRandomTemplateId('header', project.headerTemplate);
      project.footerTemplate = mode === 'auto'
        ? 'random'
        : layoutTemplates.pickRandomTemplateId('footer', project.footerTemplate);
      project.sidebarTemplate = mode === 'auto'
        ? 'random'
        : layoutTemplates.pickRandomTemplateId('sidebar', project.sidebarTemplate);
      project.updatedAt = new Date().toISOString().slice(0, 10);
      const files = scaffolder.scaffoldProjectToDisk(project, db.tokens, { overwriteConfig: true, overwritePages: false });
      appendAudit(db, 'PROJECT_LAYOUT_RANDOMIZED', project.slug, `Header: ${project.headerTemplate}, Sidebar: ${project.sidebarTemplate}, Footer: ${project.footerTemplate}`);
      writeDatabase(db);
      sendJson(res, 200, { project: { ...project, fileCount: files.length }, files, message: 'Header, Sidebar & Footer templates randomized and synced.' });
      return;
    }

    if (action === 'scaffold' && method === 'POST') {
      if (Array.isArray(body.deleteRouteFolders) && body.deleteRouteFolders.length > 0 && updated.slug) {
        const appRoot = path.resolve(__dirname, 'projects', 'tenants', updated.slug, 'src', 'app');
        for (const r of body.deleteRouteFolders) {
          const clean = String(r || '').replace(/^\/+/, '').replace(/\/+$/, '');
          if (!clean || clean === 'api') continue;
          const targetDir = path.resolve(appRoot, clean);
          if (targetDir.startsWith(appRoot + path.sep) && fs.existsSync(targetDir)) {
            fs.rmSync(targetDir, { recursive: true, force: true });
          }
        }
      }
      const body = await parseJsonBody(req);
      const files = scaffolder.scaffoldProjectToDisk(project, db.tokens, {
        overwriteConfig: true,
        overwritePages: Boolean(body.overwritePages)
      });
      project.updatedAt = new Date().toISOString().slice(0, 10);
      appendAudit(db, 'PROJECT_SCAFFOLDED', project.slug, `Synced Next.js config, tokens, and components (${files.length} files)`);
      writeDatabase(db);
      sendJson(res, 200, { project, files, message: 'Scaffold synced to disk.' });
      return;
    }

    if (action === 'routes' && method === 'POST') {
      if (Array.isArray(body.deleteRouteFolders) && body.deleteRouteFolders.length > 0 && updated.slug) {
        const appRoot = path.resolve(__dirname, 'projects', 'tenants', updated.slug, 'src', 'app');
        for (const r of body.deleteRouteFolders) {
          const clean = String(r || '').replace(/^\/+/, '').replace(/\/+$/, '');
          if (!clean || clean === 'api') continue;
          const targetDir = path.resolve(appRoot, clean);
          if (targetDir.startsWith(appRoot + path.sep) && fs.existsSync(targetDir)) {
            fs.rmSync(targetDir, { recursive: true, force: true });
          }
        }
      }
      const body = await parseJsonBody(req);
      const created = scaffolder.createProjectRoute(project, body.route, body.title);
      project.routes = Array.from(new Set([...(project.routes || ['/']), created.route]));
      project.updatedAt = new Date().toISOString().slice(0, 10);
      appendAudit(db, 'PROJECT_ROUTE_ADDED', project.slug, `Added route ${created.route} (${created.file})`);
      writeDatabase(db);
      sendJson(res, 201, { ...created, routes: project.routes, files: scaffolder.listProjectFiles(project) });
      return;
    }

    // Delete a page completely: its page file, menu entry, and saved sections.
    if (action === 'routes' && method === 'DELETE') {
      const route = '/' + String(urlObj.searchParams.get('route') || '').trim().replace(/^\/+|\/+$/g, '');
      if (route === '/') {
        sendJson(res, 400, { error: 'The home page (/) cannot be deleted.' });
        return;
      }
      const removed = scaffolder.deleteProjectRoute(project, route);
      project.routes = (project.routes || ['/']).filter((r) => r !== route);
      if (project.menuMeta && typeof project.menuMeta === 'object') {
        delete project.menuMeta[route];
        if (Array.isArray(project.menuMeta.__order)) {
          project.menuMeta.__order = project.menuMeta.__order.filter((k) => k !== route);
        }
      }
      if (project.routeSections && typeof project.routeSections === 'object') {
        delete project.routeSections[route];
      }
      project.updatedAt = new Date().toISOString().slice(0, 10);
      // Re-sync tenant.config.json so the runtime stops listing the page.
      scaffolder.scaffoldProjectToDisk(project, db.tokens, { overwriteConfig: true, overwritePages: false });
      appendAudit(db, 'PROJECT_ROUTE_DELETED', project.slug, `Deleted route ${route} (${removed.deleted.join(', ') || 'no page file on disk'})`);
      writeDatabase(db);
      sendJson(res, 200, { ...removed, project });
      return;
    }

    if (action === 'files' && method === 'GET') {
      const relPath = urlObj.searchParams.get('path');
      if (!relPath) {
        sendJson(res, 200, { files: scaffolder.listProjectFiles(project) });
        return;
      }
      const fileData = scaffolder.readProjectFile(project, relPath);
      sendJson(res, 200, fileData);
      return;
    }

    if (action === 'files' && method === 'PUT') {
      if (Array.isArray(body.deleteRouteFolders) && body.deleteRouteFolders.length > 0 && updated.slug) {
        const appRoot = path.resolve(__dirname, 'projects', 'tenants', updated.slug, 'src', 'app');
        for (const r of body.deleteRouteFolders) {
          const clean = String(r || '').replace(/^\/+/, '').replace(/\/+$/, '');
          if (!clean || clean === 'api') continue;
          const targetDir = path.resolve(appRoot, clean);
          if (targetDir.startsWith(appRoot + path.sep) && fs.existsSync(targetDir)) {
            fs.rmSync(targetDir, { recursive: true, force: true });
          }
        }
      }
      const body = await parseJsonBody(req);
      if (!body.path) {
        sendJson(res, 400, { error: 'File path is required.' });
        return;
      }
      const saved = scaffolder.writeProjectFile(project, body.path, body.content);
      project.updatedAt = new Date().toISOString().slice(0, 10);
      appendAudit(db, 'PROJECT_FILE_SAVED', `${project.slug}:${saved.path}`, `Saved ${saved.size} bytes`);
      writeDatabase(db);
      sendJson(res, 200, { saved, files: scaffolder.listProjectFiles(project) });
      return;
    }

    if (action === 'files' && method === 'DELETE') {
      const relPath = urlObj.searchParams.get('path');
      if (!relPath) {
        sendJson(res, 400, { error: 'File path query parameter is required.' });
        return;
      }
      const removed = scaffolder.deleteProjectFile(project, relPath);
      project.updatedAt = new Date().toISOString().slice(0, 10);
      appendAudit(db, 'PROJECT_FILE_DELETED', `${project.slug}:${removed.deleted}`, 'Deleted file from project workspace');
      writeDatabase(db);
      sendJson(res, 200, { ...removed, files: scaffolder.listProjectFiles(project) });
      return;
    }
  }

  const projectMatch = pathname.match(/^\/api\/projects\/([^/]+)$/);
  if (projectMatch) {
    const projectId = decodeURIComponent(projectMatch[1]);
    const idx = db.projects.findIndex((p) => p.id === projectId || p.slug === projectId);
    if (idx === -1) {
      sendJson(res, 404, { error: `Project ${projectId} not found.` });
      return;
    }

    if (method === 'GET') {
      const project = db.projects[idx];
      const files = scaffolder.listProjectFiles(project);
      sendJson(res, 200, { project: { ...project, fileCount: files.length }, files, workspacePath: scaffolder.getProjectDir(project.slug) });
      return;
    }

    if (method === 'PUT' || method === 'PATCH') {
      if (Array.isArray(body.deleteRouteFolders) && body.deleteRouteFolders.length > 0 && updated.slug) {
        const appRoot = path.resolve(__dirname, 'projects', 'tenants', updated.slug, 'src', 'app');
        for (const r of body.deleteRouteFolders) {
          const clean = String(r || '').replace(/^\/+/, '').replace(/\/+$/, '');
          if (!clean || clean === 'api') continue;
          const targetDir = path.resolve(appRoot, clean);
          if (targetDir.startsWith(appRoot + path.sep) && fs.existsSync(targetDir)) {
            fs.rmSync(targetDir, { recursive: true, force: true });
          }
        }
      }
      const body = await parseJsonBody(req);
      const current = db.projects[idx];
      const updated = {
        ...current,
        name: body.name !== undefined ? String(body.name).trim() || current.name : current.name,
        description: body.description !== undefined ? String(body.description).trim() : current.description,
        owner: body.owner !== undefined ? String(body.owner).trim() : current.owner,
        architecture: body.architecture !== undefined ? scaffolder.normalizeArchitecture(body.architecture) : scaffolder.normalizeArchitecture(current.architecture),
        router: body.router === 'Pages Router' ? 'Pages Router' : body.router === 'App Router' ? 'App Router' : current.router,
        styling: body.styling !== undefined ? String(body.styling).trim() : current.styling,
        status: ['Draft', 'Active', 'In Review', 'Archived'].includes(body.status) ? body.status : current.status,
        version: body.version !== undefined ? String(body.version).trim() : current.version,
        complianceScore: body.complianceScore !== undefined ? Math.max(0, Math.min(100, Number(body.complianceScore))) : current.complianceScore,
        headerTemplate: body.headerTemplate !== undefined
          ? layoutTemplates.normalizeTemplateSelection('header', body.headerTemplate)
          : (current.headerTemplate || 'random'),
        footerTemplate: body.footerTemplate !== undefined
          ? layoutTemplates.normalizeTemplateSelection('footer', body.footerTemplate)
          : (current.footerTemplate || 'random'),
        sidebarTemplate: body.sidebarTemplate !== undefined
          ? layoutTemplates.normalizeTemplateSelection('sidebar', body.sidebarTemplate)
          : (current.sidebarTemplate || 'classic-card'),
        rightSidebarTemplate: body.rightSidebarTemplate !== undefined
          ? layoutTemplates.normalizeTemplateSelection('sidebar', body.rightSidebarTemplate)
          : (current.rightSidebarTemplate || 'none'),
        sidebarPosition: body.sidebarPosition !== undefined
          ? (['left', 'right', 'both'].includes(body.sidebarPosition) ? body.sidebarPosition : 'left')
          : (current.sidebarPosition || 'left'),
        brandingEnabled: body.brandingEnabled !== undefined ? Boolean(body.brandingEnabled) : (current.brandingEnabled !== false),
        sections: body.sections !== undefined
          ? layoutTemplates.normalizeSections(body.sections)
          : (Array.isArray(current.sections) ? current.sections : []),
        routeSections: body.routeSections !== undefined
          ? layoutTemplates.normalizeRouteSections(body.routeSections)
          : (current.routeSections && typeof current.routeSections === 'object' ? current.routeSections : {}),
        routeLayouts: (body.routeLayouts && typeof body.routeLayouts === 'object' && !Array.isArray(body.routeLayouts))
          ? body.routeLayouts
          : (current.routeLayouts && typeof current.routeLayouts === 'object' ? current.routeLayouts : {}),
        components: Array.isArray(body.components) ? body.components : current.components,
        routes: Array.isArray(body.routes) ? body.routes : current.routes,
        menuMeta: (body.menuMeta && typeof body.menuMeta === 'object' && !Array.isArray(body.menuMeta))
          ? body.menuMeta
          : (current.menuMeta && typeof current.menuMeta === 'object' ? current.menuMeta : {}),
        theme: body.theme ? sanitizeThemePayload(body.theme, { ...db.tokens, ...(current.theme || {}) }) : current.theme,
        updatedAt: new Date().toISOString().slice(0, 10)
      };
      db.projects[idx] = updated;
      const files = scaffolder.scaffoldProjectToDisk(updated, db.tokens, { overwriteConfig: true, overwritePages: false });
      appendAudit(db, 'PROJECT_UPDATED', updated.slug, `Updated ${updated.name} (${updated.status}, ${updated.router})`);
      writeDatabase(db);
      sendJson(res, 200, { project: { ...updated, fileCount: files.length }, files, message: 'Project updated & synced.' });
      return;
    }

    if (method === 'DELETE') {
      const [removed] = db.projects.splice(idx, 1);
      const diskResult = scaffolder.deleteProjectFromDisk(removed);
      const deletedDisk = typeof diskResult === 'object' ? Boolean(diskResult.removed) : Boolean(diskResult);
      const removedPaths = typeof diskResult === 'object' && Array.isArray(diskResult.removedPaths)
        ? diskResult.removedPaths
        : [];
      if (Array.isArray(db.auditLogs)) {
        const slugLower = String(removed.slug || '').toLowerCase();
        const idLower = String(removed.id || '').toLowerCase();
        const nameLower = String(removed.name || '').toLowerCase();
        db.auditLogs = db.auditLogs.filter((entry) => {
          const target = String(entry.target || '').toLowerCase();
          const detail = String(entry.detail || '').toLowerCase();
          if (target === slugLower || target.startsWith(`${slugLower}:`) || target === idLower) return false;
          if (slugLower && detail.includes(slugLower)) return false;
          if (nameLower && detail.includes(nameLower)) return false;
          return true;
        });
      }
      if (Array.isArray(db.records)) {
        db.records = db.records.filter((r) => r.projectId !== removed.id && r.tenant !== removed.slug);
      }
      writeDatabase(db);
      sendJson(res, 200, {
        deleted: removed,
        deletedDisk,
        removedPaths,
        message: `Project ${removed.name} and all its dependencies permanently deleted.`
      });
      return;
    }
  }

  // Multi-Tenant Shared Core Workspace Endpoints (/projects/shared/*)
  if (pathname === '/api/workspace/shared' && method === 'GET') {
    const relPath = urlObj.searchParams.get('path');
    if (relPath) {
      sendJson(res, 200, scaffolder.readSharedFile(relPath));
      return;
    }
    sendJson(res, 200, {
      summary: scaffolder.getWorkspaceSummary(),
      files: scaffolder.listSharedFiles()
    });
    return;
  }

  if (pathname === '/api/workspace/shared' && method === 'PUT') {
    const body = await parseJsonBody(req);
    if (!body.path) {
      sendJson(res, 400, { error: 'Shared file path is required.' });
      return;
    }
    const saved = scaffolder.writeSharedFile(body.path, body.content);
    appendAudit(db, 'SHARED_CORE_UPDATED', saved.path, `Updated common workspace file (${saved.size} bytes)`);
    writeDatabase(db);
    sendJson(res, 200, { saved, files: scaffolder.listSharedFiles() });
    return;
  }

  // Audit logs & bundle export
  if (pathname === '/api/audit-logs' && method === 'GET') {
    sendJson(res, 200, { logs: db.auditLogs || [] });
    return;
  }

  if (pathname === '/api/export/bundle' && method === 'GET') {
    sendJson(res, 200, {
      exportedAt: new Date().toISOString(),
      meta: db.meta,
      tokens: db.tokens,
      projects: db.projects || [],
      records: db.records,
      checklist: db.checklist
    });
    return;
  }

  sendJson(res, 404, { error: `API route not found: ${method} ${pathname}` });
}

function serveStatic(req, res, urlObj) {
  let reqPath = decodeURIComponent(urlObj.pathname);
  if (reqPath === '/') reqPath = '/index.html';

  const safePath = path.normalize(reqPath).replace(/^(\.\.[/\\])+/, '');
  if (safePath.split(/[\\/]/).some((seg) => seg.startsWith('.'))) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }
  let filePath = path.join(ROOT_DIR, safePath);

  if (!filePath.startsWith(ROOT_DIR)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    const dirIndex = path.join(filePath, 'index.html');
    if (fs.existsSync(dirIndex)) {
      filePath = dirIndex;
    } else if (fs.existsSync(`${filePath}.html`)) {
      filePath = `${filePath}.html`;
    }
  } else if (!fs.existsSync(filePath) && !path.extname(filePath) && fs.existsSync(`${filePath}.html`)) {
    filePath = `${filePath}.html`;
  }

  if (!fs.existsSync(filePath)) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('404 Not Found');
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Internal Server Error');
      return;
    }
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(content);
  });
}

const server = http.createServer(async (req, res) => {
  try {
    const urlObj = new URL(req.url, `http://${req.headers.host || `${HOST}:${PORT}`}`);
    if (urlObj.pathname.startsWith('/api/')) {
      await handleApi(req, res, urlObj);
    } else {
      serveStatic(req, res, urlObj);
    }
  } catch (err) {
    sendJson(res, 500, { error: err.message || 'Unexpected server error' });
  }
});

ensureDatabase();

server.listen(PORT, HOST, () => {
  console.log(`\n  Enterprise Design System server running at:`);
  console.log(`  > Local:   http://${HOST}:${PORT}`);
  console.log(`  > API:     http://${HOST}:${PORT}/api/health\n`);
});
