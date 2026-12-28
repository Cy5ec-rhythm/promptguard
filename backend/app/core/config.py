"""Settings shared by the whole backend."""

import os

DEFAULT_ORIGINS = "http://localhost:5173"


def parse_origins(value: str) -> list[str]:
    """Turn 'https://a.com, https://b.com' into a clean list of origins."""
    origins = [item.strip().rstrip("/") for item in value.split(",") if item.strip()]

    if "*" in origins:
        raise ValueError("ALLOWED_ORIGINS must list exact sites, not '*'.")

    return origins


ALLOWED_ORIGINS = parse_origins(os.getenv("ALLOWED_ORIGINS", DEFAULT_ORIGINS))
