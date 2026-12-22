# cafe/knowledge_assistant.py
from typing import Any
from cafe.limits import Limits
from cafe.prompts import SYSTEM_PROMPT
from cafe.search_docs import SEARCH_TOOL, run_search
from cafe.tool_loop import run_loop
from cafe.tools import TOOLS, run_tool

OLD_RULE = SYSTEM_PROMPT[SYSTEM_PROMPT.index("- You can't see"):SYSTEM_PROMPT.index("- You can't give")]
DOCS_RULES = """\
- For hours, milk, pick-up, payment, allergens or catering, call search_cafe_docs and
  answer only from the passages it returns. Say which document you used.
- If the passages don't answer the question, say you don't know and ask the customer
  to check with the staff. Never guess about allergens.
"""
SYSTEM = SYSTEM_PROMPT.replace(OLD_RULE, DOCS_RULES)


def run_any(name: str, args: dict[str, Any]) -> str:
    return run_search(args["query"]) if name == "search_cafe_docs" else run_tool(name, args)


def ask(request: str) -> str:
    return run_loop(SYSTEM, TOOLS + [SEARCH_TOOL], run_any, [request], Limits(max_seconds=120))
