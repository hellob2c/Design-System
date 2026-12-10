# HelloB2C — Master Build Prompt

You are a senior product engineer and UI/UX designer. Build a production-oriented, modular web platform named **HelloB2C**. It is a unified digital business platform—not a physical-product store.

## Stack and quality bar

* Next.js (App Router), TypeScript, Tailwind CSS, Prisma and MySQL or PostgreSQL.
* Design a polished, responsive, accessible interface. Use semantic HTML, Poppins, compact `8px` max corner radius, restrained shadows and one configurable primary brand colour.
* Organise code by feature modules; reusable components must live in a shared UI layer.
* Never use mock payment success in production code. Validate every payment server-side and make webhook handlers idempotent.
* Build working local development flows first. Support `.env.example`, seed data, clear README instructions and tests for access control/payment callbacks.

## Product areas

1. **Services:** web design, web applications, mobile applications and social-media promotion. Service flow: package selection → requirements form → enquiry/quotation → optional advance payment → project workspace → milestones, files and project status.
2. **Portfolio and CMS:** projects, case studies, blogs, testimonials, FAQs, banners, SEO metadata and media library.
3. **Digital store:** templates, UI kits, code assets, documents and downloadable resources. Include categories, search/filter, cart, coupons, invoices, secure payment-verified entitlement and expiring/signed downloads.
4. **Learning:** courses, modules, video/text/PDF lessons, previews, progress, bookmarks, quizzes, attempts/scoring, course bundles, paid/free enrolment and downloadable/verifiable certificates.
5. **Educational games:** catalogue by subject/age; public/free and premium access options. Keep games as separately deployable React modules embedded in the platform.
6. **Productivity and developer tools:** calculators, generators, converters and other mini-tools. Support free, one-time paid and subscription-gated tools.

## Shared platform features

* One account and user dashboard: projects/enquiries, orders/invoices, downloads, courses/progress/certificates, tool access, profile and saved items.
* Roles: guest, customer, admin; design data model so instructor/creator and organisation/school can be added later.
* Authentication: email/password, password reset, email verification and secure sessions. Add OAuth only if configured.
* Commerce: Razorpay test mode first, clean payment-provider interface so Cashfree can be added. Server-side order creation, signature verification, webhooks and refund/order states.
* Create a generic `Entitlement` system: grant `product`, `course`, `game`, `tool` or `plan` access after verified payment. Support lifetime, expiry-date and subscription access.
* Notifications: email receipt, course enrolment, digital-delivery notification, enquiry acknowledgement and project updates. Use a development email provider/sandbox locally.
* Admin: overview metrics; CRUD for all content, products, courses, quizzes, users, orders, coupons, leads, projects and site settings.
* Analytics: leads, revenue, product purchases, course completions and tool usage; protect personal data.

## Non-goals for Phase 1

* No multi-vendor marketplace, live teaching, affiliate network, school multi-tenancy, wallet, complex referral system or native mobile app.
* Keep logistics/shipping out: all products are digital or service-based.

## Core data model

Model User, Role, ServicePackage, Lead, ClientProject, ProjectMilestone, Product, ProductFile, Cart, Order, OrderItem, Payment, Coupon, Entitlement, Course, CourseModule, Lesson, Enrollment, Quiz, Question, QuizAttempt, Certificate, Game, Tool, ToolPlan, MediaAsset, Notification and SiteContent.

## Required routes

Public: `/`, `/services`, `/portfolio`, `/store`, `/learn`, `/games`, `/tools`, `/blog`, `/contact`, `/pricing`.
Authenticated: `/dashboard`, `/dashboard/projects`, `/dashboard/orders`, `/dashboard/downloads`, `/dashboard/learning`, `/dashboard/certificates`, `/dashboard/tools`, `/dashboard/profile`.
Admin: `/admin`, `/admin/leads`, `/admin/projects`, `/admin/orders`, `/admin/products`, `/admin/courses`, `/admin/quizzes`, `/admin/games`, `/admin/tools`, `/admin/users`, `/admin/content`, `/admin/settings`.

## Delivery plan

Implement in this sequence: (1) project foundation/auth/design system; (2) services/portfolio/CMS and admin; (3) digital products, cart, Razorpay test checkout and secure delivery; (4) courses/quizzes/certificates; (5) games/tools; (6) production hardening, SEO, tests, monitoring and deployment.

Return an implementation plan first, then implement Phase 1 with complete runnable code. Do not claim unimplemented integrations are complete; use well-marked interfaces and test data until configured.

