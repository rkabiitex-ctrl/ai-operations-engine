# VEXT Business Operations AI — Rebuild Plan

Status: Planning and repository audit  
Working branch: `vext-2027-rebuild`  
Production branch: `main` (protected from this rebuild until release approval)

## Product and company boundary

- Parent company: VEXT.
- Product: VEXT Business Operations AI.
- Positioning: a standalone, globally sold business software product owned by VEXT.
- Initial customer segment: independent hotels and hospitality businesses, with an architecture that can later support other business types.
- Initial problem: customer inquiries are scattered across channels, follow-ups are missed, and operators lack a reliable view of inquiry-to-booking progress.
- Initial promise: capture inquiries, organize customer records, make follow-ups visible, and help teams respond consistently. Do not claim guaranteed revenue increases.

## Rebuild principles

1. Rebuild the experience and architecture deliberately; do not blindly delete the existing implementation.
2. Preserve the current `main` branch as the production/reference version during development.
3. Develop on `vext-2027-rebuild` and release only after testing and approval.
4. Audit and export existing customer, invoice, lead, subscription, and business records before any schema migration.
5. Never copy production secrets into frontend code. Rotate any credential found to be private or accidentally exposed.
6. Every customer account must be isolated by tenant on the server and database. A browser-supplied business ID is not authorization.
7. Billing entitlements must be verified server-side from trusted payment-provider events.
8. Build one complete, dependable workflow before adding more modules.

## Current repository audit — initial findings

The current repository is a static GitHub Pages application rather than a conventional package-managed React/Vite application:

- The entry point is a large `index.html`.
- The HTML contains the authentication gate, business application, VEXT LIFE personal workspace, VEXT NEXUS, and many business modules in one document.
- The page loads numerous separately layered CSS files, including `app.css`, `dashboard-reference.css`, `vext-cosmic-system.css`, and feature-specific stylesheets.
- JavaScript is split across `assets/js/core` and `assets/js/features`, but the page still relies on global functions and shared DOM state.
- Supabase authentication is initialized in `assets/js/auth.js`.
- Workspace data is serialized through browser storage and synchronized to a Cloudflare Worker endpoint.
- The current UI includes a dashboard image-artboard with positioned hotspot buttons, which should be replaced by semantic, responsive application components.
- VEXT LIFE is a separate personal-use experience embedded in the same application and should not be part of this commercial product.
- NEXUS is currently presented as shared intelligence inside the application. The rebuilt product should integrate with it only through a defined service boundary, not couple its core CRM workflow to it.
- Billing code currently uses Paddle Sandbox settings and explicitly describes entitlements as preview-only. Production billing must not be enabled until webhook verification and server-side entitlements are implemented and tested.
- No `package.json`, Vite config, or `wrangler.toml` was found at the repository root in the initial path checks. Confirm deployment and worker ownership before selecting the final build pipeline.

## Product scope — first commercial release

### Release 1: Inquiry-to-follow-up workflow

1. Business account onboarding and workspace setup.
2. Customer inquiry inbox with source, received time, status, owner, and history.
3. Customer and company records (CRM).
4. Follow-up tasks, due dates, reminders, and activity history.
5. Simple pipeline: New, Contacted, Qualified, Booking/Proposal, Won, Lost.
6. Basic operational dashboard showing inquiry volume, overdue follow-ups, response activity, and pipeline status.
7. CSV export and audit history.
8. Responsive web experience, accessibility, loading/empty/error states.

### Explicitly out of scope for Release 1

- VEXT LIFE personal finance, wellness, learning, and career tools.
- A broad AI employee marketplace.
- Advanced marketing studio.
- Complex forecasting and unsupported AI business claims.
- Autonomous customer messaging or actions without explicit business configuration and human oversight.
- Multi-industry feature sprawl before the hospitality workflow is validated.

## Proposed technical architecture

Final choices are conditional on the audit of the existing Worker and database.

- Frontend: React + TypeScript with a supported build pipeline, component library, route-based screens, and a single design-token system.
- Hosting: select a production host after checking domain, GitHub Pages, and Cloudflare constraints. Do not silently break the existing Pages deployment.
- Authentication: retain Supabase Auth only if configuration, session handling, account recovery, and security review pass.
- API: Cloudflare Worker with validated request schemas, authenticated identity, authorization checks, rate limits, and structured logs.
- Database: retain D1 only if its schema and access patterns support tenant isolation, migrations, indexes, and backups; otherwise plan a controlled migration.
- Integrations: email and messaging providers through server-side adapters, with explicit consent and delivery/error tracking.
- Billing: provider integration behind a server-side billing abstraction; use sandbox until webhook signature verification, idempotency, subscription state transitions, and entitlements are complete.
- Observability: error monitoring, uptime checks, audit events, and privacy-conscious operational metrics.

## Design system

- Visual direction: premium, restrained enterprise software.
- Palette: midnight navy, clean neutral surfaces, electric/cyclon blue accents, accessible text contrast.
- Avoid decorative image-based dashboards, positioned hotspot navigation, inconsistent card styles, and competing visual themes.
- Shared components: app shell, sidebar, top bar, page header, buttons, forms, tables, status badges, dialogs, empty states, toasts, and responsive navigation.
- Each screen must work on mobile, tablet, and desktop.

## Delivery sequence and acceptance gates

### Phase 0 — Audit and protection
- Confirm repository structure, deployment workflow, environment variables, Worker source, D1 schema, Supabase settings, and current production behavior.
- Inventory features and data models.
- Export/backup records and document rollback.
- Record known bugs and security risks.

Gate: no production data or live deployment is changed.

### Phase 1 — Product specification and UX
- Confirm hotel inquiry workflow with interviews and pilot commitments.
- Produce screen map, user journeys, data model, permissions matrix, and wireframes.
- Define measurable pilot outcomes.

Gate: at least three target businesses validate the problem and agree to test a prototype.

### Phase 2 — Foundation
- Add the React/TypeScript build system on the rebuild branch.
- Implement design tokens, app shell, routing, authentication integration, tenant context, API client, error handling, and test setup.
- Add database migrations and tenant-scoped authorization.

Gate: two test business accounts cannot access each other's data; authentication and recovery tests pass.

### Phase 3 — MVP workflow
- Build inquiry inbox, CRM, follow-ups, pipeline, activity history, and basic dashboard.
- Add CSV export and audit events.
- Add integration adapters only after provider requirements and consent flows are clear.

Gate: an end-to-end inquiry can be received, assigned, followed up, progressed, and closed with a complete audit trail.

### Phase 4 — Pilot and reliability
- Run with a small group of pilot businesses.
- Measure time-to-first-response, overdue follow-ups, inquiry completeness, weekly active use, and customer feedback.
- Fix usability, reliability, and onboarding issues.

Gate: pilot customers use the workflow repeatedly and at least some agree to pay.

### Phase 5 — Commercial launch
- Publish product website, onboarding, documentation, pricing, support process, privacy policy, terms, and billing.
- Verify billing webhooks and entitlements in sandbox, then controlled production testing.
- Release progressively with monitoring and rollback.

Gate: security review, billing test, backup/restore test, support readiness, and release checklist pass.

## Initial success metrics

- Three pilot businesses recruited.
- First 10 paying businesses as the first commercial milestone.
- Weekly active business workspaces.
- Inquiry capture completeness.
- Median time to first response.
- Percentage of follow-ups completed on time.
- Customer retention and support burden.
- Monthly recurring revenue and gross margin (reported separately).

## Immediate next audit tasks

1. Map all root and asset paths referenced by `index.html`.
2. Inspect every current data model and API route.
3. Locate and review the Cloudflare Worker source and D1 schema.
4. Verify Supabase Auth configuration and Row Level Security.
5. Verify current production deployment and domain configuration.
6. Produce a migration inventory and screen-by-screen rebuild specification.

No production files, customer records, database tables, or live billing settings should be deleted or replaced as part of this planning document.


## Product direction amendment — 24 December 2026

The approved product scope has been broadened and this amendment supersedes any earlier wording in this plan that describes hotels as the sole initial customer segment or limits the long-term product to hospitality.

- Target customers: individuals, small businesses, and large enterprises.
- Experience: simple for beginners, with progressive access to powerful professional and enterprise controls.
- AI: embedded across almost every major feature, with permission-aware context, usage controls, transparent sources, and human approval for consequential actions.
- Architecture: one global SaaS product with a shared core, flexible individual/business/enterprise workspace hierarchy, and optional industry packs.
- Hospitality remains a possible early validation cohort, not a hard-coded product boundary.
- The detailed feature architecture, target data model, logical service layers, release scope, and acceptance criteria are defined in [VEXT-PRODUCT-DEVELOPMENT-SPEC.md](VEXT-PRODUCT-DEVELOPMENT-SPEC.md). That specification is the source of truth where older planning language conflicts with it.

The MVP remains deliberately narrow: secure workspaces, enquiry capture and inbox, CRM, pipeline, tasks, operational overview, basic embedded AI, audit history, and export. Enterprise-specific capabilities and broad industry expansion are delivered in later phases.
