from typing import Literal

from pydantic import BaseModel, ConfigDict, Field, field_validator


class StrictModel(BaseModel):
    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)


class EducationItem(StrictModel):
    degree: str
    institution: str
    status: str
    year: int | None


class ProfileResponse(StrictModel):
    name: str
    headline: str
    email: str
    github: str
    linkedin: str | None
    graduation_year: int | None
    education: list[EducationItem]


class SkillsResponse(StrictModel):
    programming: list[str]
    frontend: list[str]
    database: list[str]
    interests: list[str]


class ProjectResponse(StrictModel):
    id: str
    name: str
    description: str
    technologies: list[str]
    category: str
    github: str | None
    demo: str | None


class ContactRequest(StrictModel):
    name: str = Field(min_length=2, max_length=100)
    email: str = Field(min_length=5, max_length=254)
    subject: str = Field(min_length=3, max_length=160)
    message: str = Field(min_length=10, max_length=5000)
    website: str = Field(default="", max_length=200)

    @field_validator("email")
    @classmethod
    def validate_email(cls, value: str) -> str:
        import re

        if not re.fullmatch(r"[^\s@]+@[^\s@]+\.[^\s@]{2,}", value):
            raise ValueError("Enter a valid email address")
        return value


class ContactResponse(StrictModel):
    status: str
    message: str


class ChatMessage(StrictModel):
    role: Literal["user", "assistant"]
    content: str = Field(min_length=1, max_length=2000)


class ChatRequest(StrictModel):
    message: str = Field(min_length=1, max_length=1000)
    history: list[ChatMessage] = Field(default_factory=list, max_length=10)


class ChatResponse(StrictModel):
    answer: str
    sources: list[str]


class SentimentRequest(StrictModel):
    text: str = Field(min_length=1, max_length=5000)


class GestureLandmark(StrictModel):
    x: float = Field(ge=0, le=1)
    y: float = Field(ge=0, le=1)
    z: float = Field(ge=-2, le=2)


class GestureRequest(StrictModel):
    landmarks: list[GestureLandmark] = Field(min_length=21, max_length=21)


class PredictionResponse(StrictModel):
    label: str
    confidence: float = Field(ge=0, le=1)
    model: str


class ClassificationLabel(StrictModel):
    label: str
    confidence: float = Field(ge=0, le=1)


class ImageClassificationResponse(StrictModel):
    labels: list[ClassificationLabel]
    model: str


class SearchRequest(StrictModel):
    query: str = Field(min_length=2, max_length=500)


class SearchResult(StrictModel):
    project: ProjectResponse
    score: float = Field(ge=0, le=1)
    explanation: str
    method: Literal["semantic", "keyword"]


class SearchResponse(StrictModel):
    results: list[SearchResult]
