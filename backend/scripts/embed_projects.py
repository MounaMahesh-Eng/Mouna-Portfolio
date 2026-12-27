"""Generate pgvector rows using an OpenAI-compatible embeddings endpoint."""

import httpx
import psycopg

from app.core.config import settings
from app.data.profile import PROJECTS


def main() -> None:
    if not (settings.database_url and settings.embedding_model and settings.llm_api_key):
        raise SystemExit("Set DATABASE_URL, EMBEDDING_MODEL, and LLM_API_KEY before generating project embeddings.")
    with httpx.Client(timeout=httpx.Timeout(20.0), follow_redirects=False) as client:
        with psycopg.connect(settings.database_url, connect_timeout=5) as connection:
            for project in PROJECTS:
                text = f"{project['name']}\n{project['description']}\n{project['category']}\n{' '.join(project['technologies'])}"
                response = client.post(
                    f"{settings.llm_base_url.rstrip('/')}/embeddings",
                    headers={"Authorization": f"Bearer {settings.llm_api_key}"},
                    json={"model": settings.embedding_model, "input": text, "dimensions": 384},
                )
                response.raise_for_status()
                vector = response.json()["data"][0]["embedding"]
                if not isinstance(vector, list) or len(vector) != 384:
                    raise RuntimeError("The selected embedding model must return 384 dimensions.")
                vector_literal = "[" + ",".join(str(float(value)) for value in vector) + "]"
                connection.execute(
                    """INSERT INTO project_embeddings (project_id, embedding, model)
                       VALUES (%s, %s::vector, %s)
                       ON CONFLICT (project_id) DO UPDATE SET embedding = EXCLUDED.embedding,
                           model = EXCLUDED.model, updated_at = now()""",
                    (project["id"], vector_literal, settings.embedding_model),
                )


if __name__ == "__main__":
    main()
