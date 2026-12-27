import os
from dataclasses import dataclass


def _csv_env(name: str, default: str) -> tuple[str, ...]:
    return tuple(item.strip() for item in os.getenv(name, default).split(",") if item.strip())


@dataclass(frozen=True)
class Settings:
    environment: str = os.getenv("ENVIRONMENT", "development")
    cors_origins: tuple[str, ...] = _csv_env(
        "CORS_ORIGINS", "http://localhost:3000,http://127.0.0.1:3000"
    )
    database_url: str | None = os.getenv("DATABASE_URL") or None
    gmail_address: str | None = os.getenv("GMAIL_ADDRESS") or None
    gmail_app_password: str | None = os.getenv("GMAIL_APP_PASSWORD") or None
    contact_recipient_email: str | None = os.getenv("CONTACT_RECIPIENT_EMAIL") or None
    llm_provider: str | None = os.getenv("LLM_PROVIDER") or None
    llm_api_key: str | None = os.getenv("LLM_API_KEY") or None
    llm_base_url: str = os.getenv("LLM_BASE_URL", "https://api.openai.com/v1")
    llm_model: str = os.getenv("LLM_MODEL", "gpt-4.1-mini")
    sentiment_model: str | None = os.getenv("SENTIMENT_MODEL") or None
    gesture_model: str | None = os.getenv("GESTURE_MODEL") or None
    image_model: str | None = os.getenv("IMAGE_MODEL") or None
    embedding_model: str | None = os.getenv("EMBEDDING_MODEL") or None


settings = Settings()
