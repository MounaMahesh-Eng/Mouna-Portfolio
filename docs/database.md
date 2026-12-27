# Database Setup

The app can serve verified public profile, skills, and projects without PostgreSQL. Contact email uses Gmail SMTP and does not require PostgreSQL; optional contact message persistence and vector features need PostgreSQL.

1. Provision PostgreSQL with the `vector` extension available.
2. Create an app-specific database role with only required schema/table privileges. Use a verified TLS connection in hosted environments (`sslmode=verify-full` with trusted CA configuration when supported).
3. Apply `backend/database/schema.sql`, then `backend/database/seed.sql` using the provider SQL console or `psql -f`.
4. Set `DATABASE_URL` in the backend runtime secret store. Never expose it to the browser or commit it.
5. After configuring Gmail SMTP, submit a test contact message and confirm the email arrives. When PostgreSQL is configured, a database copy is attempted after email acceptance; remove test records after validation.

`project_embeddings` and `knowledge_documents` use 384-dimensional vectors intended for the configured embedding model. Set `EMBEDDING_MODEL`, `LLM_API_KEY`, and `LLM_BASE_URL`, then run `cd backend && .venv/bin/python scripts/embed_projects.py`. The configured endpoint must support the OpenAI-compatible embeddings response and return 384 dimensions. No embeddings are seeded; until this script has been run successfully, search uses its keyword fallback.

Contact messages include names, email addresses, subjects, and message bodies. Restrict database access, avoid logging contents, define retention/deletion practices before production, and encrypt backups.
