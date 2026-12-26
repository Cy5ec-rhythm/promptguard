"""Entry point of the PromptGuard backend."""

from fastapi import FastAPI

from app.api.routes import health

app = FastAPI(
    title="PromptGuard API",
    description="Security testing for LLM applications.",
    version="0.1.0",
)

app.include_router(health.router, prefix="/api")
