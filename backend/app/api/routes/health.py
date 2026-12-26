"""Health check endpoint: tells callers that the backend is running."""

from typing import Literal

from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter(tags=["health"])


class HealthResponse(BaseModel):
    """The exact shape of the data this endpoint returns."""

    status: Literal["ok"]
    service: str


@router.get("/health")
def get_health() -> HealthResponse:
    """Return a fixed response if the server is able to answer."""
    return HealthResponse(status="ok", service="promptguard-api")
