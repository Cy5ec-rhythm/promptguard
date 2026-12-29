"""Public demo endpoint. Needs no login and returns simulated results only."""

from fastapi import APIRouter

from app.adapters.demo import DemoAdapter
from app.engine.scanner import run_scan
from app.schemas.scan import ScanReport
from app.testcases.library import ATTACK_CASES

router = APIRouter(prefix="/demo", tags=["demo"])


@router.get("/scan")
async def get_demo_scan() -> ScanReport:
    """Run the sample scan against prepared replies."""
    return await run_scan(DemoAdapter(), ATTACK_CASES)
