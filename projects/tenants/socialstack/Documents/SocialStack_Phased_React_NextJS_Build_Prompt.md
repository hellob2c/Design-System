# SocialStack: Phased React + Next.js Build Prompt

## Your role

You are a senior full-stack product engineer and UX-focused SaaS architect. Build **SocialStack**, a production-ready, multi-tenant social-media operations platform for agencies, freelancers, and internal marketing teams.

SocialStack helps an agency manage many clients, their brand rules, creatives, approvals, publishing schedules, team tasks, and post performance in one workspace.

**Product tagline:** Create. Schedule. Publish. Grow.

---

## Project configuration

Use the following project settings exactly.

| Setting | Value |
|---|---|
| Project name | SocialStack |
| Workspace slug | `socialstack` |
| Architecture | Hybrid Architecture |
| Router | Next.js App Router under `src/app` |
| Language | TypeScript with strict mode enabled |
| Runtime status | Active (Production) |
| Version | 0.1.0 |
| Tenant theme | Midnight Navy |
| Primary brand color | `#233B50` |
| Secondary color | `#336B87` |
| Owner | SocialStack Team |
| Business type | SaaS / Software |
| Proposed domain | `app.socialstack.in` |
| Contact email | `hello@socialstack.in` |
| Location | Noida, Uttar Pradesh, India |

Use the shared design-system components directly from `@enterprise/ds-ui`. Do not duplicate shared components, hooks, design tokens, icons, or utility functions.

Use this hybrid structure:

```text
projects/
├── node_modules/
├── shared/
│   ├── ds-ui/
│   ├── runtime/
│   └── tsconfig.base.json
└── tenants/socialstack/
    ├── tenant.config.json
    └── src/
        ├── app/
        ├── features/
        │   ├── auth/
        │   ├── dashboard/
        │   ├── clients/
        │   ├── brand-kits/
        │   ├── content/
        │   ├── approvals/
        │   ├── publishing/
        │   ├── analytics/
        │   ├── team/
        │   ├── billing/
        │   └── settings/
        ├── components/
        ├── lib/
        └── app/globals.css
```

## Product objective

Build a role-based web application where an agency can:

1. Onboard and manage many client brands.
2. Store a separate brand kit for each client.
3. Create and reuse content ideas, captions, assets, and creative briefs.
4. Assign content work to writers, designers, editors, and account managers.
5. Send client-facing approval links or portal access.
6. Track every post through Idea, Writing, Design, Review, Approval, Scheduling, Published, and Reporting stages.
7. Prepare posts for publication to Instagram, Facebook, LinkedIn, YouTube, WhatsApp, and Google Business Profile.
8. Track post performance and prepare client reports.

The first release should have real, polished internal workflows. Platform auto-publishing must be built only through official APIs, OAuth connections, and client-authorised accounts. Never store raw credentials or long-lived access tokens in the client browser.

---

## Design direction

- Use a clean B2B SaaS workspace aesthetic.
- Dark navy `#233B50` for main navigation, headers, and key actions.
- Use light slate-blue backgrounds, generous spacing, compact data tables, and strong information hierarchy.
- Use cards only for KPI summaries and key actions. Prefer data tables, filters, and side panels for operating workflows.
- Include responsive desktop-first layouts that remain usable on tablet and mobile.
- Header: Frosted Enterprise Bar, sticky, with global search, notifications, workspace switcher, and “Create post” quick action.
- Footer: comprehensive enterprise footer with SocialStack identity, version, legal links, support contact, and system status.
- Add empty states, loading states, permission-denied states, error states, and confirmation dialogs.

---

## Roles and permissions

Implement RBAC from the start.

| Role | Permissions |
|---|---|
| Platform admin | All tenant and platform settings, user management, billing, integrations, audit logs. |
| Agency owner | All client, team, content, reporting, and approval actions within the agency. |
| Account manager | Assigned clients, campaigns, content calendar, approvals, and reports. |
| Copywriter | Create and edit assigned captions, briefs, and scripts. |
| Designer / video editor | View assigned briefs, upload assets, update production status. |
| Client approver | View only their own brand’s content; approve, reject, or request revisions. |
| Client viewer | Read-only access to their own calendar, approved content, and reports. |

Enforce tenant and client boundaries in server-side authorization, not only in the UI.

---

## Core data model

Use MySQL with Prisma ORM. Add migrations, seed data, audit timestamps, soft-delete support where appropriate, and indexes for common filters.

Create these main models:

- User, Role, Workspace, Membership
- Client, ClientContact, ClientPlan, ClientStatus
- BrandKit, BrandAsset, BrandHashtag, BrandGuideline
- SocialConnection, SocialAccount, ConnectionStatus
- Campaign, ContentPillar, ContentTemplate
- Post, PostVariant, PostAsset, PostComment, PostRevision
- ApprovalRequest, ApprovalDecision, ApprovalComment
- PublishingJob, PublishingDestination, PublishingAttempt
- Task, TaskAssignment, TaskActivity
- PerformanceMetric, Report, ReportExport
- Notification, AuditLog
- Subscription, Invoice, UsageCounter

All client-owned records must include `workspaceId` and `clientId` where applicable.

---

# Build phases

Do not jump ahead. Finish each phase, run tests, seed realistic demo data, and ensure the requested routes work before beginning the next phase.

## Phase 0: Foundation and application shell

Build the foundational app shell.

### Deliverables

- Next.js App Router project using the hybrid folder structure.
- TypeScript strict mode, ESLint, Prettier, environment-variable validation, and a clean README.
- MySQL + Prisma connection, initial schema, migrations, seed command, and local setup instructions.
- Authentication with secure sessions and role-ready user records.
- Shared app shell: sticky header, responsive sidebar, breadcrumb, global command/search placeholder, notifications placeholder, user menu, and footer.
- Tenant configuration file with SocialStack metadata, colours, owner, contact details, logo and favicon paths.
- Initial routes:

```text
/
/login
/dashboard
/clients
/content-library
/content-calendar
/approvals
/publishing-queue
/analytics
/team
/settings
/pricing
/contact
```

### Acceptance criteria

- A user can sign in with seeded demo credentials.
- Protected routes redirect unauthenticated visitors to `/login`.
- The layout uses `@enterprise/ds-ui` components and SocialStack brand tokens.
- The dashboard, sidebar, header, footer, mobile navigation, 404, and error pages render correctly.

---

## Phase 1: Client workspace and brand-kit management

Build the agency’s multi-client foundation.

### Features

- Client directory with filters for status, industry, plan, account manager, and renewal month.
- Create, edit, archive, and restore client profiles.
- Client detail workspace with tabs: Overview, Brand Kit, Contacts, Campaigns, Content, Approvals, Publishing, Analytics, Files, and Activity.
- Brand kit with logo, primary/secondary colours, fonts, tone of voice, target audience, primary CTA, approved hashtags, restricted wording, website, asset folder links, and examples of approved content.
- Contacts with roles such as owner, marketing manager, reviewer, billing contact, and social-account admin.
- Renewal and package tracking: monthly post allowance, reels allowance, ad-management allowance, add-ons, renewal date, and account manager.
- Client onboarding checklist with progress state.

### Acceptance criteria

- Seed at least five realistic client brands from different industries.
- Users can create a client and its brand kit from the UI.
- Client-scoped pages never expose another client’s data.
- Account managers can view only their assigned clients when applicable.

---

## Phase 2: Content production, library, calendar, and team workflow

Build the main daily operating workflow.

### Features

- Content library with table, card, and calendar views.
- Content fields: client, campaign, platform, format, content pillar, target audience, objective, hook, caption, CTA, hashtags, visual brief, asset links, owner, due date, planned publish date, and status.
- Formats: static image, carousel, reel, story, testimonial, portfolio reveal, comparison, checklist, myth-versus-fact, offer, FAQ, case study, and founder story.
- Status flow: Idea, Writing, Design Brief, In Design, Review, Changes Requested, Approved, Scheduled, Published, Paused.
- Duplicate a post into a new variant. Allow one core idea to generate platform-specific variants.
- Campaign workspace with campaign objective, date range, audience, deliverables, budget note, associated posts, and performance summary.
- Drag-and-drop content calendar by client, platform, campaign, assignee, and status.
- Team task system: copywriting, graphic design, video editing, client follow-up, publishing, reporting, and custom tasks.
- Comments, mentions, file links, revision history, activity log, and due-date reminders.

### Acceptance criteria

- An agency user can create a post, attach it to a client and campaign, assign work, and move it through the workflow.
- Filtering works across client, platform, assignee, status, campaign, and date.
- The content calendar updates when a post’s planned date changes.
- A post has a visible activity timeline and version/revision history.

---

## Phase 3: Client approval portal and publishing operations

Build controlled approval and publication workflows.

### Features

- Client portal using restricted, client-scoped access.
- Secure approval links with expiration, access logging, and revoke capability.
- Approval actions: Approve, Request changes, Reject; require optional comments for changes/rejection.
- Side-by-side creative preview, caption preview, CTA, scheduled date, and platform variant preview.
- Approval inbox for agency users showing pending, overdue, approved, and revision-required items.
- Publishing Queue showing post, destination, date/time, social account, publish mode, connection status, result, post URL, and error details.
- Publishing modes: Manual publish, API schedule, Awaiting connection.
- Official OAuth-based integration abstraction for Instagram/Facebook, LinkedIn, YouTube, Google Business Profile, WhatsApp, and future channels. Implement mocked providers first where credentials are unavailable.
- Job queue and retry model for publication attempts. Never retry indefinitely; show failure reason and manual next action.
- Store tokens encrypted server-side only, rotate/refresh where providers support it, and never log secrets.

### Acceptance criteria

- A client approver can see only their assigned brand content.
- Approval actions update the agency content status and create an audit entry.
- A publishing job can be queued in mock mode and shows pending, success, or failure states.
- Publishing workflows clearly distinguish unsupported automation from manual publishing.

---

## Phase 4: Analytics, reporting, AI assistance, and commercial features

Build the intelligence and scale layer.

### Features

- Per-client analytics dashboard with posts published, reach, impressions, engagement rate, clicks, leads, ad spend, cost per lead, and top-performing platform/content format.
- Daily or periodic metrics ingestion architecture. Use manually entered metrics and mock provider data initially; keep the provider-sync interface ready for official APIs.
- Monthly client report builder with selected period, KPIs, best posts, campaign performance, recommendations, and branded PDF/export readiness.
- AI content assistant with client brand-kit context. It should generate content ideas, hooks, captions, carousel slide copy, reel scripts, CTA variations, hashtag suggestions, and platform-specific rewrites.
- Require human review before AI-generated content becomes approved or scheduled.
- Usage tracking: posts created, AI generations, connected accounts, team seats, package allowance, and add-ons.
- Subscription/billing-ready data model with plan limits, invoices, renewal reminders, and payment-status placeholders.
- White-label foundation: agency logo, colour theme, custom client portal domain, and client-facing branding controls.

### Acceptance criteria

- Analytics calculations use stored typed metrics and visibly define their denominators.
- Reports filter accurately by client and date range.
- AI suggestions visibly cite the selected brand-kit rules in the generation context panel, without exposing hidden prompts or secrets.
- All commercial usage is tenant-scoped and auditable.

---

## Phase 5: Quality, security, and production readiness

Complete this phase before calling the product production-ready.

### Requirements

- Server-side RBAC and client-scope checks for every data mutation and read.
- Form validation with clear inline errors and safe error boundaries.
- API rate limiting, pagination, query filtering, search, logging, audit history, and meaningful empty states.
- File-upload validation, file size limits, MIME checks, signed storage URLs, and access checks.
- Unit tests for core business rules, integration tests for permission boundaries, and end-to-end tests for login, client creation, post workflow, approval, and publish-queue flows.
- Database backup and migration documentation.
- Accessibility: keyboard navigation, focus states, semantic labels, colour contrast, and responsive behaviour.
- Observability hooks for errors, publish jobs, approval actions, and provider-sync failures.

### Final acceptance criteria

- A demo agency can onboard five clients, create posts, assign team work, request approval, queue publishing, and generate a basic performance report.
- All client data is isolated correctly.
- Every important action leaves an activity/audit record.
- The app is visually consistent, responsive, accessible, and testable.

---

## Seed data requirements

Create a polished demo workspace with:

- One agency owner, two account managers, one copywriter, one designer, and one video editor.
- Five client brands from different industries: local retail, healthcare clinic, real estate, education, and restaurant/hospitality.
- Distinct brand kits, clients, contacts, campaigns, posts, approval states, tasks, scheduled posts, and performance metrics.
- At least 40 content records across the workflow so tables, calendar, approval inbox, reports, and filters feel real.

## Build principles

- Prefer clean, maintainable modules over one large component.
- Keep API handlers, database access, service logic, validation schemas, and UI components separated.
- Make every list searchable, filterable, sortable, and paginated where needed.
- Do not use fake success states for unavailable integrations. Clearly label mock mode, disconnected accounts, and manual-required steps.
- Do not build social API credential storage until encryption, OAuth callback verification, token rotation, and tenant isolation are in place.
- Document every setup step, required environment variable, and test account in the README.

Begin with **Phase 0 only**. At the end of Phase 0, provide a short implementation summary, route list, database schema summary, test results, and the exact next step for Phase 1.
