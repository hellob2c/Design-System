/**
 * Enterprise Design System - Frontend API Client
 * Communicates with the Node.js REST API (/api/*) and falls back gracefully
 * to localStorage if opened directly without the Node.js server.
 */

(function (global) {
  const LOCAL_FALLBACK_KEY = 'DS_OFFLINE_FALLBACK_V2';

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

  let backendOnline = false;
  let resolvedApiBase = null;

  async function probeHealthAt(base) {
    try {
      const res = await fetch(`${base}/api/health`, { method: 'GET' });
      if (!res.ok) return null;
      const ctype = res.headers.get('content-type') || '';
      if (!ctype.includes('application/json')) return null;
      const data = await res.json().catch(() => null);
      if (data && data.status === 'online' && (data.service === 'enterprise-design-system' || data.checklistProgress)) {
        return { base, data };
      }
      return null;
    } catch {
      return null;
    }
  }

  async function ensureApiBase() {
    if (resolvedApiBase !== null) return resolvedApiBase;
    const candidates = [];
    if (window.location.protocol.startsWith('http')) {
      candidates.push('');
    }
    candidates.push('http://127.0.0.1:3456', 'http://localhost:3456', 'http://127.0.0.1:3000', 'http://localhost:3000');

    for (const candidate of candidates) {
      const hit = await probeHealthAt(candidate);
      if (hit) {
        resolvedApiBase = hit.base;
        backendOnline = true;
        return resolvedApiBase;
      }
    }
    resolvedApiBase = '';
    backendOnline = false;
    return resolvedApiBase;
  }

  async function request(path, options = {}) {
    await ensureApiBase();
    const url = `${resolvedApiBase}${path}`;
    const config = {
      headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
      ...options
    };
    const response = await fetch(url, config);
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const err = new Error(data.error || `HTTP ${response.status}`);
      err.status = response.status;
      throw err;
    }
    backendOnline = true;
    return data;
  }

  function getLocalFallback() {
    try {
      const raw = localStorage.getItem(LOCAL_FALLBACK_KEY);
      if (raw) return JSON.parse(raw);
    } catch {
      // ignore storage errors
    }
    return {
      tokens: { ...DEFAULT_TOKENS },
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
        }
      ],
      checklist: [],
      auditLogs: [
        {
          id: 'LOG-LOCAL',
          action: 'LOCAL_MODE',
          target: 'Browser Storage',
          detail: 'Running in offline browser fallback mode. Start Node.js server (node server.js) for full API persistence.',
          timestamp: new Date().toISOString()
        }
      ]
    };
  }

  function saveLocalFallback(state) {
    try {
      localStorage.setItem(LOCAL_FALLBACK_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }

  const api = {
    isBackendOnline: () => backendOnline,

    async checkHealth() {
      resolvedApiBase = null;
      await ensureApiBase();
      if (backendOnline) {
        try {
          const res = await request('/api/health');
          return res;
        } catch {
          backendOnline = false;
        }
      }
      return {
        status: 'offline-fallback',
        runtime: 'Browser LocalStorage',
        uptimeSeconds: 0
      };
    },

    async getTokens() {
      try {
        return await request('/api/tokens');
      } catch {
        const local = getLocalFallback();
        return { tokens: local.tokens || { ...DEFAULT_TOKENS }, defaults: DEFAULT_TOKENS };
      }
    },

    async saveTokens(tokens) {
      try {
        return await request('/api/tokens', {
          method: 'PUT',
          body: JSON.stringify(tokens)
        });
      } catch {
        const local = getLocalFallback();
        local.tokens = { ...local.tokens, ...tokens };
        saveLocalFallback(local);
        return { tokens: local.tokens, message: 'Saved locally (offline fallback).' };
      }
    },

    async resetTokens() {
      try {
        return await request('/api/tokens/reset', { method: 'POST' });
      } catch {
        const local = getLocalFallback();
        local.tokens = { ...DEFAULT_TOKENS };
        saveLocalFallback(local);
        return { tokens: local.tokens, message: 'Tokens reset locally.' };
      }
    },

    async getRecords(params = {}) {
      const qs = new URLSearchParams();
      if (params.q) qs.set('q', params.q);
      if (params.department && params.department !== 'all') qs.set('department', params.department);
      if (params.status && params.status !== 'all') qs.set('status', params.status);
      if (params.priority && params.priority !== 'all') qs.set('priority', params.priority);
      const queryStr = qs.toString() ? `?${qs.toString()}` : '';

      try {
        return await request(`/api/records${queryStr}`);
      } catch {
        const local = getLocalFallback();
        return { records: local.records, total: local.records.length, filteredTotal: local.records.length };
      }
    },

    async createRecord(payload) {
      try {
        return await request('/api/records', {
          method: 'POST',
          body: JSON.stringify(payload)
        });
      } catch (err) {
        if (backendOnline) throw err;
        const local = getLocalFallback();
        const initials = String(payload.name || 'DS').trim().split(/\s+/).map((p) => p[0]).join('').slice(0, 2).toUpperCase();
        const record = {
          id: `DS-${Math.floor(1000 + Math.random() * 9000)}`,
          ...payload,
          initials,
          avatarColor: '#eaf8f0',
          avatarTextColor: '#009b4d',
          updatedAt: new Date().toISOString().slice(0, 10)
        };
        local.records.unshift(record);
        saveLocalFallback(local);
        return { record, message: 'Created locally.' };
      }
    },

    async updateRecord(id, payload) {
      try {
        return await request(`/api/records/${encodeURIComponent(id)}`, {
          method: 'PUT',
          body: JSON.stringify(payload)
        });
      } catch (err) {
        if (backendOnline) throw err;
        const local = getLocalFallback();
        const idx = local.records.findIndex((r) => r.id === id);
        if (idx >= 0) {
          local.records[idx] = { ...local.records[idx], ...payload, updatedAt: new Date().toISOString().slice(0, 10) };
          saveLocalFallback(local);
          return { record: local.records[idx] };
        }
        throw err;
      }
    },

    async deleteRecord(id) {
      try {
        return await request(`/api/records/${encodeURIComponent(id)}`, {
          method: 'DELETE'
        });
      } catch (err) {
        if (backendOnline) throw err;
        const local = getLocalFallback();
        local.records = local.records.filter((r) => r.id !== id);
        saveLocalFallback(local);
        return { message: 'Deleted locally.' };
      }
    },

    async getChecklist() {
      try {
        return await request('/api/checklist');
      } catch {
        const local = getLocalFallback();
        return { checklist: local.checklist || [] };
      }
    },

    async toggleChecklistItem(id, completed) {
      try {
        return await request(`/api/checklist/${encodeURIComponent(id)}`, {
          method: 'PATCH',
          body: JSON.stringify({ completed })
        });
      } catch {
        const local = getLocalFallback();
        const found = (local.checklist || []).find((c) => c.id === id);
        if (found) found.completed = completed;
        saveLocalFallback(local);
        return { item: found };
      }
    },

    async bulkChecklist(completed) {
      try {
        return await request('/api/checklist/bulk', {
          method: 'PUT',
          body: JSON.stringify({ completed })
        });
      } catch {
        return { checklist: [] };
      }
    },

    async resetChecklist() {
      try {
        return await request('/api/checklist/reset', { method: 'POST' });
      } catch {
        return { checklist: [] };
      }
    },

    async getAuditLogs() {
      try {
        return await request('/api/audit-logs');
      } catch {
        return { logs: getLocalFallback().auditLogs || [] };
      }
    },

    async getExportBundle() {
      try {
        return await request('/api/export/bundle');
      } catch {
        return getLocalFallback();
      }
    },

    // React + Next.js Project Lifecycle APIs (with offline/static server fallback)
    async getProjects(params = {}) {
      const qs = new URLSearchParams();
      if (params.q) qs.set('q', params.q);
      if (params.status && params.status !== 'all') qs.set('status', params.status);
      if (params.router && params.router !== 'all') qs.set('router', params.router);
      const qStr = qs.toString() ? `?${qs.toString()}` : '';
      try {
        return await request(`/api/projects${qStr}`);
      } catch (err) {
        if (backendOnline && err.status && err.status < 500 && err.status !== 404 && err.status !== 405) throw err;
        const local = getLocalFallback();
        local.projects = local.projects || [];
        return { projects: local.projects, total: local.projects.length };
      }
    },

    async createProject(payload) {
      try {
        return await request('/api/projects', {
          method: 'POST',
          body: JSON.stringify(payload)
        });
      } catch (err) {
        if (backendOnline && err.status === 400) throw err;
        const local = getLocalFallback();
        local.projects = local.projects || [];
        local.projectFiles = local.projectFiles || {};
        const slug = String(payload.slug || payload.name || 'nextjs-app').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'nextjs-app';
        const arch = payload.architecture || 'hybrid';
        const comps = Array.isArray(payload.components) ? payload.components : ['Button', 'StatusPill'];
        const project = {
          id: `PRJ-${Math.floor(1000 + Math.random() * 9000)}`,
          name: payload.name || 'Untitled Project',
          slug,
          description: payload.description || '',
          owner: payload.owner || 'Platform Team',
          framework: 'React 19 + Next.js 15',
          architecture: arch,
          router: payload.router || 'App Router',
          status: payload.status || 'Active',
          version: payload.version || '0.1.0',
          complianceScore: 95,
          components: comps,
          routes: ['/'],
          updatedAt: new Date().toISOString().slice(0, 10)
        };
        const baseCompDir = arch === 'layer-based' ? 'src/components/ds' : arch === 'feature-based' ? 'src/shared/components/ds' : 'src/shared/ui';
        const vFiles = {
          'package.json': JSON.stringify({ name: slug, version: project.version, dependencies: { next: '^15.1.0', react: '^19.0.0' } }, null, 2),
          'src/app/page.tsx': `export default function HomePage() {\n  return <main className="p-8"><h1>${project.name}</h1></main>;\n}\n`
        };
        comps.forEach((c) => { vFiles[`${baseCompDir}/${c}.tsx`] = `export function ${c}() {\n  return null;\n}\n`; });
        project.fileCount = Object.keys(vFiles).length;
        local.projectFiles[project.id] = vFiles;
        local.projects.unshift(project);
        saveLocalFallback(local);
        const files = Object.entries(vFiles).map(([p, content]) => ({ path: p, size: content.length, updatedAt: new Date().toISOString() }));
        return { project, files, message: 'Created in browser storage (run node server.js for disk scaffolding).' };
      }
    },

    async getProject(id) {
      try {
        return await request(`/api/projects/${encodeURIComponent(id)}`);
      } catch (err) {
        if (backendOnline && err.status === 404) throw err;
        const local = getLocalFallback();
        const project = (local.projects || []).find((p) => p.id === id || p.slug === id);
        if (!project) throw new Error('Project not found.');
        const vFiles = (local.projectFiles && local.projectFiles[project.id]) || {};
        const files = Object.entries(vFiles).map(([p, content]) => ({ path: p, size: content.length, updatedAt: new Date().toISOString() }));
        return { project, files, workspacePath: `browser-storage://${project.slug}` };
      }
    },

    async updateProject(id, payload) {
      try {
        return await request(`/api/projects/${encodeURIComponent(id)}`, {
          method: 'PUT',
          body: JSON.stringify(payload)
        });
      } catch (err) {
        if (backendOnline && err.status === 400) throw err;
        const local = getLocalFallback();
        const idx = (local.projects || []).findIndex((p) => p.id === id || p.slug === id);
        if (idx === -1) throw new Error('Project not found.');
        local.projects[idx] = { ...local.projects[idx], ...payload, updatedAt: new Date().toISOString().slice(0, 10) };
        saveLocalFallback(local);
        return { project: local.projects[idx], files: [] };
      }
    },

    async deleteProject(id) {
      try {
        return await request(`/api/projects/${encodeURIComponent(id)}`, {
          method: 'DELETE'
        });
      } catch (err) {
        if (backendOnline && err.status === 404) throw err;
        const local = getLocalFallback();
        local.projects = (local.projects || []).filter((p) => p.id !== id && p.slug !== id);
        if (local.projectFiles) delete local.projectFiles[id];
        saveLocalFallback(local);
        return { message: 'Deleted from browser storage.' };
      }
    },

    async scaffoldProject(id, overwritePages = false) {
      try {
        return await request(`/api/projects/${encodeURIComponent(id)}/scaffold`, {
          method: 'POST',
          body: JSON.stringify({ overwritePages })
        });
      } catch {
        return this.getProject(id);
      }
    },

    async addProjectRoute(id, route, title) {
      try {
        return await request(`/api/projects/${encodeURIComponent(id)}/routes`, {
          method: 'POST',
          body: JSON.stringify({ route, title })
        });
      } catch {
        const local = getLocalFallback();
        const project = (local.projects || []).find((p) => p.id === id || p.slug === id);
        if (!project) throw new Error('Project not found.');
        const clean = String(route || '').trim().replace(/^\/+|\/+$/g, '');
        const fullRoute = `/${clean}`;
        project.routes = Array.from(new Set([...(project.routes || ['/']), fullRoute]));
        local.projectFiles = local.projectFiles || {};
        local.projectFiles[project.id] = local.projectFiles[project.id] || {};
        const relFile = `src/app/${clean}/page.tsx`;
        local.projectFiles[project.id][relFile] = `export default function Page() { return <main className="p-8"><h1>${title || clean}</h1></main>; }\n`;
        saveLocalFallback(local);
        const files = Object.entries(local.projectFiles[project.id]).map(([p, c]) => ({ path: p, size: c.length, updatedAt: new Date().toISOString() }));
        return { route: fullRoute, file: relFile, routes: project.routes, files };
      }
    },

    // Destructive: deletes the page file, menu entry and saved sections on the server.
    // No local fallback — if the server is unreachable this throws so nothing looks deleted when it isn't.
    async deleteProjectRoute(id, route) {
      return request(`/api/projects/${encodeURIComponent(id)}/routes?route=${encodeURIComponent(route)}`, {
        method: 'DELETE'
      });
    },

    async readProjectFile(id, filePath) {
      try {
        return await request(`/api/projects/${encodeURIComponent(id)}/files?path=${encodeURIComponent(filePath)}`);
      } catch {
        const local = getLocalFallback();
        const vFiles = (local.projectFiles && local.projectFiles[id]) || {};
        return { path: filePath, content: vFiles[filePath] || '' };
      }
    },

    async saveProjectFile(id, filePath, content) {
      try {
        return await request(`/api/projects/${encodeURIComponent(id)}/files`, {
          method: 'PUT',
          body: JSON.stringify({ path: filePath, content })
        });
      } catch {
        const local = getLocalFallback();
        local.projectFiles = local.projectFiles || {};
        local.projectFiles[id] = local.projectFiles[id] || {};
        local.projectFiles[id][filePath] = content;
        saveLocalFallback(local);
        const files = Object.entries(local.projectFiles[id]).map(([p, c]) => ({ path: p, size: c.length, updatedAt: new Date().toISOString() }));
        return { saved: { path: filePath, size: content.length }, files };
      }
    },

    async deleteProjectFile(id, filePath) {
      try {
        return await request(`/api/projects/${encodeURIComponent(id)}/files?path=${encodeURIComponent(filePath)}`, {
          method: 'DELETE'
        });
      } catch {
        const local = getLocalFallback();
        if (local.projectFiles && local.projectFiles[id]) {
          delete local.projectFiles[id][filePath];
          saveLocalFallback(local);
        }
        const files = Object.entries((local.projectFiles && local.projectFiles[id]) || {}).map(([p, c]) => ({ path: p, size: c.length, updatedAt: new Date().toISOString() }));
        return { deleted: filePath, files };
      }
    },

    async getSharedWorkspace() {
      return request('/api/workspace/shared');
    },

    async getLayoutTemplates() {
      try {
        return await request('/api/templates');
      } catch {
        const catalog = global.DS_LAYOUT_TEMPLATES || { headers: [], footers: [], sidebars: [] };
        return { headers: catalog.headers || [], footers: catalog.footers || [], sidebars: catalog.sidebars || [] };
      }
    },

    async randomizeProjectLayout(id, mode = 'pick') {
      try {
        return await request(`/api/projects/${encodeURIComponent(id)}/randomize-layout`, {
          method: 'POST',
          body: JSON.stringify({ mode })
        });
      } catch (err) {
        if (backendOnline) throw err;
        const catalog = global.DS_LAYOUT_TEMPLATES;
        const headerTemplate = mode === 'auto' ? 'random' : (catalog ? catalog.pickRandomId('header') : 'frosted-enterprise');
        const footerTemplate = mode === 'auto' ? 'random' : (catalog ? catalog.pickRandomId('footer') : 'enterprise-columns');
        const sidebarTemplate = mode === 'auto' ? 'random' : (catalog ? catalog.pickRandomId('sidebar') : 'classic-card');
        return this.updateProject(id, { headerTemplate, footerTemplate, sidebarTemplate });
      }
    },

    async readSharedFile(filePath) {
      return request(`/api/workspace/shared?path=${encodeURIComponent(filePath)}`);
    },

    async saveSharedFile(filePath, content) {
      return request('/api/workspace/shared', {
        method: 'PUT',
        body: JSON.stringify({ path: filePath, content })
      });
    },

    async rawProbe(endpoint) {
      return request(endpoint);
    }
  };

  global.DesignSystemAPI = api;
})(window);
