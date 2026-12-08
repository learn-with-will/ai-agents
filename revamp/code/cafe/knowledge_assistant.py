# cafe/knowledge_assistant.py
from anthropic.types import MessageParam, ToolResultBlockParam
from cafe.assistant import client
from cafe.limits import Limits
from cafe.prompts import SYSTEM_PROMPT
from cafe.search_docs import SEARCH_TOOL, run_search
from cafe.tools import TOOLS, run_tool

OLD_RULE = SYSTEM_PROMPT[SYSTEM_PROMPT.index("- You can't see"):SYSTEM_PROMPT.index("- You can't give")]
DOCS_RULES = """\
- For hours, milk, pick-up, payment, allergens or catering, call search_cafe_docs and
  answer only from the passages it returns. Say which document you used.
- If the passages don't answer the question, say you don't know and ask the customer
  to check with the staff. Never guess about allergens.
"""
SYSTEM = SYSTEM_PROMPT.replace(OLD_RULE, DOCS_RULES)
ALL_TOOLS = TOOLS + [SEARCH_TOOL]


def run_any(name: str, args: dict) -> str:
    return run_search(args["query"]) if name == "search_cafe_docs" else run_tool(name, args)


def ask(request: str, limits: Limits | None = None) -> str:
    limits = limits or Limits()
    messages: list[MessageParam] = [{"role": "user", "content": request}]
    while limits.exceeded() is None:
        response = client.messages.create(
            model="claude-opus-5-5", max_tokens=16000,
            system=SYSTEM, tools=ALL_TOOLS, messages=messages,
        )
        limits.record(response.usage)
        messages.append({"role": "assistant", "content": response.content})
        if response.stop_reason != "tool_use":
            return "".join(b.text for b in response.content if b.type == "text")
        results: list[ToolResultBlockParam] = []
        for call in (b for b in response.content if b.type == "tool_use"):
            print(f"  [tool] {call.name} {call.input}")
            results.append({"type": "tool_result", "tool_use_id": call.id,
                            "content": run_any(call.name, call.input)})
        messages.append({"role": "user", "content": results})
    return "Sorry, I couldn't finish that. A member of staff will help you."
