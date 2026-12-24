# VEXT Business Operations AI — Product Development Specification

**Document status:** Approved product direction / implementation specification  
**Product owner:** VEXT  
**Working branch:** vext-2027-rebuild  
**Production branch:** main (unchanged)  
**Specification version:** 1.0  
**Date:** 24 December 2026

---

## 1. Executive product definition

VEXT Business Operations AI is a standalone, globally available software platform that helps people and organizations manage customers, communications, work, sales, and operations from one connected workspace.

It serves three customer scales through one product architecture:

1. **Individuals:** freelancers, creators, consultants, independent professionals, and people managing their own work or micro-business.
2. **Small and growing businesses:** owner-operated companies and teams that need shared customer records, sales workflows, tasks, automation, and operational visibility.
3. **Large enterprises:** multi-team and multi-location organizations requiring advanced permissions, governance, integrations, auditability, security controls, and administrative oversight.

The product must feel straightforward to a first-time user while offering depth to experienced operators and administrators. AI is a core capability embedded into nearly every major workflow, not a separate chatbot bolted onto the side.

**Core promise:** Bring important business work into one organized system, reduce repetitive administration, help people act on useful information, and make operations easier to understand and manage.

The product must not promise guaranteed revenue, perfect predictions, or fully autonomous business management.

## 2. Product principles and non-negotiable decisions

| Decision | Final direction |
|---|---|
| Customer scope | Individuals, small businesses, large enterprises |
| Usability | Simple for beginners; powerful for professionals |
| AI strategy | AI embedded in almost every major feature |
| Product model | One standalone global SaaS product owned by VEXT |
| Product architecture | Shared core with configurable capabilities and scale-based controls |
| Initial validation | Start with a narrow, complete workflow; hospitality may be an early pilot segment, not a product limit |
| Commercial model | Subscription plans, with optional paid onboarding and enterprise services |
| Deployment safety | Build on vext-2027-rebuild; do not alter main or production data before approval |

### Design principles

- **One product, not three disconnected editions.** Individual, small-business, and enterprise customers use the same core platform. Their workspace structure, permissions, limits, integrations, and administration differ by plan and configuration.
- **Progressive disclosure.** Show the essential actions first. Reveal advanced controls when users need them or choose an advanced mode.
- **AI with user control.** AI may suggest, summarize, draft, classify, and prepare actions. Sending messages, changing records at scale, spending money, or making consequential decisions requires explicit authorization and appropriate confirmation.
- **Connected workflows.** A customer inquiry should connect to a contact, conversation, task, opportunity, team owner, and measurable outcome without duplicate data entry.
- **Configurable, not cluttered.** Users can enable relevant modules and industry templates without seeing every possible feature.
- **Trust by design.** Tenant isolation, least-privilege permissions, transparent AI behavior, audit history, data export, and recovery are foundational.

## 3. Customer and workspace architecture

### 3.1 Account hierarchy

Use a flexible hierarchy that supports an individual account today and a complex enterprise later:

- **User identity:** one authenticated person.
- **Workspace:** the primary boundary for data, settings, AI context, billing, and access.
- **Organization:** optional parent for one or more workspaces.
- **Team / department:** optional grouping within an organization.
- **Location / business unit:** optional operating unit, such as a branch, hotel, store, or regional office.
- **Membership:** a user's relationship to a workspace, with a role and scoped permissions.

An individual starts with a personal workspace. A small business starts with one organization and workspace. An enterprise can have an organization containing multiple workspaces, departments, and locations. A user may belong to more than one workspace and switch between them without mixing data.

A workspace is the primary tenant security boundary. Organization-level administration must not bypass workspace-level data authorization accidentally; cross-workspace access must be explicit, permission-checked, and audited.

### 3.2 Customer profiles

**Individual workspace**
- Personal customer/contact list and lightweight CRM.
- Personal pipeline, tasks, notes, appointments, and follow-ups.
- Simple automation and AI assistance within plan limits.
- Private workspace by default; sharing is explicit.

**Small-business workspace**
- Multiple users, shared inbox, customer records, pipeline, tasks, automation, and reporting.
- Team assignment, role permissions, shared templates, and integrations.
- Owner/admin overview with straightforward day-to-day screens.

**Enterprise organization**
- Multiple workspaces, departments, teams, and locations.
- Central identity and access controls, advanced roles, audit and compliance exports.
- Integration governance, configurable retention, advanced reporting, and support for approved enterprise deployment requirements.
- Organization-wide views only where access policy permits.

### 3.3 Industry adaptability

The core data model and workflows must be industry-neutral. Industry packs provide terminology, fields, templates, and workflow presets rather than separate products.

Initial template candidates:
- Hospitality: inquiries, reservations/booking opportunities, guest profiles, room or service interest, pre-arrival and post-stay follow-up.
- Retail: customer enquiries, product interest, orders or sales opportunities, after-sales follow-up.
- Professional services and agencies: leads, proposals, clients, projects, renewals.
- Real estate: enquiries, properties of interest, viewings, offers, client follow-up.
- Education administration: prospective learner enquiries, applications, admissions stages, parent/learner communication; protect minors' data appropriately.
- Other service businesses: configurable contacts, cases, opportunities, tasks, and service workflows.

Do not hard-code hotel-specific concepts into the universal CRM, pipeline, or inbox tables. Industry-specific fields should be configurable and validated.

## 4. Information architecture and navigation

The application should use a consistent left navigation, a workspace switcher, a global search/action entry point, and a contextual top bar.

### Main workspace navigation

1. **Overview** — role-aware summary of what needs attention.
2. **Inbox** — connected customer conversations and incoming enquiries.
3. **Customers** — contacts, organizations, relationship history, segments.
4. **Pipeline** — leads, opportunities, deals, bookings, proposals, and outcomes.
5. **Tasks & Calendar** — assigned work, reminders, deadlines, and activity.
6. **Automation** — triggers, rules, approvals, and workflow history.
7. **AI Intelligence** — cross-workspace assistant, insights, reports, and AI activity history.
8. **Analytics** — performance, conversion, workload, and operational trends.

### Administration navigation

9. **Team & Access** — users, roles, teams, invitations, and access reviews.
10. **Integrations** — connected channels, calendars, data sources, and APIs.
11. **Templates** — industry and workflow templates.
12. **Billing & Usage** — plan, seats, usage, invoices, and limits.
13. **Settings & Security** — workspace profile, preferences, privacy, security, retention, and export.

Navigation is capability-aware: hide unavailable modules rather than showing broken or misleading controls. Keep the core navigation stable across customer types. Enterprise-only organization controls appear to authorized administrators.

## 5. Feature architecture

Each feature module must have a clear responsibility, shared data contracts, permission checks, audit events, and an AI capability where useful.

### 5.1 Overview and command center

**Purpose:** Give each user a clear next step, not a wall of vanity metrics.

Core capabilities:
- Personal and team task summary.
- New and unassigned enquiries.
- Follow-ups due and overdue.
- Pipeline changes and recent activity.
- Important alerts, integration failures, and automation exceptions.
- Configurable widgets based on role and workspace type.
- Date range, team, and location filters where authorized.

AI capabilities:
- Plain-language daily briefing.
- Summarize changes since the last visit.
- Highlight records needing attention and explain why.
- Generate a weekly operations summary with links to supporting records.

Acceptance: every metric links to the records behind it; users can distinguish actual data from estimates or AI-generated observations.

### 5.2 Unified Inbox

**Purpose:** Capture and manage customer conversations from supported channels.

Core capabilities:
- Website enquiry forms and product-generated inbox events.
- Email integration through approved providers.
- Messaging and social channels only through supported official APIs and approved permissions.
- Conversation timeline, attachments, source, timestamp, status, priority, and assigned owner.
- Internal notes separated from customer-visible messages.
- Duplicate detection and contact matching.
- Assignment, tags, saved views, and response templates.
- Delivery state, provider errors, retry controls, and consent records.

AI capabilities:
- Classify topic, intent, urgency, and language.
- Summarize long conversations.
- Suggest a response using approved workspace knowledge.
- Detect missing information and propose clarifying questions.
- Recommend an owner or next action.
- Translate drafts while preserving the original message.

Safety and controls:
- AI drafts are not sent automatically by default.
- Sending requires a user action or a specifically configured, permissioned automation.
- Show the source conversation and any knowledge used for a suggested answer.
- Do not imply a message was delivered until the channel provider confirms it.

### 5.3 Customers and CRM

**Purpose:** Maintain a reliable relationship record.

Core capabilities:
- People and company records.
- Multiple contact methods and preferred channel.
- Source, owner, tags, custom fields, and lifecycle status.
- Linked conversations, opportunities, tasks, meetings, notes, and files.
- Duplicate detection, merge review, and import/export.
- Consent and communication preference history.
- Saved segments and filters.

AI capabilities:
- Summarize relationship history.
- Extract proposed contact details from a conversation for user review.
- Suggest tags and segments.
- Identify incomplete or possibly duplicate records.
- Prepare a customer briefing before a call or meeting.

Data rules:
- Store provenance for imported or extracted values.
- Do not silently overwrite verified contact information with AI guesses.
- Respect suppression, consent, and communication preferences across all connected channels.

### 5.4 Pipeline and opportunity management

**Purpose:** Track work from initial interest to a defined outcome.

Core capabilities:
- Configurable pipelines and stages.
- Opportunity value, currency, expected close date, source, owner, and linked customer.
- Stage history, reasons for won/lost, and next step.
- Board and list views.
- Filters by owner, team, location, source, and stage.
- Industry templates for bookings, proposals, sales, or service opportunities.

AI capabilities:
- Suggest a next step based on the record history.
- Summarize opportunity risks and missing information.
- Draft proposals or follow-up messages from approved templates.
- Explain pipeline changes and trends.
- Forecast only when sufficient historical data exists; label assumptions and confidence.

### 5.5 Tasks, calendar, and team work

**Purpose:** Turn intentions and customer needs into accountable work.

Core capabilities:
- Tasks, due dates, priorities, reminders, recurring tasks, and dependencies where appropriate.
- Assignment to a person or team.
- Calendar view and supported calendar integrations.
- Activity feed and task completion history.
- Personal task list and team workload view.
- Escalation rules for overdue work.

AI capabilities:
- Convert a conversation or note into suggested tasks.
- Suggest priorities and due dates for review.
- Summarize workload and potential bottlenecks.
- Prepare meeting briefs and action-item summaries.

### 5.6 Automation Studio

**Purpose:** Automate repeatable, understandable workflows.

Core capabilities:
- Trigger → condition → action workflow builder.
- Event triggers: new enquiry, stage change, task overdue, form submitted, record updated, and supported integration events.
- Conditions, delays, branches, assignment, internal notifications, task creation, and approved outbound actions.
- Draft, test, activate, pause, and version workflows.
- Run history with inputs, outputs, errors, retries, and responsible owner.
- Usage limits and safeguards against loops or runaway execution.

AI capabilities:
- Convert a plain-language request into a proposed workflow.
- Explain each step and identify risks.
- Suggest workflow improvements from observed bottlenecks.
- Generate test cases and simulate a workflow before activation.

Guardrails:
- AI-generated workflows start in draft mode.
- Require an authorized user to review and activate.
- Require additional confirmation for external messaging, bulk updates, deletion, or financial actions.
- Enforce rate limits, idempotency, maximum execution depth, and kill switches.

### 5.7 AI Intelligence layer

**Purpose:** Provide a consistent AI experience across modules.

This is a platform capability and service layer, not the only place users can access AI.

Core capabilities:
- Context-aware assistant available from relevant screens.
- Natural-language search and questions over records the user is allowed to access.
- Summaries, drafting, extraction, classification, and recommendations.
- Report generation with linked source records.
- Workspace knowledge sources with access controls and freshness indicators.
- AI activity history, feedback, and configurable usage controls.

AI response requirements:
- Respect the user's current workspace and record permissions.
- Cite or link internal records used for material conclusions.
- Distinguish retrieved facts, calculations, assumptions, and suggestions.
- State when data is missing or stale.
- Do not fabricate records, messages, completed actions, or outcomes.
- Use deterministic calculations for financial totals and metrics; AI may explain them but must not invent them.
- Support model/provider abstraction so VEXT can change providers without rewriting feature modules.
- Do not train external models on customer data unless the customer has explicitly agreed and the applicable provider terms permit it.

### 5.8 Analytics and reporting

**Purpose:** Show what is happening and where attention is needed.

Core capabilities:
- Enquiry volume, response time, follow-up completion, pipeline conversion, stage duration, won/lost outcomes, and team workload.
- Date ranges and authorized filters.
- Saved reports and CSV export.
- Definitions for every metric.
- Enterprise aggregation across permitted workspaces.

AI capabilities:
- Ask questions in plain language and receive a report with filters and definitions.
- Explain changes and outliers using underlying data.
- Draft weekly or monthly summaries.
- Suggest areas for investigation, not unsupported causal claims.

### 5.9 Team, identity, and governance

Core capabilities:
- Invitations, membership lifecycle, roles, teams, and scoped permissions.
- Workspace owner, administrator, manager, member, and read-only roles as defaults; custom roles for higher tiers.
- Optional SSO/SAML and SCIM provisioning for enterprise after security implementation.
- Session and device controls where supported.
- Access review and audit history.
- Organization policies for approved integrations, AI features, and data retention.

### 5.10 Integrations and developer platform

Core capabilities:
- Provider adapters for email, calendars, forms, messaging, and approved business systems.
- OAuth/token lifecycle and secure credential storage.
- Webhooks with signatures, retries, replay protection, and event logs.
- Public API with scoped keys, rate limits, versioning, and documentation.
- Import tools and export formats.
- Integration health dashboard and disconnect/revoke controls.

Do not promise integrations until the provider API, commercial terms, permissions, and regional availability have been verified.

### 5.11 Billing, plans, and usage

Core capabilities:
- Individual, team, and enterprise subscriptions.
- Entitlements enforced server-side.
- Usage metering for seats, AI requests, automation runs, storage, and integrations where relevant.
- Invoices, payment status, plan changes, cancellation, and billing history.
- Grace periods and clear handling of failed payments.
- Enterprise contracts and negotiated limits.

Pricing and limits remain commercial hypotheses until validated. Do not hard-code a price or feature entitlement into frontend logic.

## 6. Beginner-to-professional experience model

Use one interface with progressive levels of control, not separate beginner and professional applications.

### Beginner experience (default)
- Guided onboarding with a short setup checklist.
- Plain-language labels and examples.
- Helpful empty states and sample data clearly marked as sample.
- Simple forms with sensible defaults.
- Prebuilt pipeline, inbox, and automation templates.
- AI help contextual to the current task.
- Minimal configuration before a user can capture an enquiry and follow it up.

### Professional capabilities
- Custom fields, saved views, filters, bulk operations, and advanced search.
- Custom pipelines, automation conditions, and reporting.
- Advanced permissions and team workflows.
- API and integration configuration.
- Keyboard shortcuts and efficient multi-record operations.

### Enterprise administration
- Organization hierarchy and cross-workspace administration.
- Custom role and policy management.
- SSO/SCIM, audit exports, retention policies, and integration governance.
- Advanced analytics, data controls, and support workflows.

Users can move into advanced controls without migrating to a different product or losing their data. Advanced features must be permission- and plan-aware.

## 7. Technical architecture

The architecture below is the target design. Final infrastructure choices must be confirmed after the existing Cloudflare Worker, D1 schema, Supabase configuration, deployment, and data inventory are audited.

### 7.1 Logical layers

1. **Experience layer:** responsive web application, component system, routing, accessibility, and client-side state.
2. **API and identity layer:** authenticated API gateway, request validation, workspace context, authorization, rate limits, and versioning.
3. **Domain services:** inbox, CRM, pipeline, tasks, automation, analytics, billing, integrations, and AI orchestration.
4. **Data layer:** relational tenant-scoped records, file/object storage, event history, search index, and analytics aggregates.
5. **Integration layer:** provider adapters, webhooks, scheduled jobs, and outbound delivery.
6. **AI platform layer:** model gateway, retrieval, tool permissions, prompt/version management, usage metering, evaluations, and safety policy.
7. **Operations layer:** logs, metrics, traces, alerts, backups, migrations, incident response, and release controls.

### 7.2 Suggested implementation stack

Subject to audit and proof-of-fit:
- Frontend: React + TypeScript with a maintained component system and automated tests.
- API: Cloudflare Workers or a similarly controlled server-side API runtime.
- Database: retain Cloudflare D1 only if tenant isolation, relational needs, query patterns, migration support, and backup/recovery requirements are satisfied. Otherwise select a database before implementation.
- Authentication: retain Supabase Auth only if session handling, account recovery, configuration, and access policies pass review.
- File storage: private object storage with short-lived signed access.
- Background jobs: durable queue or workflow mechanism for retries, automation, AI jobs, and provider webhooks.
- AI: provider-neutral model gateway with explicit model routing and per-tenant usage controls.
- Monitoring: structured logs, error reporting, uptime checks, and product analytics with privacy controls.

Do not introduce multiple databases, frameworks, or infrastructure services without a documented requirement.

### 7.3 API boundaries

Use versioned APIs and domain boundaries. Initial resource families:

- /v1/me, /v1/workspaces, /v1/organizations, /v1/memberships
- /v1/conversations, /v1/messages, /v1/channels
- /v1/contacts, /v1/companies, /v1/activities
- /v1/pipelines, /v1/opportunities, /v1/stages
- /v1/tasks, /v1/calendar
- /v1/automations, /v1/automation-runs
- /v1/ai/assist, /v1/ai/jobs, /v1/ai/usage
- /v1/reports, /v1/exports
- /v1/integrations, /v1/webhooks
- /v1/billing, /v1/entitlements
- /v1/audit-events

Every request must derive identity from a verified session or credential. Workspace IDs supplied by the client are selectors, never proof of authorization.

### 7.4 Core data entities

Initial relational model:
- users
- organizations
- workspaces
- workspace_memberships
- teams
- locations
- roles and permission grants
- contacts
- companies
- contact_methods
- conversations
- messages
- channel_connections
- opportunities
- pipelines
- pipeline_stages
- tasks
- activities
- notes and attachments
- custom_field_definitions and custom_field_values
- automation_definitions and automation_runs
- integration_connections
- webhook_events
- ai_jobs and ai_usage_events
- subscription_accounts and entitlements
- audit_events

Every tenant-owned row must include a workspace or organization scope appropriate to the entity. Enforce referential consistency and authorization in the API/database access layer. Define indexes, retention, deletion, and export behavior before production migration.

### 7.5 Event-driven workflows

Use durable domain events for important changes, for example:
- conversation.received
- conversation.assigned
- message.delivery_updated
- contact.created
- opportunity.stage_changed
- task.overdue
- automation.activated
- integration.disconnected
- subscription.entitlement_changed

Events should include stable IDs, tenant scope, event version, timestamp, and trace/correlation ID. Consumers must be idempotent. Sensitive message content should not be copied into logs or event payloads unless strictly necessary.

## 8. Security, privacy, reliability, and responsible AI

These are release requirements, not optional enterprise extras.

### Security
- Server-side tenant isolation on every read and write.
- Least-privilege role and resource permissions.
- Secure password/account recovery and session lifecycle.
- Encryption in transit and at rest using platform-supported controls.
- Secrets stored server-side; never embed private API keys in frontend assets.
- Input validation, output encoding, CSRF protections where applicable, and abuse/rate limiting.
- Signed webhooks, replay protection, idempotency, and secure OAuth token handling.
- Dependency scanning, security testing, and incident response procedures.

### Privacy and data rights
- Clear privacy notice and lawful basis/consent workflows appropriate to each channel and jurisdiction.
- User-accessible export and account/workspace deletion processes.
- Configurable retention and deletion schedules.
- Data minimization and restricted access to sensitive fields.
- Data processing agreements and subprocessors disclosed for business customers.
- Do not use customer content for model training without explicit opt-in.
- For sensitive sectors, perform a separate legal, security, and regulatory assessment before offering regulated workflows.

### Responsible AI
- AI outputs are recommendations or drafts unless an explicitly authorized workflow says otherwise.
- Human approval for high-impact, external, bulk, destructive, or financial actions.
- Show uncertainty and source records; provide feedback and correction mechanisms.
- Prevent prompt injection from untrusted emails, documents, websites, and imported records from overriding system policy or permissions.
- Tool calls must be scoped, allowlisted, permission-checked, logged, and reversible where possible.
- Do not let AI grant permissions, bypass tenant boundaries, or make final employment, credit, medical, legal, or other high-impact decisions.
- Evaluate accuracy, privacy leakage, hallucination, bias, latency, and cost before enabling models in production.

### Reliability
- Backups and tested restore procedures.
- Database migrations with rollback strategy.
- Idempotent background jobs and bounded retries.
- Provider outage handling and visible integration status.
- Error budgets, uptime monitoring, and incident communication.
- No silent loss of inbound enquiries; failed ingestion must be observable and recoverable.

## 9. Plans and capability packaging

Commercial packaging should follow customer value and operating complexity, not create separate codebases.

| Capability | Individual | Business | Enterprise |
|---|---|---|---|
| Personal workspace | Included | Included for members where applicable | Included for members where applicable |
| CRM and pipeline | Personal/lightweight | Shared team workflows | Multi-team and multi-workspace |
| Inbox and integrations | Limited supported channels | Shared channels | Governed, expanded integrations |
| Tasks and calendar | Personal | Team assignments | Cross-team controls |
| Automation | Starter templates/limits | Custom workflows | Advanced governance and scale |
| AI | Usage-limited assistance | Higher shared usage | Admin controls, budgets, governance |
| Analytics | Personal overview | Team/business reports | Organization-wide permitted reporting |
| Access controls | Account controls | Standard roles | Advanced roles, SSO/SCIM when available |
| Audit and retention | Basic history | Expanded history | Advanced policies and exports |
| Support | Standard | Priority options | Contracted enterprise support |

Exact prices, usage limits, and entitlement thresholds are not finalized in this engineering specification. Validate willingness to pay and infrastructure costs before publishing them.

## 10. Delivery roadmap and release gates

A broad platform must be built in layers. The long-term architecture can be ambitious; the first release must remain narrow and dependable.

### Phase 0 — Audit and protection
- Confirm repository, hosting, deployment, Worker source, D1 schema, Supabase settings, and production behavior.
- Inventory current modules, data models, API routes, secrets, and billing code.
- Export/backup records and define rollback.
- Document current integrations and dependencies.

**Gate:** no production data or live deployment changed; migration and rollback plan reviewed.

### Phase 1 — Product foundation
- Build workspace and organization model.
- Authentication, membership, roles, tenant authorization, API conventions, audit events.
- Design system, app shell, navigation, responsive layouts, error/empty/loading states.
- Basic onboarding and workspace switcher.

**Gate:** automated tenant-isolation tests pass for users with access to one or multiple workspaces.

### Phase 2 — First complete workflow (MVP)
- Inbox ingestion for one verified channel plus website forms.
- Contact/CRM records and conversation history.
- Pipeline and opportunity tracking.
- Tasks, ownership, reminders, and activity timeline.
- Overview dashboard with operational metrics.
- Basic AI summaries, classification, and response drafts with human approval.
- CSV export and audit history.

**Gate:** an enquiry can be received, assigned, linked to a contact, followed up, progressed through a pipeline, and closed with an auditable history.

### Phase 3 — Pilot and commercial validation
- Validate with individuals and a small number of businesses; include an initial industry cohort such as hospitality without locking the schema to it.
- Measure onboarding completion, weekly active use, response time, follow-up completion, retention, support load, and willingness to pay.
- Improve reliability, onboarding, and workflow fit.

**Gate:** repeated real-world use, reliable data capture, and evidence of willingness to pay.

### Phase 4 — Growth capabilities
- Automation Studio with draft/test/approval lifecycle.
- Expanded AI assistance and reporting.
- Team workload, saved views, custom fields, and additional verified integrations.
- Usage metering and subscription entitlements.

**Gate:** automation reliability, AI evaluation, and billing lifecycle tests pass.

### Phase 5 — Enterprise readiness
- Organization hierarchy, multi-workspace administration, custom roles.
- SSO/SCIM, audit exports, retention controls, API governance.
- Enterprise reporting, support processes, security review, and contractual controls.

**Gate:** independent security review and enterprise operational readiness.

### Phase 6 — Industry and ecosystem expansion
- Industry packs, partner integrations, public API ecosystem, localization, and additional deployment options where justified by demand.

**Gate:** each expansion is supported by validated customer demand and an owner for long-term maintenance.

## 11. MVP definition: what we build first

The first release is not every feature in this document. It is the smallest end-to-end product that proves the core promise.

**MVP must include:**
1. Account creation, login, workspace creation, and secure membership.
2. Simple onboarding and a ready-to-use workspace.
3. Website enquiry capture and one verified communication channel.
4. Unified inbox with assignment, status, and conversation history.
5. CRM contact records linked to conversations.
6. A configurable but simple sales/opportunity pipeline.
7. Tasks, reminders, and activity history.
8. Overview dashboard with real, traceable metrics.
9. Embedded AI for conversation summaries, intent classification, and response drafts.
10. Audit history, CSV export, basic privacy controls, and tenant-isolation tests.

**Explicitly deferred from MVP:**
- Full enterprise organization administration and SSO/SCIM.
- Large integration marketplace.
- Complex workflow branching and autonomous agents.
- Advanced forecasting and custom analytics builder.
- Every industry pack.
- AI-generated bulk actions without approval.
- Unverified channels or integrations.
- Separate personal finance, wellness, learning, or unrelated creative-product modules.

## 12. Product quality and acceptance criteria

A release is acceptable only when all relevant criteria pass:

**Usability**
- A first-time user can create a workspace and capture a test enquiry without developer assistance.
- Core tasks have clear labels, useful empty states, and recoverable errors.
- The interface works on supported mobile, tablet, and desktop sizes.
- Keyboard navigation and accessible labels are present for core flows.

**Data integrity**
- Conversations, contacts, opportunities, and tasks link correctly.
- Duplicate handling is reviewable and non-destructive.
- Metrics reconcile to their underlying records.
- Exports contain the user's authorized data only.

**Security**
- Cross-tenant access tests fail closed.
- Role and resource permissions are tested at API level.
- Secrets are absent from frontend bundles and public logs.
- Webhooks and background jobs are authenticated, idempotent, and observable.

**AI**
- AI outputs are clearly labeled.
- Source records are linked where material.
- Drafts are not sent without authorization.
- AI cannot access records outside the user's permission scope.
- AI failure never blocks a user from performing the core manual workflow.
- Usage, cost, latency, and evaluation results are measurable.

**Operations**
- Backups and restore tests pass.
- Failed channel ingestion and delivery are visible.
- Errors are logged with correlation IDs without leaking sensitive content.
- Rollback and incident procedures are documented.

## 13. Product metrics

Track product value, reliability, and commercial health separately.

**Activation and adoption**
- Workspace creation and onboarding completion.
- Time to first captured enquiry/contact.
- Weekly active users and workspaces.
- Percentage of users completing a core workflow.

**Operational value**
- Enquiry capture completeness.
- Median time to first response.
- Follow-ups completed on time.
- Pipeline stage progression and conversion, with definitions.
- Automation success and exception rates.

**AI quality**
- Draft acceptance/edit/rejection rates.
- Classification accuracy on evaluated samples.
- Hallucination and unsupported-claim rate.
- AI cost per active workspace and per completed workflow.
- User-reported usefulness and correction rate.

**Commercial health**
- Trial-to-paid conversion.
- Monthly recurring revenue and annual recurring revenue.
- Gross margin, including AI and integration costs.
- Retention, churn, expansion, and support burden.
- Revenue must be reported separately from profit and cash flow.

## 14. Decisions still requiring validation

This specification finalizes the product direction and logical feature architecture. The following implementation choices must be verified rather than assumed:

- Actual hosting and deployment pipeline.
- Existing Worker source ownership and API route inventory.
- D1 suitability, schema, migration, backup, and restore capability.
- Supabase Auth configuration and row-level security.
- Initial email/messaging provider and channel permissions.
- AI provider, data-processing terms, regional availability, and cost controls.
- Billing provider availability and webhook implementation for target markets.
- Applicable privacy, consumer, and enterprise contractual requirements.
- Exact subscription prices, quotas, and feature entitlements.

## 15. Immediate engineering sequence

1. Complete the infrastructure and data audit without changing production.
2. Turn this specification into screen-level user journeys and wireframes.
3. Define the database schema, tenant authorization matrix, API contracts, and migration plan.
4. Implement the workspace/authentication/security foundation.
5. Build the end-to-end inbox → CRM → pipeline → task workflow.
6. Add the first embedded AI functions behind a controlled AI service.
7. Test with real pilot users, measure results, and prioritize based on evidence.

**Final product direction:** VEXT Business Operations AI is one adaptable global operations platform for individuals, small businesses, and enterprises. It is simple at the surface, extensible underneath, and AI-assisted throughout—while keeping users in control of consequential actions.
