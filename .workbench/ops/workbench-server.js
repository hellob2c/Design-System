/**
 * Private Workbench Local Control Server (127.0.0.1:3777)
 * Dynamically discovers current & future Ops, Pure HTML, and React tools inside .workbench,
 * merges them with tools.registry.json & billing/plans.config.json, and executes tool actions.
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const { URL } = require('url');
const { spawn } = require('child_process');

const HOST = '127.0.0.1';
const PORT = Number(process.env.WORKBENCH_PORT) || 3777;
const WORKBENCH_DIR = path.resolve(__dirname, '..');
const ROOT_DIR = path.resolve(WORKBENCH_DIR, '..');
const DB_PATH = path.join(ROOT_DIR, 'data', 'db.json');
const REGISTRY_PATH = path.join(WORKBENCH_DIR, 'tools.registry.json');
const PLANS_PATH = path.join(WORKBENCH_DIR, 'billing', 'plans.config.json');
const LOGS_DIR = path.join(__dirname, 'logs');
const RUN_JOBS = new Map();

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.tsx': 'text/plain; charset=utf-8',
  '.ts': 'text/plain; charset=utf-8',
  '.jsx': 'text/plain; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.log': 'text/plain; charset=utf-8'
};

function readJsonSafe(filePath, fallback) {
  try {
    if (!fs.existsSync(filePath)) return fallback;
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch {
    return fallback;
  }
}

function writeJson(filePath, data) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
}

function sendJson(res, statusCode, payload, reqOrigin = '') {
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  };
  if (/^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/i.test(reqOrigin)) {
    headers['Access-Control-Allow-Origin'] = reqOrigin;
    headers['Access-Control-Allow-Methods'] = 'GET, POST, OPTIONS';
    headers['Access-Control-Allow-Headers'] = 'Content-Type';
  }
  res.writeHead(statusCode, headers);
  res.end(JSON.stringify(payload, null, 2));
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 1024 * 1024) reject(new Error('Payload too large'));
    });
    req.on('end', () => {
      if (!raw.trim()) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

function toSlug(input) {
  return String(input || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || `tool-${Date.now().toString().slice(-4)}`;
}

function toTitle(slug) {
  return String(slug || '')
    .replace(/\.[^.]+$/, '')
    .split(/[-_]+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

function scanCategoryTools(categoryDirName, categoryKey) {
  const results = [];
  const baseDir = path.join(WORKBENCH_DIR, categoryDirName);
  if (!fs.existsSync(baseDir)) return results;

  for (const size of ['mini', 'standard', 'suite']) {
    const sizeDir = path.join(baseDir, size);
    if (!fs.existsSync(sizeDir)) continue;
    const entries = fs.readdirSync(sizeDir, { withFileTypes: true });

    for (const entry of entries) {
      if (entry.name.startsWith('.')) continue;
      const full = path.join(sizeDir, entry.name);
      let entryRel = null;
      let slug = toSlug(entry.name);

      if (entry.isDirectory()) {
        const candidates = categoryKey === 'html'
          ? ['index.html']
          : ['index.tsx', 'App.tsx', 'index.jsx', 'App.jsx', 'index.html', 'package.json'];
        const found = candidates.find((c) => fs.existsSync(path.join(full, c)));
        if (found) {
          entryRel = `.workbench/${categoryDirName}/${size}/${entry.name}/${found}`;
        }
      } else {
        const ext = path.extname(entry.name).toLowerCase();
        const validExt = categoryKey === 'html' ? ['.html', '.htm'] : ['.tsx', '.jsx', '.ts', '.js'];
        if (validExt.includes(ext)) {
          entryRel = `.workbench/${categoryDirName}/${size}/${entry.name}`;
          slug = toSlug(path.basename(entry.name, ext));
        }
      }

      if (!entryRel) continue;
      const metaPath = entry.isDirectory() ? path.join(full, 'tool.meta.json') : null;
      const localMeta = metaPath ? readJsonSafe(metaPath, {}) : {};
      results.push({
        id: localMeta.id || `${categoryKey}-${size}-${slug}`,
        name: localMeta.name || toTitle(entry.name),
        category: categoryKey,
        size,
        subscriptionTier: localMeta.subscriptionTier || (size === 'mini' ? 'free' : size === 'standard' ? 'pro' : 'enterprise'),
        entryPath: entryRel,
        status: localMeta.status || 'active',
        description: localMeta.description || `Auto-discovered ${categoryKey.toUpperCase()} (${size}) tool at ${entryRel}`,
        discovered: true
      });
    }
  }
  return results;
}

function scanOpsTools() {
  const opsDir = path.join(WORKBENCH_DIR, 'ops');
  if (!fs.existsSync(opsDir)) return [];
  const entries = fs.readdirSync(opsDir, { withFileTypes: true });
  return entries
    .filter((e) => e.isFile() && ['.bat', '.ps1'].includes(path.extname(e.name).toLowerCase()) && e.name !== 'manage-servers.ps1' && e.name !== 'workbench-server.js')
    .map((e) => ({
      id: `ops-${toSlug(path.basename(e.name, path.extname(e.name)))}`,
      name: toTitle(e.name),
      category: 'ops',
      size: 'mini',
      subscriptionTier: 'internal',
      entryPath: `.workbench/ops/${e.name}`,
      status: 'active',
      description: `Local ops automation script (${e.name})`,
      discovered: true
    }));
}

function getMergedTools() {
  const registry = readJsonSafe(REGISTRY_PATH, { tools: [] });
  const registered = Array.isArray(registry.tools) ? registry.tools : [];

  const discovered = [
    ...scanOpsTools(),
    ...scanCategoryTools('html-tools', 'html'),
    ...scanCategoryTools('react-tools', 'react')
  ];

  const byEntry = new Map();
  for (const item of discovered) {
    byEntry.set(item.entryPath.replace(/\\/g, '/'), item);
  }

  const merged = registered.map((reg) => {
    const normEntry = String(reg.entryPath || '').replace(/\\/g, '/');
    const diskMatch = byEntry.get(normEntry);
    if (diskMatch) byEntry.delete(normEntry);
    const fullDiskPath = path.resolve(WORKBENCH_DIR, '..', normEntry);
    return {
      ...reg,
      entryPath: normEntry,
      registered: true,
      existsOnDisk: normEntry ? fs.existsSync(fullDiskPath) : false
    };
  });

  for (const remaining of byEntry.values()) {
    merged.push({
      ...remaining,
      registered: false,
      existsOnDisk: true
    });
  }

  return merged;
}

function probeHttp(port, reqPath) {
  return new Promise((resolve) => {
    const req = http.get({ hostname: '127.0.0.1', port, path: reqPath, timeout: 1200 }, (res) => {
      res.resume();
      resolve({ online: res.statusCode >= 200 && res.statusCode < 500, statusCode: res.statusCode });
    });
    req.on('error', () => resolve({ online: false, statusCode: 0 }));
    req.on('timeout', () => {
      req.destroy();
      resolve({ online: false, statusCode: 0 });
    });
  });
}

function runOpsManage(action) {
  return new Promise((resolve) => {
    const ps1 = path.join(__dirname, 'manage-servers.ps1');
    const child = spawn(
      'powershell',
      ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', ps1, '-Action', action],
      { cwd: path.resolve(WORKBENCH_DIR, '..'), windowsHide: true }
    );
    let output = '';
    child.stdout.on('data', (d) => (output += d.toString()));
    child.stderr.on('data', (d) => (output += d.toString()));
    child.on('close', (code) => {
      resolve({ ok: code === 0, exitCode: code, output: output.trim() });
    });
  });
}

function runGenericScript(relEntryPath) {
  return new Promise((resolve) => {
    const fullPath = path.resolve(WORKBENCH_DIR, '..', relEntryPath);
    if (!fullPath.startsWith(WORKBENCH_DIR + path.sep) || !fs.existsSync(fullPath)) {
      return resolve({ ok: false, error: 'Tool script not found inside .workbench.' });
    }
    const ext = path.extname(fullPath).toLowerCase();
    const cmd = ext === '.ps1' ? 'powershell' : 'cmd.exe';
    const args = ext === '.ps1'
      ? ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', fullPath]
      : ['/c', fullPath];
    const child = spawn(cmd, args, { cwd: path.dirname(fullPath), windowsHide: true });
    let output = '';
    child.stdout.on('data', (d) => (output += d.toString()));
    child.stderr.on('data', (d) => (output += d.toString()));
    child.on('close', (code) => resolve({ ok: code === 0, exitCode: code, output: output.trim() }));
  });
}

function buildHtmlStarterTemplate(name, size, description) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${name} — Pure HTML Tool</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-slate-50 text-slate-900 min-h-screen p-6 sm:p-10">
  <main class="max-w-4xl mx-auto bg-white border border-slate-200 rounded-2xl shadow-sm p-6 space-y-4">
    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
      <div>
        <span class="text-xs font-bold uppercase tracking-wider text-emerald-600">Pure HTML • ${size.toUpperCase()}</span>
        <h1 class="text-2xl font-extrabold text-slate-900">${name}</h1>
        <p class="text-sm text-slate-500 mt-1">${description || 'Standalone zero-build HTML productivity utility.'}</p>
      </div>
      <span class="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">Ready</span>
    </div>
    <div class="p-6 rounded-xl bg-slate-50 border border-dashed border-slate-300 text-sm text-slate-600">
      Start building <strong>${name}</strong> right inside this standalone HTML file. Zero build step required.
    </div>
  </main>
</body>
</html>
`;
}

function buildReactStarterTemplate(name, size, description) {
  const compName = name.replace(/[^a-zA-Z0-9]+/g, ' ').trim().split(/\s+/).map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join('') || 'CustomTool';
  return `'use client';

import React, { useState } from 'react';

export default function ${compName}Tool() {
  const [count, setCount] = useState(0);

  return (
    <section className="max-w-4xl mx-auto p-6 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-4">
      <header className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-sky-600">React Tool • ${size.toUpperCase()}</span>
          <h1 className="text-xl font-extrabold text-slate-900">${name}</h1>
          <p className="text-xs text-slate-500 mt-0.5">${description || 'Modular React productivity tool.'}</p>
        </div>
        <button
          type="button"
          onClick={() => setCount((c) => c + 1)}
          className="px-4 py-2 rounded-lg bg-emerald-600 text-white text-xs font-bold cursor-pointer"
        >
          Runs: {count}
        </button>
      </header>
      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600">
        Edit this React TSX component inside <code>.workbench/react-tools/${size}/</code>.
      </div>
    </section>
  );
}
`;
}

function getRelatedPages() {
  const db = readJsonSafe(DB_PATH, { projects: [] });
  const projects = Array.isArray(db.projects) ? db.projects : [];
  const pages = [
    {
      id: 'studio-projects',
      label: 'Studio: All Projects',
      url: 'http://127.0.0.1:3456/projects.html',
      target: 'wb_studio_projects',
      group: 'Studio (:3456)',
      defaultChecked: true
    },
    {
      id: 'runtime-directory',
      label: 'Runtime: Tenant Directory',
      url: 'http://127.0.0.1:3100/',
      target: 'wb_runtime_root',
      group: 'Runtime (:3100)',
      defaultChecked: true
    }
  ];

  for (const p of projects.slice(0, 4)) {
    pages.push({
      id: `editor-${p.id}`,
      label: `Editor: ${p.name}`,
      url: `http://127.0.0.1:3456/project-editor.html?id=${encodeURIComponent(p.id)}`,
      target: `wb_editor_${p.slug}`,
      group: 'Project Studios',
      defaultChecked: p.id === projects[0]?.id || p.slug === 'react-1-orange'
    });
    pages.push({
      id: `site-${p.slug}`,
      label: `Live Site: ${p.name}`,
      url: `http://127.0.0.1:3100/${encodeURIComponent(p.slug)}`,
      target: `wb_site_${p.slug}`,
      group: 'Live Tenant Sites',
      defaultChecked: p.id === projects[0]?.id || p.slug === 'react-1-orange'
    });
  }
  return pages;
}

function updateJobProgressFromOutput(job, chunkText) {
  job.output += chunkText;
  const text = job.output;

  if (job.actionType === 'stop') {
    if (text.includes('Stopped PID') || text.includes('Stopping any running')) {
      job.progress = Math.max(job.progress, 55);
      job.step = 'Stopping active listeners on :3456 and :3100...';
    }
    if (text.includes('OFFLINE')) {
      job.progress = Math.max(job.progress, 90);
      job.step = 'Confirming ports released...';
    }
    return;
  }

  if (text.includes('Stopping any running')) {
    job.progress = Math.max(job.progress, 14);
    job.step = 'Stopping stale server processes...';
  }
  if (text.includes('Building Multi-Tenant Next.js Runtime')) {
    job.progress = Math.max(job.progress, 24);
    job.step = 'Building Next.js runtime (@enterprise/runtime)...';
  }
  if (text.includes('Creating an optimized production build')) {
    job.progress = Math.max(job.progress, 34);
    job.step = 'Next.js: Creating production build...';
  }
  if (text.includes('Compiled successfully')) {
    job.progress = Math.max(job.progress, 50);
    job.step = 'Next.js: Compiled TypeScript & TSX bundles...';
  }
  if (text.includes('Linting and checking validity')) {
    job.progress = Math.max(job.progress, 58);
    job.step = 'Next.js: Typechecking & linting...';
  }
  if (text.includes('Generating static pages')) {
    job.progress = Math.max(job.progress, 66);
    job.step = 'Next.js: Generating app routes...';
  }
  if (text.includes('Starting Design System Studio')) {
    job.progress = Math.max(job.progress, 72);
    job.step = 'Starting Design System Studio (:3456)...';
  }
  if (text.includes('Starting Multi-Tenant Next.js Runtime')) {
    job.progress = Math.max(job.progress, 82);
    job.step = 'Starting Multi-Tenant Next.js Runtime (:3100)...';
  }
  if (text.includes('[ONLINE]') || text.includes('Both servers are online')) {
    job.progress = Math.max(job.progress, 95);
    job.step = 'Verifying live HTTP health checks...';
  }
}

function startAsyncRunJob({ toolId, entryPath }) {
  const entry = String(entryPath || '');
  const jobId = `JOB-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`;
  let actionType = 'generic';
  let cmd = '';
  let args = [];
  let cwd = ROOT_DIR;

  if (entry.endsWith('start-servers.bat')) {
    actionType = 'start';
    cmd = 'powershell';
    args = ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', path.join(__dirname, 'manage-servers.ps1'), '-Action', 'start'];
  } else if (entry.endsWith('rebuild-and-start.bat')) {
    actionType = 'rebuild';
    cmd = 'powershell';
    args = ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', path.join(__dirname, 'manage-servers.ps1'), '-Action', 'rebuild'];
  } else if (entry.endsWith('stop-servers.bat')) {
    actionType = 'stop';
    cmd = 'powershell';
    args = ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', path.join(__dirname, 'manage-servers.ps1'), '-Action', 'stop'];
  } else {
    const fullPath = path.resolve(ROOT_DIR, entry);
    if (!fullPath.startsWith(WORKBENCH_DIR + path.sep) || !fs.existsSync(fullPath)) {
      throw new Error('Tool script not found inside .workbench.');
    }
    const ext = path.extname(fullPath).toLowerCase();
    cmd = ext === '.ps1' ? 'powershell' : 'cmd.exe';
    args = ext === '.ps1' ? ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', fullPath] : ['/c', fullPath];
    cwd = path.dirname(fullPath);
  }

  const job = {
    id: jobId,
    toolId,
    entryPath: entry,
    actionType,
    status: 'running',
    progress: 8,
    step: 'Launching runner...',
    output: '',
    exitCode: null,
    startedAt: new Date().toISOString(),
    finishedAt: null
  };
  RUN_JOBS.set(jobId, job);

  const child = spawn(cmd, args, { cwd, windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'] });
  const pulseTimer = setInterval(() => {
    if (job.status !== 'running') {
      clearInterval(pulseTimer);
      return;
    }
    const maxCap = actionType === 'stop' ? 85 : actionType === 'rebuild' ? 88 : 88;
    if (job.progress < maxCap) {
      job.progress = Math.min(maxCap, job.progress + 5);
    }
  }, 550);

  const finishJob = (code) => {
    if (job.finishedAt) return;
    clearInterval(pulseTimer);
    job.exitCode = code;
    job.status = code === 0 ? 'completed' : 'failed';
    job.progress = 100;
    job.step = code === 0
      ? (actionType === 'stop' ? 'Servers stopped cleanly' : 'Completed & verified online!')
      : `Exited with code ${code}`;
    job.finishedAt = new Date().toISOString();
  };

  child.stdout.on('data', (d) => updateJobProgressFromOutput(job, d.toString()));
  child.stderr.on('data', (d) => updateJobProgressFromOutput(job, d.toString()));
  child.on('error', (err) => {
    job.output += `\n${err.message}`;
    finishJob(1);
    job.step = err.message || 'Process error';
  });
  child.on('exit', (code) => finishJob(code));
  child.on('close', (code) => finishJob(code));

  // Trim old completed jobs beyond 30
  if (RUN_JOBS.size > 30) {
    const firstKey = RUN_JOBS.keys().next().value;
    RUN_JOBS.delete(firstKey);
  }

  return job;
}

async function handleApi(req, res, urlObj) {
  const pathname = urlObj.pathname;
  const method = req.method;

  if (pathname === '/api/workbench/state' && method === 'GET') {
    const [studioStatus, runtimeStatus] = await Promise.all([
      probeHttp(3456, '/api/health'),
      probeHttp(3100, '/')
    ]);
    const plans = readJsonSafe(PLANS_PATH, { plans: [] });
    const tools = getMergedTools();
    const relatedPages = getRelatedPages();
    sendJson(res, 200, {
      workbenchRoot: WORKBENCH_DIR,
      servers: { studio: studioStatus, runtime: runtimeStatus },
      plans: plans.plans || [],
      tools,
      relatedPages
    });
    return;
  }

  if (pathname === '/api/workbench/runs' && method === 'POST') {
    const body = await parseBody(req);
    const job = startAsyncRunJob({ toolId: body.id, entryPath: body.entryPath });
    sendJson(res, 202, { job });
    return;
  }

  const runMatch = pathname.match(/^\/api\/workbench\/runs\/([^/]+)$/);
  if (runMatch && method === 'GET') {
    const jobId = decodeURIComponent(runMatch[1]);
    const job = RUN_JOBS.get(jobId);
    if (!job) {
      sendJson(res, 404, { error: `Run job ${jobId} not found.` });
      return;
    }
    const [studioStatus, runtimeStatus] = job.status === 'completed'
      ? await Promise.all([probeHttp(3456, '/api/health'), probeHttp(3100, '/')])
      : [null, null];
    sendJson(res, 200, {
      job,
      servers: studioStatus ? { studio: studioStatus, runtime: runtimeStatus } : undefined
    });
    return;
  }

  if (pathname === '/api/workbench/logs' && method === 'GET') {
    const logs = {};
    if (fs.existsSync(LOGS_DIR)) {
      for (const file of fs.readdirSync(LOGS_DIR)) {
        if (!file.endsWith('.log')) continue;
        const content = fs.readFileSync(path.join(LOGS_DIR, file), 'utf8');
        const lines = content.split(/\r?\n/);
        logs[file] = lines.slice(-60).join('\n');
      }
    }
    sendJson(res, 200, { logs });
    return;
  }

  if (pathname === '/api/workbench/tools/create' && method === 'POST') {
    const body = await parseBody(req);
    const name = String(body.name || '').trim();
    if (!name) {
      sendJson(res, 400, { error: 'Tool name is required.' });
      return;
    }
    const category = body.category === 'react' ? 'react' : 'html';
    const size = ['mini', 'standard', 'suite'].includes(body.size) ? body.size : 'mini';
    const tier = ['internal', 'free', 'pro', 'enterprise'].includes(body.subscriptionTier) ? body.subscriptionTier : 'pro';
    const description = String(body.description || '').trim();
    const slug = toSlug(body.slug || name);
    const folderName = category === 'react' ? 'react-tools' : 'html-tools';
    const toolDir = path.join(WORKBENCH_DIR, folderName, size, slug);
    fs.mkdirSync(toolDir, { recursive: true });

    const entryFile = category === 'react' ? 'index.tsx' : 'index.html';
    const entryFull = path.join(toolDir, entryFile);
    const entryRel = `.workbench/${folderName}/${size}/${slug}/${entryFile}`;

    if (!fs.existsSync(entryFull)) {
      const code = category === 'react'
        ? buildReactStarterTemplate(name, size, description)
        : buildHtmlStarterTemplate(name, size, description);
      fs.writeFileSync(entryFull, code, 'utf8');
    }

    const toolObj = {
      id: `${category}-${size}-${slug}`,
      name,
      category,
      size,
      subscriptionTier: tier,
      entryPath: entryRel,
      status: 'active',
      description: description || `${category.toUpperCase()} (${size}) tool`
    };

    writeJson(path.join(toolDir, 'tool.meta.json'), toolObj);

    const registry = readJsonSafe(REGISTRY_PATH, { version: '1.0.0', tools: [] });
    registry.tools = Array.isArray(registry.tools) ? registry.tools : [];
    registry.tools = registry.tools.filter((t) => t.id !== toolObj.id && t.entryPath !== entryRel);
    registry.tools.push(toolObj);
    writeJson(REGISTRY_PATH, registry);

    sendJson(res, 201, { tool: toolObj, message: `Created ${name} in ${entryRel}` });
    return;
  }

  if (pathname === '/api/workbench/tools/action' && method === 'POST') {
    const body = await parseBody(req);
    const { action, id, entryPath, value } = body;
    const registry = readJsonSafe(REGISTRY_PATH, { version: '1.0.0', tools: [] });
    registry.tools = Array.isArray(registry.tools) ? registry.tools : [];

    if (action === 'run-ops') {
      const entry = String(entryPath || '');
      if (entry.endsWith('start-servers.bat')) {
        const result = await runOpsManage('start');
        return sendJson(res, 200, { ...result, message: result.ok ? 'Servers started on :3456 & :3100.' : 'Start failed.' });
      }
      if (entry.endsWith('start-dev-mode.bat')) {
        const result = await runOpsManage('dev');
        return sendJson(res, 200, { ...result, message: result.ok ? 'Dev Mode (HMR) started on :3456 & :3100.' : 'Dev Mode start failed.' });
      }
      if (entry.endsWith('rebuild-and-start.bat')) {
        const result = await runOpsManage('rebuild');
        return sendJson(res, 200, { ...result, message: result.ok ? 'Rebuilt & restarted servers.' : 'Rebuild failed.' });
      }
      if (entry.endsWith('stop-servers.bat')) {
        const result = await runOpsManage('stop');
        return sendJson(res, 200, { ...result, message: 'Stopped servers on :3456 & :3100.' });
      }
      const result = await runGenericScript(entry);
      return sendJson(res, 200, { ...result, message: result.ok ? 'Script completed.' : 'Script exited with error.' });
    }

    if (action === 'read-code') {
      const full = path.resolve(WORKBENCH_DIR, '..', String(entryPath || ''));
      if (!full.startsWith(WORKBENCH_DIR + path.sep) || !fs.existsSync(full)) {
        return sendJson(res, 404, { error: 'Tool source file not found.' });
      }
      return sendJson(res, 200, { path: entryPath, content: fs.readFileSync(full, 'utf8') });
    }

    if (action === 'register' || action === 'toggle-status' || action === 'set-tier') {
      const all = getMergedTools();
      const target = all.find((t) => t.id === id || t.entryPath === entryPath);
      if (!target) return sendJson(res, 404, { error: 'Tool not found.' });

      let regIdx = registry.tools.findIndex((t) => t.id === target.id || t.entryPath === target.entryPath);
      const nextTool = {
        id: target.id,
        name: target.name,
        category: target.category,
        size: target.size,
        subscriptionTier: target.subscriptionTier || 'free',
        entryPath: target.entryPath,
        status: target.status || 'active',
        description: target.description || ''
      };

      if (action === 'toggle-status') {
        nextTool.status = nextTool.status === 'active' ? 'disabled' : 'active';
      } else if (action === 'set-tier' && ['internal', 'free', 'pro', 'enterprise'].includes(value)) {
        nextTool.subscriptionTier = value;
      }

      if (regIdx >= 0) registry.tools[regIdx] = nextTool;
      else registry.tools.push(nextTool);
      writeJson(REGISTRY_PATH, registry);
      return sendJson(res, 200, { tool: nextTool, message: `Updated ${nextTool.name}.` });
    }

    if (action === 'delete') {
      registry.tools = registry.tools.filter((t) => t.id !== id && t.entryPath !== entryPath);
      writeJson(REGISTRY_PATH, registry);
      const norm = String(entryPath || '').replace(/\\/g, '/');
      if (norm.startsWith('.workbench/html-tools/') || norm.startsWith('.workbench/react-tools/')) {
        const full = path.resolve(WORKBENCH_DIR, '..', norm);
        const parent = path.dirname(full);
        const relParent = path.relative(WORKBENCH_DIR, parent).replace(/\\/g, '/');
        if (relParent.split('/').length >= 3 && fs.existsSync(parent)) {
          fs.rmSync(parent, { recursive: true, force: true });
        } else if (fs.existsSync(full)) {
          fs.unlinkSync(full);
        }
      }
      return sendJson(res, 200, { message: 'Tool removed.' });
    }

    return sendJson(res, 400, { error: `Unknown action: ${action}` });
  }

  sendJson(res, 404, { error: `Unknown API endpoint: ${method} ${pathname}` });
}

function serveStatic(req, res, urlObj) {
  let reqPath = decodeURIComponent(urlObj.pathname);
  if (reqPath === '/') reqPath = '/index.html';

  if (reqPath.startsWith('/tools/')) {
    reqPath = reqPath.replace(/^\/tools\//, '/');
  }

  const safePath = path.normalize(reqPath).replace(/^(\.\.[/\\])+/, '');
  const fullPath = path.join(WORKBENCH_DIR, safePath);
  if (!fullPath.startsWith(WORKBENCH_DIR)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  let target = fullPath;
  if (fs.existsSync(target) && fs.statSync(target).isDirectory()) {
    target = path.join(target, 'index.html');
  }
  if (!fs.existsSync(target)) {
    res.writeHead(404);
    res.end('Not Found');
    return;
  }
  const ext = path.extname(target).toLowerCase();
  res.writeHead(200, {
    'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
    'Cache-Control': 'no-store'
  });
  fs.createReadStream(target).pipe(res);
}

const server = http.createServer(async (req, res) => {
  const origin = String(req.headers.origin || '');
  if (req.method === 'OPTIONS' && /^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/i.test(origin)) {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    });
    res.end();
    return;
  }
  const origWriteHead = res.writeHead.bind(res);
  res.writeHead = (statusCode, headers = {}) => {
    if (origin && /^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/i.test(origin) && !headers['Access-Control-Allow-Origin']) {
      headers['Access-Control-Allow-Origin'] = origin;
    }
    return origWriteHead(statusCode, headers);
  };
  try {
    const urlObj = new URL(req.url, `http://${HOST}:${PORT}`);
    if (urlObj.pathname.startsWith('/api/')) {
      await handleApi(req, res, urlObj);
    } else {
      serveStatic(req, res, urlObj);
    }
  } catch (err) {
    sendJson(res, 500, { error: err.message || 'Workbench error' }, origin);
  }
});

server.listen(PORT, HOST, () => {
  console.log(`Private Workbench Console running at http://${HOST}:${PORT}`);
});
