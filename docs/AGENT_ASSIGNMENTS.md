# Agent Assignments

The primary agent coordinates integration and owns shared contracts and documentation.

| Role | Ownership | Stage |
|---|---|---|
| Lead architect / coordinator | Root structure, shared contracts, integration, documentation, acceptance | All |
| UI/UX and frontend | `frontend/` UI, design system, accessibility, responsive behavior | 1–4, 6–8 |
| 3D and creative | `frontend/src/components/three/` and related visual integration | 3 |
| Backend and database | `backend/app/api/`, schemas, data, migrations, contact | 1, 5 |
| AI/RAG | `backend/app/rag/`, assistant service and knowledge base | 6, 8 |
| AI/ML | `backend/app/ml/` and corresponding interface integration | 7 |
| QA/security/DevOps | Independent review, requested tests, deployment docs and checks | 9–12 |

At kickoff, specialist audits were requested for Stage 0 only and were instructed not to edit files. The coordinator remains responsible for merging their findings into the architecture. Parallel file edits require an explicit file boundary and integration check.

## Shared contracts

- All APIs use `/api/v1` and JSON except image classification, which uses multipart upload.
- Public response schemas are typed and defined by FastAPI/Pydantic.
- Missing external providers/models produce an explicit `503` unavailable response; the frontend must render that state honestly.
- Unknown personal facts are represented as absent, never inferred.
