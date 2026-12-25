# SHIBA NEXUS

> **Beyond Artificial Intelligence**

A personal AI assistant project with a planned multi-agent architecture, a shared Supabase backend for web and Android, and a strict free-only, security-first approach.

> **Status: Early foundation.** An existing Web App and Android app are the starting point, and initial Supabase setup is complete. The apps are not yet integrated with Supabase, and the multi-agent and AI provider systems described here are **not implemented**. See [Current Project Status](#current-project-status).

| | |
|---|---|
| **Repository** | `shibammalakar999-hub/shiba-ai` |
| **Development branch** | `feature/shiba-nexus-core` |

---

## Contents

- [Project Overview](#project-overview)
- [Vision and Objectives](#vision-and-objectives)
- [Architecture Overview](#architecture-overview)
- [Technology Stack](#technology-stack)
- [Repository Structure](#repository-structure-proposed)
- [Multi-Agent Workflow](#multi-agent-workflow)
- [AI Provider Routing Strategy](#ai-provider-routing-strategy)
- [Security Principles](#security-principles)
- [Development Roadmap](#development-roadmap)
- [Current Project Status](#current-project-status)
- [Known Limitations](#known-limitations)

---

## Project Overview

SHIBA NEXUS aims to evolve an existing application into a personal assistant that can hold conversations, remember useful information, manage tasks and delegate work to specialist agents.

In the target design, a central orchestrator, **SHIBA CORE**, receives each request and decides how to handle it. The Web App and Android app will use the same Supabase backend so that conversations, memory and task history can be shared.

The existing applications include **Chat, Notes, Fitness, Gmail and YouTube** features. These still require a complete audit and migration assessment.

The project follows three constraints:

- **₹0 initial development budget**
- **Beginner-friendly**, modular and well-documented code
- **No paid API calls**, and no paid provider enabled silently

## Vision and Objectives

### Vision

Build a powerful, trustworthy personal AI assistant that can grow one module at a time while its owner stays in control.

### Objectives

| # | Objective |
|---|-----------|
| 1 | Provide a central orchestrator (SHIBA CORE) |
| 2 | Create and manage specialist agents from controlled templates |
| 3 | Use Gemini as the primary AI provider |
| 4 | Fall back only to approved free providers |
| 5 | Discover and validate future free AI models |
| 6 | Use Supabase for authentication, database, Edge Functions and cloud memory |
| 7 | Offer unified Web and Android apps |
| 8 | Share conversations, long-term memory and task history across devices |
| 9 | Keep provider secrets on the server |
| 10 | Queue tasks when no free provider is available |
| 11 | Preserve useful existing features where feasible |

## Architecture Overview

The diagram shows the **target architecture**, not the current implementation.

```mermaid
flowchart TD
    Web[Web App] --> Auth[Supabase Auth]
    Android[Android App] --> Auth
    Auth --> API[Edge Functions]
    API --> Core[SHIBA CORE]
    Core --> Agents[Dynamic Agent Manager]
    Core --> Router[Provider Router]
    Agents --> Router
    Router --> Gemini[Gemini - primary]
    Router --> Fallback[Approved free fallbacks]
    Router --> Queue[Task Queue]
    Core --> DB[(PostgreSQL)]
    Queue --> DB
```

| Component | Planned responsibility |
|-----------|------------------------|
| **Clients** | User interface and sign-in, with no provider API keys |
| **SHIBA CORE** | Interpret requests, plan steps, delegate and assemble results |
| **Dynamic Agent Manager** | Create, limit and retire agents using approved templates |
| **Provider Router** | Select an eligible free provider and handle failures |
| **Task Queue** | Store work that cannot run yet and retry it later |
| **PostgreSQL** | Store application data, memory and task history |

### Database

Five PostgreSQL tables have been created. Row Level Security (RLS) is enabled on all five, with owner-scoped policies.

| Table | Intended use |
|-------|--------------|
| `user_profile` | User profile data |
| `conversations` | Conversation records |
| `long_term_memory` | Information retained across conversations |
| `agent_registry` | Agent definitions and records |
| `agent_tasks` | Agent tasks and task history |

The applications do not use these tables yet. Further schema changes may be needed for features such as notes, approvals and audit records.

## Technology Stack

### In Place

| Area | Technology |
|------|------------|
| Source control | GitHub |
| Web | Existing Web App |
| Android | Existing Java WebView-based application |
| Database | Supabase PostgreSQL (tables and RLS created) |
| Authentication | Supabase Email and Password settings configured (not yet connected to the apps) |

### Proposed

These choices are subject to the completed audit and may change.

| Layer | Technology | Reason |
|-------|------------|--------|
| Language | TypeScript | One language for web and server code |
| Web app | React + Vite | Common, well-documented tooling |
| Android app | Capacitor (future migration) | Reuse the web codebase |
| Server logic | Supabase Edge Functions | Keep secrets off client devices |
| Memory search | PostgreSQL full-text search, later `pgvector` | Start simple and add semantic search when needed |
| Scheduling | Supabase Cron | Process queued tasks |
| Primary AI | Gemini API (free tier only) | Primary provider |
| Testing | Vitest, Deno test | Client and server testing |

The current Java WebView application remains the Android implementation until a migration is assessed, approved and completed.

## Repository Structure (Proposed)

This is a target layout, **not the current contents of the repository**. Existing files should not be moved or removed until the audit is complete.

```text
shiba-ai/
├── apps/
│   ├── web/                  # Web application
│   └── android/              # Android application
├── packages/
│   ├── shared/               # Shared types and validation
│   └── ui/                   # Reusable interface components
├── supabase/
│   ├── functions/
│   │   ├── _shared/
│   │   │   ├── core/         # SHIBA CORE logic
│   │   │   ├── agents/       # Agent manager and templates
│   │   │   ├── providers/    # Provider adapters and router
│   │   │   └── security/     # Auth, approvals, redaction
│   │   ├── chat/
│   │   ├── task-worker/
│   │   └── provider-check/
│   └── migrations/           # Database schema and RLS policies
├── docs/                     # Architecture and setup guides
├── tests/
├── .env.example              # Variable names only, never real values
├── .gitignore
└── README.md
```

## Multi-Agent Workflow

This workflow is planned and not yet implemented.

1. The user sends a request from the Web or Android app.
2. The backend verifies the user's identity.
3. SHIBA CORE loads only the relevant conversation history and memory.
4. SHIBA CORE answers directly or breaks the request into steps.
5. If a specialist is needed, the Agent Manager creates one from a template.
6. Any sensitive action pauses until the owner approves it.
7. The Provider Router handles each AI request.
8. SHIBA CORE checks and combines the results.
9. The response and task history are saved.

### Agent Templates

Agents cannot define their own permissions. Each template will specify:

- Purpose and system instructions
- Allowed tools and data
- Actions that require approval
- Maximum steps, AI requests and run time
- Expected output format

Possible starting templates are **Notes**, **Research**, **Fitness**, **Email** and **YouTube**. Early versions should run one specialist at a time to conserve free quota.

### Actions Requiring Owner Approval

- Sending or deleting email
- Deleting or bulk-changing stored data
- Publishing or sharing content
- Connecting a new external account
- Adding a provider or credential

Approval applies only to the specific action shown to the owner. If the action changes, approval must be requested again.

## AI Provider Routing Strategy

Server-side AI provider integration, routing and fallback are **not implemented**.

### Routing Order

1. **Gemini**, if configured, healthy and within its free quota
2. **Approved free fallbacks**, in the owner's chosen order
3. **Task queue**, if no eligible provider is available

A fallback must support what the task needs and be permitted to receive that type of data.

### Strict Free-Only Policy

- **Never make a paid API call.**
- Only providers and models on an owner-approved allowlist may be called.
- Provider accounts must have **no billing method or paid credit attached**. For Gemini, use a Google project without billing enabled.
- A provider or model whose free status cannot be confirmed stays **disabled**.
- Trial credits that can roll over into charges are not treated as free.
- Quota errors must never trigger an upgrade or a paid fallback.
- Application-side request limits provide an additional safeguard.

Code alone cannot guarantee zero cost. The owner must also check provider account and billing settings. The existing applications' AI calls, if any, must be checked against this policy during the audit.

### Provider Discovery and Validation

Discovery only **proposes** providers. It never enables them.

| Stage | Check |
|-------|-------|
| Discover | Record a candidate model and its official source |
| Review | Confirm pricing, limits, terms, region and data-use policy |
| Approve | Owner approves the provider and adds any credential securely |
| Test | Run sample requests with non-personal data |
| Enable | Add to the allowlist with limits |
| Recheck | Review periodically and disable if terms become unclear |

### Task Queue

```text
queued → running → completed
            ├── awaiting_approval → queued
            ├── retry_scheduled → queued
            └── failed / cancelled
```

Retries should use increasing delays, respect provider reset times and stop after a set limit. Duplicate protection must prevent a retry from repeating an action such as sending an email.

## Security Principles

These are requirements for the project. Apart from the RLS setup noted above, they should not be assumed to be met until implemented and verified.

- **Secrets stay on the server.** Provider keys belong in Supabase secrets, never in frontend code, app packages, `localStorage` or Git.
- **Privileged keys stay private.** Never ship the Supabase service-role or secret key to clients.
- **RLS stays enabled** on user-data tables, and owner isolation must be tested with separate accounts.
- **Server functions verify authorization.** Code using privileged keys bypasses RLS and must check data ownership itself.
- **Least privilege** applies to agents, tools and OAuth scopes.
- **External content is untrusted.** Instructions inside emails, web pages or videos must not control the assistant.
- **WebView access is restricted.** Review JavaScript bridges, allowed URLs and file access in the existing Android app.
- **Session tokens are protected.** Review session storage on both platforms before release.
- **Data sent to AI providers is minimised.** Free tiers may permit data to be used for product improvement or human review.
- **Logs are redacted** and never contain keys or tokens.
- **The owner controls memory** and can view, edit, export and delete it.

## Development Roadmap

### Phase 0: Foundation and Audit
- [x] Create the GitHub repository
- [x] Set up the development branch
- [x] Create the Supabase project
- [x] Create the five initial tables
- [x] Enable RLS with owner-scoped policies
- [x] Configure Email and Password authentication settings
- [x] Configure the Site URL and Redirect URL
- [ ] Complete the repository audit
- [ ] Check existing code and Git history for exposed secrets
- [ ] Complete the feature migration assessment
- [ ] Write setup documentation

### Phase 1: Secure Chat
- [ ] Integrate Supabase authentication into the frontend
- [ ] Integrate the database
- [ ] Test RLS owner isolation
- [ ] Connect Gemini through an Edge Function
- [ ] Migrate Chat and conversation history

### Phase 2: Core Features
- [ ] Migrate Notes and add long-term memory
- [ ] Add task history
- [ ] Implement SHIBA CORE

### Phase 3: Reliability
- [ ] Add the Provider Router and free-only safeguards
- [ ] Add the task queue
- [ ] Add one approved fallback provider

### Phase 4: Agents
- [ ] Build agent templates and the Agent Manager
- [ ] Add the approval workflow and audit records

### Phase 5: Unified Android Experience
- [ ] Connect Android to the shared backend
- [ ] Assess migration from Java WebView to Capacitor
- [ ] Migrate if the assessment supports it
- [ ] Verify secure session storage and synchronisation

### Phase 6: Integrations
- [ ] Migrate Fitness
- [ ] Migrate Gmail with the narrowest practical access
- [ ] Migrate YouTube features within API quota

### Phase 7: Expansion
- [ ] Add provider discovery and validation
- [ ] Add semantic memory search
- [ ] Complete a security review

Security and testing apply to every phase.

## Current Project Status

**Stage: Foundation and audit**

| Area | Status |
|------|--------|
| GitHub repository and development branch | Exists |
| Web App | Existing; audit and migration required |
| Android app (Java WebView) | Existing; audit and migration assessment required |
| Chat, Notes, Fitness, Gmail, YouTube | Existing; complete audit required |
| Repository audit | **Partially completed** |
| Supabase project | Created |
| Five PostgreSQL tables | Created |
| RLS and owner-scoped policies | Enabled on all five tables |
| Email and Password authentication settings | Configured |
| Site URL and Redirect URL | Configured |
| Supabase frontend authentication | Not implemented |
| Database integration | Not implemented |
| Edge Functions | Not implemented |
| Server-side AI provider integration | Not implemented |
| SHIBA CORE and Dynamic Agent Manager | Not implemented |
| Provider fallback, discovery and task queue | Not implemented |
| Capacitor migration | Proposed; not started |

## Known Limitations

- **The apps are not connected to Supabase.** Shared accounts, conversations, memory and task history are not yet available through it.
- **Existing features are not fully assessed.** Their reliability, security and ease of migration remain to be confirmed.
- **Free AI usage is limited.** Quotas, models and terms can change or be withdrawn.
- **Responses may be delayed.** Once the queue exists, tasks may wait for an eligible provider.
- **AI output can be wrong.** Important information should be verified.
- **Provider quality varies.** Fallbacks may behave differently from Gemini.
- **Supabase free plans have limits.** Inactive projects may be paused.
- **Edge Functions have execution limits.** Long tasks must be split into smaller steps.
- **Gmail access is restricted.** Some permissions require Google verification, and apps in testing mode may need frequent reauthorisation.
- **Google sign-in can be blocked in WebViews.** Gmail and YouTube authorisation on Android may need a system browser or native flow.
- **Offline AI is not planned** for the initial releases.
- **Distribution may cost money.** Google Play registration requires a fee, which is outside the ₹0 budget.

This project does **not** promise unlimited AI usage or uninterrupted availability.
