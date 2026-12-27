import logging
from io import BytesIO

import psycopg
from fastapi import APIRouter, File, HTTPException, Request, UploadFile, status
from PIL import Image, UnidentifiedImageError

from app.core.config import settings
from app.core.rate_limit import rate_limiter
from app.data.profile import PROFILE, PROJECTS, SKILLS
from app.rag.provider import ProviderUnavailable, generate_answer
from app.rag.retrieval import retrieve
from app.schemas.api import ChatRequest, ChatResponse, ContactRequest, ContactResponse, GestureRequest, ImageClassificationResponse, PredictionResponse, ProfileResponse, ProjectResponse, SearchRequest, SearchResponse, SentimentRequest, SkillsResponse
from app.services.contact_mail import ContactMailUnavailable, send_contact_email, valid_mailbox
from app.services.project_search import search_projects

router = APIRouter()
logger = logging.getLogger(__name__)


@router.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok", "service": "mouna-ai-api"}


@router.get("/profile", response_model=ProfileResponse)
def profile() -> dict[str, object]:
    return PROFILE


@router.get("/skills", response_model=SkillsResponse)
def skills() -> dict[str, list[str]]:
    return SKILLS


@router.get("/projects", response_model=list[ProjectResponse])
def projects() -> list[dict[str, object]]:
    return PROJECTS


@router.post("/ai/chat", response_model=ChatResponse)
def ai_chat(payload: ChatRequest, request: Request) -> ChatResponse:
    client_host = request.client.host if request.client else "unknown"
    if not rate_limiter.allow(f"chat:{client_host}", limit=12, window_seconds=60):
        raise HTTPException(status_code=status.HTTP_429_TOO_MANY_REQUESTS, detail="Please wait before asking another question")
    documents = retrieve(payload.message)
    if not documents:
        return ChatResponse(answer="I don't have verified portfolio information about that yet.", sources=[])
    context = "\n\n".join(f"[{document.title}]\n{document.text}" for document in documents)[:8000]
    # Only prior visitor messages are trusted as conversation input; browser-supplied
    # assistant turns could otherwise impersonate or alter the system guidance.
    history = [{"role": "user", "content": item.content} for item in payload.history if item.role == "user"]
    try:
        answer = generate_answer(payload.message, history, context)
    except ProviderUnavailable as error:
        logger.info("AI chat unavailable: %s", str(error))
        raise HTTPException(status_code=status.HTTP_503_SERVICE_UNAVAILABLE, detail=str(error)) from error
    return ChatResponse(answer=answer, sources=[document.title for document in documents])


@router.post("/search", response_model=SearchResponse)
def project_search(payload: SearchRequest, request: Request) -> SearchResponse:
    client_host = request.client.host if request.client else "unknown"
    if not rate_limiter.allow(f"search:{client_host}", limit=30, window_seconds=60):
        raise HTTPException(status_code=status.HTTP_429_TOO_MANY_REQUESTS, detail="Please wait before searching again")
    return SearchResponse(results=search_projects(payload.query))


@router.post("/ml/sentiment", response_model=PredictionResponse)
def sentiment(payload: SentimentRequest, request: Request) -> dict[str, str]:
    client_host = request.client.host if request.client else "unknown"
    if not rate_limiter.allow(f"sentiment:{client_host}", limit=10, window_seconds=60):
        raise HTTPException(status_code=status.HTTP_429_TOO_MANY_REQUESTS, detail="Please wait before another inference request")
    if not settings.sentiment_model:
        raise HTTPException(status_code=status.HTTP_503_SERVICE_UNAVAILABLE, detail="Sentiment model is not configured")
    raise HTTPException(status_code=status.HTTP_503_SERVICE_UNAVAILABLE, detail="Configured sentiment model runtime is not installed")


@router.post("/ml/gesture", response_model=PredictionResponse)
def gesture(payload: GestureRequest, request: Request) -> dict[str, str]:
    client_host = request.client.host if request.client else "unknown"
    if not rate_limiter.allow(f"gesture:{client_host}", limit=20, window_seconds=60):
        raise HTTPException(status_code=status.HTTP_429_TOO_MANY_REQUESTS, detail="Please wait before another inference request")
    if not settings.gesture_model:
        raise HTTPException(status_code=status.HTTP_503_SERVICE_UNAVAILABLE, detail="Gesture model is not configured")
    raise HTTPException(status_code=status.HTTP_503_SERVICE_UNAVAILABLE, detail="Configured gesture model runtime is not installed")


@router.post("/ml/image-classification", response_model=ImageClassificationResponse)
async def image_classification(request: Request, image: UploadFile = File(...)) -> dict[str, str]:
    client_host = request.client.host if request.client else "unknown"
    if not rate_limiter.allow(f"image:{client_host}", limit=5, window_seconds=60):
        raise HTTPException(status_code=status.HTTP_429_TOO_MANY_REQUESTS, detail="Please wait before another inference request")
    if image.content_type not in {"image/jpeg", "image/png", "image/webp"}:
        raise HTTPException(status_code=status.HTTP_415_UNSUPPORTED_MEDIA_TYPE, detail="Upload a PNG, JPEG, or WebP image")
    contents = await image.read(5 * 1024 * 1024 + 1)
    if len(contents) > 5 * 1024 * 1024:
        raise HTTPException(status_code=status.HTTP_413_CONTENT_TOO_LARGE, detail="Image exceeds the 5 MB limit")
    signatures = (contents.startswith(b"\x89PNG\r\n\x1a\n"), contents.startswith(b"\xff\xd8\xff"), contents.startswith(b"RIFF") and contents[8:12] == b"WEBP")
    if not any(signatures):
        raise HTTPException(status_code=status.HTTP_415_UNSUPPORTED_MEDIA_TYPE, detail="Image content does not match an allowed format")
    try:
        with Image.open(BytesIO(contents)) as decoded:
            if decoded.format not in {"PNG", "JPEG", "WEBP"} or decoded.width * decoded.height > 20_000_000:
                raise HTTPException(status_code=status.HTTP_413_CONTENT_TOO_LARGE, detail="Image dimensions exceed the allowed limit")
            decoded.verify()
    except (UnidentifiedImageError, OSError, Image.DecompressionBombError, SyntaxError, ValueError) as error:
        raise HTTPException(status_code=status.HTTP_415_UNSUPPORTED_MEDIA_TYPE, detail="Image could not be safely decoded") from error
    if not settings.image_model:
        raise HTTPException(status_code=status.HTTP_503_SERVICE_UNAVAILABLE, detail="Image classification model is not configured")
    raise HTTPException(status_code=status.HTTP_503_SERVICE_UNAVAILABLE, detail="Configured image model runtime is not installed")


@router.get("/projects/{project_id}", response_model=ProjectResponse)
def project_detail(project_id: str) -> dict[str, object]:
    for project in PROJECTS:
        if project["id"] == project_id:
            return project
    raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Project not found")


@router.post("/contact", response_model=ContactResponse, status_code=status.HTTP_201_CREATED)
def contact(payload: ContactRequest, request: Request) -> ContactResponse:
    client_host = request.client.host if request.client else "unknown"
    if not rate_limiter.allow(f"contact:{client_host}", limit=5, window_seconds=60):
        raise HTTPException(status_code=status.HTTP_429_TOO_MANY_REQUESTS, detail="Please wait before sending another message")
    if payload.website:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid submission")
    if not valid_mailbox(payload.email):
        raise HTTPException(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, detail="Enter a valid email address")
    if not settings.gmail_address or not settings.gmail_app_password:
        raise HTTPException(status_code=status.HTTP_503_SERVICE_UNAVAILABLE, detail="Contact delivery is not configured yet")
    try:
        send_contact_email(payload, settings.gmail_address, settings.gmail_app_password, settings.contact_recipient_email or str(PROFILE["email"]))
    except ContactMailUnavailable as error:
        logger.error("Contact email submission failed")
        raise HTTPException(status_code=status.HTTP_503_SERVICE_UNAVAILABLE, detail="Contact delivery is temporarily unavailable") from error
    # Email acceptance is the primary result. Store a copy when a database is
    # configured, but never tell a visitor to retry an email already accepted.
    if settings.database_url:
        try:
            with psycopg.connect(settings.database_url, connect_timeout=5) as connection:
                connection.execute(
                    "INSERT INTO contact_messages (name, email, subject, message) VALUES (%s, %s, %s, %s)",
                    (payload.name, payload.email, payload.subject, payload.message),
                )
        except psycopg.Error as error:
            logger.error("Contact message storage failed (%s)", type(error).__name__)
    return ContactResponse(status="accepted", message="Thank you. Your message has been sent.")
