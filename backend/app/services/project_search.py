import logging
import re

import httpx
import psycopg

from app.core.config import settings
from app.data.profile import PROJECTS
from app.schemas.api import SearchResult

logger = logging.getLogger(__name__)
TOKEN_RE = re.compile(r"[a-z0-9]+", re.IGNORECASE)
SEARCH_TERMS = {
    "gesture-home-automation": {"accessibility", "mobility", "gesture", "gestures", "home", "automation", "appliance", "limited"},
    "bmw-website-clone": {"frontend", "web", "website", "automotive", "html", "css"},
    "netflix-website-clone": {"frontend", "web", "website", "streaming", "html", "css"},
}


def _semantic_results(query: str) -> list[SearchResult]:
    if not (settings.database_url and settings.embedding_model and settings.llm_api_key):
        return []
    try:
        with httpx.Client(timeout=httpx.Timeout(12.0), follow_redirects=False) as client:
            response = client.post(
                f"{settings.llm_base_url.rstrip('/')}/embeddings",
                headers={"Authorization": f"Bearer {settings.llm_api_key}"},
                json={"model": settings.embedding_model, "input": query},
            )
            response.raise_for_status()
            vector = response.json()["data"][0]["embedding"]
        if not isinstance(vector, list) or len(vector) != 384 or any(not isinstance(value, (int, float)) for value in vector):
            return []
        vector_literal = "[" + ",".join(str(float(value)) for value in vector) + "]"
        with psycopg.connect(settings.database_url, connect_timeout=5) as connection:
            rows = connection.execute(
                """SELECT p.id, 1 - (e.embedding <=> %s::vector) AS score
                   FROM projects AS p JOIN project_embeddings AS e ON e.project_id = p.id
                   ORDER BY e.embedding <=> %s::vector LIMIT 5""",
                (vector_literal, vector_literal),
            ).fetchall()
        output: list[SearchResult] = []
        for project_id, score in rows:
            project = next((item for item in PROJECTS if item["id"] == project_id), None)
            if project is not None:
                output.append(SearchResult(project=project, score=max(0, min(1, float(score))), explanation="Vector similarity against the stored project description.", method="semantic"))
        return output
    except (httpx.HTTPError, psycopg.Error, KeyError, IndexError, TypeError, ValueError) as error:
        logger.info("Semantic project retrieval unavailable (%s)", type(error).__name__)
        return []


def _keyword_results(query: str) -> list[SearchResult]:
    terms = {term.lower() for term in TOKEN_RE.findall(query) if len(term) > 1}
    results: list[SearchResult] = []
    for project in PROJECTS:
        searchable = " ".join([
            str(project["name"]), str(project["description"]), str(project["category"]),
            " ".join(str(item) for item in project["technologies"]),
            " ".join(SEARCH_TERMS.get(str(project["id"]), set())),
        ]).lower()
        matched = sorted(term for term in terms if term in searchable)
        if not matched:
            continue
        score = min(1.0, len(matched) / max(1, len(terms)))
        explanation = "Matches project details: " + ", ".join(matched[:5]) + "."
        results.append(SearchResult(project=project, score=score, explanation=explanation, method="keyword"))
    results.sort(key=lambda item: (-item.score, str(item.project.id)))
    return results[:5]


def search_projects(query: str) -> list[SearchResult]:
    semantic = _semantic_results(query)
    return semantic or _keyword_results(query)
