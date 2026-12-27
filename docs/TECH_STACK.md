# Technology Stack

## Selected baseline

- Frontend: Next.js App Router, React, TypeScript strict mode, Tailwind CSS, Motion for React, Lucide React.
- 3D: Three.js, React Three Fiber, and Drei in a dynamic client-only chunk; avoid loading 3D on the critical path. The Next production build uses Webpack because this host blocks Turbopack worker IPC.
- Backend: Python 3.12, FastAPI, Pydantic, Uvicorn, pytest, HTTPX.
- Database: PostgreSQL/Supabase with SQL migrations and optional `pgvector`; local execution should not require Supabase credentials.
- AI: provider adapter and verified local knowledge retrieval. Hugging Face/Sentence Transformers and ML libraries are optional dependencies because model downloads and native packages may be unavailable in this workspace.
- Hosting: Vercel frontend and a Python-compatible host such as Render, with managed PostgreSQL when configured.

## Dependency policy

Use exact versions and committed lockfiles once package installation is available. Keep optional ML packages out of the default web runtime to keep startup and install costs manageable. Do not silently substitute mock model outputs for real inference.

## Environment variables

Only variables used by the implementation should be added. Expected initial values include public `NEXT_PUBLIC_API_BASE_URL` and backend `CORS_ORIGINS`, `DATABASE_URL`, `LLM_PROVIDER`, `LLM_API_KEY`, and model settings as applicable. Privileged values must never use a `NEXT_PUBLIC_` prefix.
