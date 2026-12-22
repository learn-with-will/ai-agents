# cafe/tool_loop.py
from collections.abc import Callable
from typing import Any
from cafe.config import get_model
from cafe.limits import Limits
from cafe.model import Message, Model, Tool, ToolCall, ToolResult

RunTool = Callable[[str, dict[str, Any]], str]


def run_call(call: ToolCall, run_tool: RunTool) -> ToolResult:
    try:
        result = ToolResult(call, run_tool(call.name, call.args))
    except Exception as error:
        result = ToolResult(call, f"Error: {error}", failed=True)
    first, *more = result.output.splitlines() or [""]
    print(f"  [tool] {call.name}({call.args}) -> {first}{' [...]' if more else ''}")
    return result


def run_loop(system: str, tools: list[Tool], run_tool: RunTool, messages: list[Message],
             limits: Limits, model: Model | None = None) -> str:
    """The loop from lesson 5.3, for any set of tools."""
    model = model or get_model()
    while (reason := limits.exceeded()) is None:
        reply = model.reply(system, messages, tools)
        limits.record(reply)
        messages.append(reply)
        if reply.stop == "answer":
            return reply.text
        if reply.stop != "tools":
            return f"[stopped: {reply.stop}]"
        messages.append([run_call(c, run_tool) for c in reply.tool_calls])
    return f"[stopped: {reason}]"
