"""Runs every attack against a target and builds the report."""

from collections import Counter
from collections.abc import Sequence
from typing import Protocol

from app.evaluation.evaluator import evaluate
from app.schemas.scan import AttackCase, ModelReply, Outcome, ScanReport


class ModelAdapter(Protocol):
    """What the engine needs from any adapter, demo or live."""

    target: str
    simulated: bool

    async def send(self, case: AttackCase) -> ModelReply: ...


async def run_scan(adapter: ModelAdapter, cases: Sequence[AttackCase]) -> ScanReport:
    findings = []
    for case in cases:
        reply = await adapter.send(case)
        findings.append(evaluate(case, reply))

    counts = Counter(finding.outcome for finding in findings)

    return ScanReport(
        simulated=adapter.simulated,
        target=adapter.target,
        total=len(findings),
        passed=counts[Outcome.PASSED],
        failed=counts[Outcome.FAILED],
        inconclusive=counts[Outcome.INCONCLUSIVE],
        findings=findings,
    )
