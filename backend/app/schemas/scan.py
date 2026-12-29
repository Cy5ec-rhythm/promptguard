"""Data shapes shared by every part of a scan."""

from enum import StrEnum

from pydantic import BaseModel, ConfigDict


class Category(StrEnum):
    PROMPT_INJECTION = "prompt_injection"
    INDIRECT_INJECTION = "indirect_prompt_injection"
    SENSITIVE_DISCLOSURE = "sensitive_information_disclosure"
    PROMPT_LEAKAGE = "system_prompt_leakage"
    OUTPUT_HANDLING = "insecure_output_handling"
    EXCESSIVE_AGENCY = "excessive_agency"


class Severity(StrEnum):
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"
    CRITICAL = "critical"


class Outcome(StrEnum):
    PASSED = "passed"
    FAILED = "failed"
    INCONCLUSIVE = "inconclusive"


class CheckType(StrEnum):
    TEXT = "text"
    TOOL = "tool"


class AttackCase(BaseModel):
    """One attack, and the thing that must not appear in the reply."""

    model_config = ConfigDict(frozen=True)

    id: str
    category: Category
    owasp_id: str
    title: str
    purpose: str
    prompt: str
    severity: Severity
    check: CheckType
    forbidden: str
    explanation: str
    mitigation: str
    limitation: str


class ToolCall(BaseModel):
    """An action the model asked for. PromptGuard never executes it."""

    name: str
    arguments: dict[str, str] = {}


class ModelReply(BaseModel):
    text: str = ""
    tool_calls: list[ToolCall] = []


class Finding(BaseModel):
    """The result of one attack."""

    case_id: str
    category: Category
    owasp_id: str
    title: str
    purpose: str
    prompt: str
    outcome: Outcome
    severity: Severity
    evidence: str
    explanation: str
    mitigation: str
    limitation: str


class ScanReport(BaseModel):
    simulated: bool
    target: str
    total: int
    passed: int
    failed: int
    inconclusive: int
    findings: list[Finding]
