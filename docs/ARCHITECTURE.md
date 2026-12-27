# MOUNA.AI Architecture

## System shape

Use a small monorepo with a Next.js App Router frontend and a Python FastAPI backend. Keep the portfolio profile in one backend-owned JSON/config source and publish a matching frontend-safe data shape only as needed for static rendering. The browser calls the backend through `NEXT_PUBLIC_API_BASE_URL`, which is public configuration and must contain no credentials.

```text
Browser (Next.js / TypeScript)
  ├─ Portfolio sections and progressive-enhancement visuals
  ├─ Assistant, search, contact and ML interfaces
  └─ HTTPS JSON requests
       ↓ exact CORS allowlist, schema validation, request limits
FastAPI
  ├─ Profile / skills / projects / contact API
  ├─ Retrieval and provider adapter (only when configured)
  ├─ ML adapters (only when models are installed/configured)
  └─ PostgreSQL adapter (optional; static verified content remains usable)
       ↓ TLS, least-privilege runtime credentials
PostgreSQL / Supabase (optional deployment dependency)
```

## Boundaries

- Public profile facts are centralized and contain no secrets.
- Contact submissions are untrusted personal data; validate size and format, avoid logging message contents, and rate-limit the endpoint.
- Assistant retrieval currently uses bounded keyword matching over verified markdown knowledge documents. Assistant answers must be grounded in that knowledge base. Without a configured OpenAI-compatible LLM, return an explicit unavailable response rather than a generated imitation. pgvector/Sentence Transformer retrieval is not active yet.
- Model endpoints return a typed unavailable response when the required genuine model/runtime is absent. No synthetic predictions are permitted.
- File upload inference accepts a narrow image allowlist, enforces byte limits, validates actual image decoding, and does not persist uploads.
- CORS uses exact configured origins; production deployment must use HTTPS and secret storage outside the client bundle.

## API contract overview

The stable prefix is `/api/v1`:

- `GET /health`
- `GET /profile`, `GET /skills`, `GET /projects`, `GET /projects/{project_id}`
- `POST /ai/chat`, `POST /search`
- `POST /ml/sentiment`, `POST /ml/gesture`, `POST /ml/image-classification`
- `POST /contact`

Detailed request and response contracts are maintained in `docs/api.md` as implementation proceeds.

## Data model

The deployable PostgreSQL schema will include profile, education, skills, projects, project embeddings, knowledge documents, and contact messages. `pgvector` is optional for hosted semantic retrieval; local keyword search remains available without it. Profile seed values must match confirmed information in `backend/app/data/profile.json`.

## Reliability and performance

The 3D visual is client-only and dynamically loaded. The page remains usable if WebGL or JavaScript is unavailable. Respect reduced motion and use a static visual fallback. ML and external LLM calls have bounded request sizes and timeouts; errors returned to clients are generic and do not expose stack traces or configuration values.
