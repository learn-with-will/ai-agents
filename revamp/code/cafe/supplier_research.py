# cafe/supplier_research.py
import json
from collections.abc import Callable
from typing import Any
from cafe.approval import with_approval
from cafe.cited import CitedAnswer, answer_with_sources, check_quotes
from cafe.limits import Limits
from cafe.practice_web import PAGES
from cafe.research import RESEARCH_SYSTEM, RESEARCH_TOOLS, run_research_tool
from cafe.tool_loop import run_loop
from cafe.tools import tool
from cafe.tracing import TracedModel, traced, tracer
from cafe.config import get_model

TRIAL_ORDER = tool(
    "order_from_supplier",
    "Ask for a trial order from one supplier you have researched. A member of staff must approve it.",
    supplier={"type": "string", "description": "The supplier's name."},
    item={"type": "string", "description": "What to order."},
    quantity={"type": "integer", "description": "How many cartons."})
SYSTEM = RESEARCH_SYSTEM + "\nOrder only what the owner asked for, and only after your research."
OUTBOX: list[dict[str, Any]] = []  # approved orders wait here for the staff to send


def research_suppliers(request: str, ask: Callable[[str], str] = input) -> tuple[str, dict[str, str]]:
    """The agent's report and the pages it really read."""
    read: dict[str, str] = {}

    def run_tool(name: str, args: dict[str, Any]) -> str:
        if name == "order_from_supplier":
            OUTBOX.append(args)
            return f"Saved for the staff to send: {json.dumps(args, ensure_ascii=False)}"
        if name == "read_page" and args.get("url") in PAGES:
            read[args["url"]] = PAGES[args["url"]]
        return run_research_tool(name, args)

    with tracer.start_as_current_span("invoke_agent supplier_research"):
        report = run_loop(SYSTEM, RESEARCH_TOOLS + [TRIAL_ORDER],
                          traced(with_approval(run_tool, ask)), [request],
                          Limits(max_steps=18, max_seconds=300), TracedModel(get_model()))
    return report, read


def checked_report(question: str, read: dict[str, str]) -> tuple[CitedAnswer, list[str]]:
    """A second, cited version from the pages alone, with every quote checked by code."""
    answer = answer_with_sources(question, read)
    answer.claims, problems = check_quotes(answer, read)
    if len({claim.source for claim in answer.claims}) < 3:
        problems.append("Fewer than 3 different sources.")
    return answer, problems
