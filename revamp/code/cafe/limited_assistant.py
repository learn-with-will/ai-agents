# cafe/limited_assistant.py
from anthropic.types import MessageParam
from cafe.assistant import SYSTEM, client
from cafe.limits import Limits
from cafe.run_tools import run_tools
from cafe.tools import TOOLS

HANDOVER = "Sorry, I couldn't finish that. A member of staff will help you."


def ask(request: str, limits: Limits) -> str:
    messages: list[MessageParam] = [{"role": "user", "content": request}]
    while (reason := limits.exceeded()) is None:
        response = client.messages.create(
            model="claude-opus-5-5", max_tokens=16000,
            system=SYSTEM, tools=TOOLS, messages=messages,
        )
        limits.record(response.usage)
        messages.append({"role": "assistant", "content": response.content})
        if response.stop_reason == "end_turn":
            return "".join(b.text for b in response.content if b.type == "text")
        if response.stop_reason != "tool_use":
            print(f"  [stopped] stop_reason={response.stop_reason}")
            return HANDOVER
        calls = [b for b in response.content if b.type == "tool_use"]
        messages.append({"role": "user", "content": run_tools(calls)})
    print(f"  [stopped] {reason} after {limits.steps} steps")
    return HANDOVER
