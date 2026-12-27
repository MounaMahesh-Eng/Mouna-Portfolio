import re
from dataclasses import dataclass
from pathlib import Path

KNOWLEDGE_ROOT = Path(__file__).resolve().parents[3] / "knowledge_base"
TOKEN_RE = re.compile(r"[a-z0-9]+", re.IGNORECASE)
STOP_WORDS = {"what", "when", "where", "which", "who", "whom", "whose", "why", "how", "her", "his", "they", "their", "does", "did", "have", "has", "the", "and", "for", "about", "with", "from", "this", "that", "are", "was", "were", "you", "your"}


@dataclass(frozen=True)
class KnowledgeDocument:
    title: str
    text: str
    source: str


def load_documents() -> list[KnowledgeDocument]:
    documents: list[KnowledgeDocument] = []
    if not KNOWLEDGE_ROOT.exists():
        return documents
    for path in sorted(KNOWLEDGE_ROOT.glob("*.md")):
        text = path.read_text(encoding="utf-8")
        title = text.splitlines()[0].removeprefix("# ").strip() if text else path.stem
        documents.append(KnowledgeDocument(title=title, text=text, source=path.name))
    return documents


def retrieve(query: str, limit: int = 3) -> list[KnowledgeDocument]:
    query_terms = {term.lower() for term in TOKEN_RE.findall(query) if len(term) > 2 and term.lower() not in STOP_WORDS}
    ranked: list[tuple[int, KnowledgeDocument]] = []
    for document in load_documents():
        text_terms = {term.lower() for term in TOKEN_RE.findall(document.text) if len(term) > 2}
        score = len(query_terms & text_terms)
        if score:
            ranked.append((score, document))
    ranked.sort(key=lambda item: (-item[0], item[1].source))
    return [document for _, document in ranked[:limit]]
