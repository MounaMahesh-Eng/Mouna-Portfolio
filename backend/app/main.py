from fastapi import FastAPI
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from starlette.types import ASGIApp, Message, Receive, Scope, Send

from app.api.routes import router
from app.core.config import settings

app = FastAPI(title="MOUNA.AI API", version="0.1.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)
app.include_router(router, prefix="/api/v1")


class RequestTooLarge(Exception):
    """Raised before an oversized request body reaches an endpoint parser."""


class RequestBodyLimitMiddleware:
    def __init__(self, application: ASGIApp, maximum_body_size: int = 32_768) -> None:
        self.application = application
        self.maximum_body_size = maximum_body_size

    async def __call__(self, scope: Scope, receive: Receive, send: Send) -> None:
        if scope["type"] != "http":
            await self.application(scope, receive, send)
            return
        headers = {key.lower(): value for key, value in scope.get("headers", [])}
        content_type = headers.get(b"content-type", b"").decode("latin-1").lower()
        maximum = 5 * 1024 * 1024 + 65_536 if content_type.startswith("multipart/form-data") else self.maximum_body_size
        content_length = headers.get(b"content-length")
        if content_length and content_length.isdigit() and int(content_length) > maximum:
            response = JSONResponse(status_code=413, content={"detail": "Request body is too large"})
            await response(scope, receive, send)
            return

        received = 0
        response_started = False

        async def limited_receive() -> Message:
            nonlocal received
            message = await receive()
            if message["type"] == "http.request":
                received += len(message.get("body", b""))
                if received > maximum:
                    raise RequestTooLarge
            return message

        async def tracked_send(message: Message) -> None:
            nonlocal response_started
            if message["type"] == "http.response.start":
                response_started = True
            await send(message)

        try:
            await self.application(scope, limited_receive, tracked_send)
        except RequestTooLarge:
            if response_started:
                raise
            response = JSONResponse(status_code=413, content={"detail": "Request body is too large"})
            await response(scope, receive, send)


app.add_middleware(RequestBodyLimitMiddleware)
