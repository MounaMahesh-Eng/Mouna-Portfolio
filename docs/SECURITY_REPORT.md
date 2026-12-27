# Security Review

## Scope and outcome

This review covers the local portfolio implementation and its documented configuration. It is not a hosted penetration test or a dependency vulnerability scan. The application has no production deployment or credentials in this workspace.

## Findings

| Severity | Location | Status | Action and residual risk |
|---|---|---|---|
| Medium | `frontend/next.config.ts` | Addressed for local app | Adds CSP, `nosniff`, referrer, framing, permissions, and production HSTS headers. CSP allows inline scripts for Next.js operation; development additionally allows `unsafe-eval`. Move to nonce-based scripts if the framework setup supports it before relaxing CSP further. Production headers were verified from the built local server. The default API origin is loopback; set `NEXT_PUBLIC_API_BASE_URL` to the deployed HTTPS API **at build time** so the production CSP permits the real API. |
| Medium | `backend/app/core/rate_limit.py` and contact/chat/search/ML routes | Partially addressed | Request throttling is in-memory and per process. It reduces abuse on a single process but can be bypassed across workers/restarts. Use a shared rate-limit store or enforce equivalent limits at the production edge before exposing multiple instances. |
| Medium | `backend/app/api/routes.py`, `backend/app/schemas/api.py` | Addressed for application validation | Strict schemas, bounded input, honeypot validation, exact-origin CORS, body-size limits, and parameterized SQL are used. Contact persistence is unavailable until PostgreSQL is provisioned; production database TLS, role privileges, retention, and deletion procedures remain operator tasks. |
| Medium | `backend/app/rag/provider.py`, `backend/app/rag/retrieval.py` | Addressed with external-service caveat | Provider calls require HTTPS outside development, use timeouts, disable redirects, filter browser-supplied assistant turns, and use verified local knowledge with a fixed unknown response. Live provider behavior and its data handling were not tested because no credentials/provider were configured. |
| Low | Image inference endpoint and upload validation | Addressed for current no-model behavior | MIME allowlist, signatures, Pillow decoding, 5 MB and 20 MP limits are checked; uploads are not persisted. The endpoint returns unavailable until a real inference runtime is configured. |
| Low | `frontend/src/components/three/*` | Accepted dependency warning | Browser tests reported a deprecated `THREE.Clock` warning from the Three.js scene dependency stack. It did not block flows. Update the scene/dependency API when compatible. |

## Verification

- 20 backend tests passed, including validation, unavailable-service, upload, size-limit, and search behaviors.
- Five Playwright tests passed, including an Axe accessibility scan and CSP/`nosniff` header checks. A built production server returned CSP, HSTS, `nosniff`, referrer, frame, and permissions headers as configured.
- Frontend typecheck, lint, and production build passed.
- No production deployment, external security scan, or penetration test was performed.

## Required before production exposure

- Configure TLS, secrets, exact `CORS_ORIGINS`, database least-privilege credentials, backups, and contact-data retention/deletion.
- Replace per-process throttling with a shared or edge-enforced limit for multi-instance deployment.
- Verify provider privacy/settings and live model behavior; add actual ML models only with documented provenance and validation.
- Run dependency and hosted security scans against the exact deployment build.
