# Enterprise Design System — React + Next.js Project Manager

A complete, modular **Design System & React + Next.js Lifecycle Platform** built with **HTML5, CSS Custom Properties, Tailwind CSS, and JavaScript** on the frontend, backed by a zero-dependency **Node.js (JavaScript) REST API** and filesystem scaffolder.

---

## Quick Start

1. Open a terminal in `d:\xampp\htdocs\Design-System`
2. Start the Node.js server:
   ```bash
   node server.js
   ```
3. Open `http://127.0.0.1:3456` in your browser (or open via XAMPP/Apache while `node server.js` runs in the background).

---

## Multi-Tenant Workspace Structure

- **Common Shared Layer (`/projects/`)**:
  - `projects/package.json` — Workspace root (`workspaces: ["shared/*", "tenants/*"]`) for a single shared `projects/node_modules`.
  - `projects/shared/tsconfig.base.json` & `tailwind.preset.ts` — Shared TypeScript & Tailwind token presets.
  - `projects/shared/ds-ui/` (`@enterprise/ds-ui`) — Single shared React + TSX Design System component library, hooks, and utilities.
  - `projects/shared/runtime/` — Shared Multi-Tenant Next.js Runtime Shell serving tenant configurations by slug.
- **Project-Specific Tenant Layer (`/projects/tenants/<slug>/`)**:
  - Contains strictly tenant-specific `tenant.config.json`, `src/app/globals.css` theme overrides, routes/pages, and domain feature modules.

## Multi-Page Platform

- `index.html` — Overview dashboard (Hero, KPI sparklines, 7-Phase Blueprint)
- `projects.html` — **Multi-Tenant React + Next.js Project Registry** & Shared Core Explorer
- `project-editor.html` — **End-to-End Tenant Project Studio** (Edit config & DS tokens, generate Next.js routes, edit/create/delete tenant files, and safely delete the tenant)
- `components.html` — Interactive Component Explorer with HTML+Tailwind, **React/Next.js TSX**, and CSS Token tabs
- `tokens.html` — Live Theme & Design Token Studio (`PUT /api/tokens`)
- `adoption.html` — 3-Tier Enterprise Data Grid with Master-Detail drawer & 1:1 modal
- `governance.html` — 28-Point Quality Gate Checklist, REST API Explorer & Audit Logs
- `resources.html` — Starter integration docs, stylesheets, and bundle export

---

## End-to-End Project REST APIs

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` / `POST` | `/api/projects` | List projects or create & scaffold a new React + Next.js project under `/projects/<slug>` |
| `GET` / `PUT` / `DELETE` | `/api/projects/:id` | Inspect, update/sync config & tokens, or delete project from DB + disk |
| `POST` | `/api/projects/:id/scaffold` | Sync `package.json`, `tsconfig.json`, Tailwind config, tokens & DS components |
| `POST` | `/api/projects/:id/routes` | Generate a new Next.js route `page.tsx` |
| `GET` / `PUT` / `DELETE` | `/api/projects/:id/files` | Read, create/save, or delete source files inside `/projects/<slug>` |
