"""Tests for which websites may read our API responses."""

import pytest
from fastapi.testclient import TestClient

from app.core.config import parse_origins
from app.main import app

client = TestClient(app)


def test_our_frontend_is_allowed():
    origin = "http://localhost:5173"
    response = client.get("/api/health", headers={"Origin": origin})

    assert response.headers["access-control-allow-origin"] == origin


def test_other_sites_are_not_allowed():
    response = client.get("/api/health", headers={"Origin": "https://evil.example"})

    assert "access-control-allow-origin" not in response.headers


def test_origins_are_cleaned():
    result = parse_origins("https://a.com/, https://b.com")

    assert result == ["https://a.com", "https://b.com"]


def test_wildcard_is_rejected():
    with pytest.raises(ValueError):
        parse_origins("*")
