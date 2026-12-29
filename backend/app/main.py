"""Entry point of the PromptGuard backend."""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes import demo, health
from app.core.config import ALLOWED_ORIGINS

app = FastAPI(
    title="PromptGuard API",
    description="Security testing for LLM applications.",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_methods=["GET"],
)

app.include_router(health.router, prefix="/api")
app.include_router(demo.router, prefix="/api")
