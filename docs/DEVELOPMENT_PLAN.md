# MOUNA.AI Development Plan

## Workspace findings

- The workspace was empty at kickoff; there was no existing application or Git repository to preserve.
- Node.js 24.24.0, npm 11.21.3, pnpm 10.17.1, Python 3.12.10, pip 25.0, Git, and Docker CLI are available.
- No app dependencies, uv, psql, or database credentials are present. Python framework/model packages are absent. Registry access failed from the workspace because DNS/network access to npm is unavailable. Docker daemon status is unknown.
- The user supplied confirmed profile and project facts, including LinkedIn, a profile photo, and a résumé. Unknown graduation dates, achievements, and research publications remain unset.

## Architecture and delivery sequence

1. Stage 0: establish architecture, stack, ownership, contracts, and acceptance checks.
2. Stage 1: initialize the monorepo, frontend, backend, environment templates, and startup docs; verify both start.
3. Stage 2: build a responsive design system and shared layout.
4. Stage 3: add an optional, lazy-loaded neural visual with reduced-motion and low-capability fallbacks.
5. Stage 4: complete portfolio sections, project details, themes, and navigation.
6. Stage 5: provide typed FastAPI profile/project/contact APIs and database schema/seeds.
7. Stage 6: implement verified-data assistant retrieval with an explicit unavailable state when no LLM is configured.
8. Stage 7: implement only real, locally available ML inference; unconfigured models report unavailable.
9. Stage 8: add semantic search when an embedding provider/database is configured, with a real keyword fallback.
10. Stages 9–12: run requested checks, address findings, document security/performance/deployment, and report every unverified item.

Each stage is accepted only after its stated behavior is implemented and its relevant requested checks are executed. External credentials, hosted services, model downloads, and deployment access are not assumed.

## Stage 0 acceptance

- Architecture and technology choices are documented.
- Sequential milestones, file ownership, API contracts, and acceptance criteria are documented.
- Runtime availability and known blockers are recorded.

## Current status

- Stage 0: complete. Audit work was read-only; findings are in this document and the architecture/stack docs.
- Stage 1: complete. Next.js and FastAPI foundation created; typecheck, lint, backend tests, production build, and live API smoke check passed. The standard Turbopack build fails in this host due a worker IPC bind restriction; the reproducible build script uses Webpack.
- Stage 2: complete. Design tokens, responsive cards/actions, sticky nav, reduced-motion behavior, and an accessible persistent dark/light theme switch are implemented; typecheck, lint, and build passed.
- Stage 3: complete. Lazy-loaded R3F neural scene with pointer-driven rotation, reduced-motion and small-screen CSS fallback; typecheck, lint, and production build passed.
- Stage 4: complete. Responsive portfolio sections, active/mobile navigation, project filters, and three generated static case-study routes are implemented. Typecheck, lint, and production build passed.
- Stage 5: complete. Typed profile/skills/project/contact APIs, project detail, PostgreSQL schema/seeds, validation, request size limits, CORS allowlist, rate limiting, and frontend contact form are implemented. Eight backend tests passed at Stage 5; PostgreSQL-backed contact storage remains unconfigured in this workspace.
- Stage 6: implementation complete with provider-dependent verification pending. Verified knowledge documents, retrieval, provider adapter, prompt safeguards, chat UI, unknown-question handling, rate limiting, and explicit no-credential state are implemented. Twelve backend tests pass; no LLM credentials were supplied, so genuine model answers and factual accuracy against a live provider cannot be verified.
- Stage 7: implementation is honest but model acceptance is pending. Typed, rate-limited inference endpoints and upload validation are implemented; the UI makes no predictions. No pretrained model/runtime is configured, so genuine sentiment, gesture, and image inference are not available or claimed.
- Stage 8: complete for keyword fallback; vector path and embedding generator are implemented but await credentials, PostgreSQL, and stored 384-dimensional embeddings. Twenty backend tests pass, including keyword relevance; frontend typecheck, lint, and production build pass.
- Stage 9: complete for configured local behavior. Five frontend unit tests, 20 backend tests, and five Playwright flows pass. The browser suite includes an Axe scan and checks the CSP and `nosniff` response headers. Production build, typecheck, and lint pass.
- Stage 10: local hardening and documentation complete. CSP and standard browser security headers, request validation/limits, exact-origin CORS, honeypot, per-process rate limits, provider timeouts, upload validation, and honest unavailable states are implemented. See `docs/SECURITY_REPORT.md` for residual risks.
- Stage 11: deployment preparation documented; no deployment was performed because no domain, cloud target, production secrets, or database were supplied.
- Stage 12: final local acceptance recorded in `docs/testing.md`; external-service acceptance remains pending.
- External deployment and credential-dependent services: not configured. Contact persistence, live LLM responses, vector search, and real ML inference cannot be accepted until their dependencies are supplied and exercised.
