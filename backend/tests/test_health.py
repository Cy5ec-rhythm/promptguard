"""Tests for the health check endpoint."""

from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_health_returns_ok():
    response = client.get("/api/health")

    assert response.status_code == 200
    assert response.json() == {"status": "ok", "service": "promptguard-api"}


def test_health_rejects_post():
    response = client.post("/api/health")

    assert response.status_code == 405
