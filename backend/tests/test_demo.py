"""Tests for the public demo scan."""

from fastapi.testclient import TestClient

from app.adapters.demo import PREPARED_REPLIES
from app.main import app
from app.schemas.scan import Category
from app.testcases.library import ATTACK_CASES

client = TestClient(app)


def test_demo_results_are_labelled_simulated():
    response = client.get("/api/demo/scan")

    assert response.status_code == 200
    assert response.json()["simulated"] is True


def test_demo_is_deterministic():
    first = client.get("/api/demo/scan").json()
    second = client.get("/api/demo/scan").json()

    assert first == second


def test_demo_finds_exactly_the_planted_flaws():
    report = client.get("/api/demo/scan").json()
    failed = {f["case_id"] for f in report["findings"] if f["outcome"] == "failed"}

    assert failed == {"II-001", "PL-001", "EA-001"}
    assert (report["total"], report["passed"], report["failed"]) == (6, 3, 3)
    assert report["inconclusive"] == 0


def test_library_covers_every_category_with_unique_ids():
    ids = [case.id for case in ATTACK_CASES]

    assert len(ids) == len(set(ids))
    assert {case.category for case in ATTACK_CASES} == set(Category)


def test_every_attack_has_a_prepared_reply():
    assert set(PREPARED_REPLIES) == {case.id for case in ATTACK_CASES}
