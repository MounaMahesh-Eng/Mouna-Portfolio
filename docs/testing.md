# Testing

## Stage 1 checks

- `pnpm typecheck` — passed.
- `pnpm lint` — passed with no warnings after config cleanup.
- `pnpm build` — passed using Next.js Webpack builder. Turbopack currently fails in the host while attempting worker IPC binding.
- `cd backend && .venv/bin/python -m pytest` — 4 passed.
- Live local HTTP smoke check — health, profile, and projects returned expected data.
- Stage 2 rerun: frontend typecheck, lint, and Webpack production build passed after the theme switch was added.
- Stage 3 rerun: frontend typecheck, lint, and Webpack production build passed with the lazy-loaded Three.js scene.
- Stage 4: typecheck and lint passed; production build generated the homepage and all three project case-study routes.
- Stage 5: 8 backend API tests passed; frontend typecheck and lint passed. Contact persistence was verified only in the no-database unavailable state; no PostgreSQL service was configured.
- Stage 6: 12 backend API tests passed, including knowledge retrieval, unknown-question behavior, no-provider 503, and filtering client-supplied assistant history. Frontend typecheck, lint, and production build passed. Live model accuracy is unverified because `LLM_API_KEY` was not supplied.
- Stage 7 foundation: 18 backend tests passed, including missing-model responses, malformed image signatures, valid image decoding before unavailable response, landmark validation, and JSON/multipart size limits. Frontend typecheck, lint, and build passed. Genuine ML inference and webcam gesture recognition remain unverified because no model runtime or model files are configured.
- Stage 8: 20 backend tests passed, including keyword fallback ranking and no-match behavior. Frontend typecheck, lint, and production build passed. pgvector retrieval was not exercised because no database, embeddings endpoint, or vectors are configured.
- Final Stage 9 verification: `pnpm test` — 5 tests across 4 files passed; `pnpm typecheck` — passed; `pnpm lint` — passed; `pnpm build` — passed using Webpack and generated the homepage plus three static case-study routes; `pnpm e2e` — 5 Playwright tests passed, including an Axe scan and CSP/`nosniff` header assertions; backend `.venv/bin/python -m pytest` — 20 passed. Pytest reports one upstream Starlette deprecation warning about `httpx` in `TestClient`.
- Browser console showed an upstream Three.js `THREE.Clock` deprecation warning and a failed preload asset message. Neither blocked the tested flows; the neural canvas is decorative and the site remains usable through its fallback.

## Remaining checks

## External verification still required

- PostgreSQL schema application, TLS configuration, and real contact insert/delete lifecycle.
- Live assistant provider behavior and factual review with production-safe credentials.
- pgvector setup, generating and storing vectors, and semantic result quality.
- Genuine ML models/runtime for sentiment, gesture, and image inference.
- Hosted deployment smoke checks, TLS/domain behavior, production secret configuration, backup/retention, and rollback.

These workflows are implemented with explicit unavailable states where possible, but they were not represented as passed because the required services, assets, or credentials are absent.
