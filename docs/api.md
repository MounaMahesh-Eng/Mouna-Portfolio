# API Contracts

Base path: `/api/v1`. JSON responses use UTF-8. FastAPI publishes the OpenAPI document at `/docs` during development.

| Method and path | Response | Notes |
|---|---|---|
| `GET /health` | `{ "status": "ok", "service": "mouna-ai-api" }` | Liveness only. |
| `GET /profile` | Verified owner profile, education, nullable unknown fields | Public data. |
| `GET /skills` | Skill groups mapped to string arrays | No proficiency claims. |
| `GET /projects` | Array of project records | Only confirmed project technologies are listed. |
| `GET /projects/{project_id}` | One project record | Unknown IDs return 404. |
| `POST /contact` | `{ "status": "accepted", "message": "…" }` | Validates fields and honeypot; 5 requests/minute/IP per process. Requires configured Gmail SMTP credentials; 503 on missing configuration or mail failure. |
| `POST /ai/chat` | `{ "answer": string, "sources": string[] }` | Uses verified knowledge docs and a configured OpenAI-compatible provider; 12 requests/minute/IP. Returns 503 without provider credentials. |
| `POST /ml/sentiment` | Typed prediction | Text up to 5000 characters. Returns 503 until a real model runtime is configured. |
| `POST /ml/gesture` | Typed prediction | Expects exactly 21 normalized landmarks. Returns 503 until a real gesture runtime is configured. |
| `POST /ml/image-classification` | Typed label/confidence list | PNG/JPEG/WebP only, 5 MB and 20 MP limits, signature and decoder validation. Upload is not persisted. Returns 503 until a real model runtime is configured. |
| `POST /search` | `{ "results": [{ "project": Project, "score": number, "explanation": string, "method": "semantic" | "keyword" }] }` | 30 requests/minute/IP. Uses pgvector and a configured 384-dimensional embeddings endpoint when populated; otherwise keyword fallback. |

ML routes are implemented with typed input validation and honest 503 responses until a real model runtime is configured. Semantic search has a tested keyword fallback; the pgvector path is implemented but needs PostgreSQL, an embeddings endpoint, and populated vectors before it can be verified.

## CORS

`CORS_ORIGINS` is a comma-separated exact-origin allowlist. Credentials are disabled. Only GET and POST methods and the Content-Type request header are allowed.

## Contact request

The request body is `{ "name": string, "email": string, "subject": string, "message": string, "website": string }`. `website` is a hidden honeypot and must be empty. Limits: name 2–100, email 5–254, subject 3–160, message 10–5000 characters. Email addresses must be ASCII dot-atom addresses. The backend sends a plain-text Gmail notification to the configured recipient with the visitor's address as Reply-To. Success means Gmail accepted the message, not that it reached the inbox. When `DATABASE_URL` is set, it attempts a parameterized insert into `contact_messages` after email acceptance; storage failures are logged without asking the visitor to retry an already accepted email. SMTP failures return a sanitized 503 response. The in-memory rate limit is per process; production deployments with multiple workers need shared rate limiting at the edge.

## Assistant request

Body: `{ "message": string, "history": [{ "role": "user" | "assistant", "content": string }] }`. Current message is limited to 1000 characters; history contains up to 10 entries of 2000 characters each. Assistant turns supplied by the browser are discarded before sending the prompt to the provider. Only visitor turns and retrieved verified documents are used.
