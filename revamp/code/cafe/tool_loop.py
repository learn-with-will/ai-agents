# cafe/tool_loop.py
from collections.abc import Callable
import anthropic
from anthropic.types import MessageParam, ToolParam, ToolResultBlockParam
from cafe.limits import Limits

client = anthropic.Anthropic()
RunTool = Callable[[str, dict], str]


def run_loop(system: str, tools: list[ToolParam], run_tool: RunTool,
             messages: list[MessageParam], limits: Limits,
             model: str = "claude-opus-5-5") -> str:
    while (reason := limits.exceeded()) is None:
        response = client.messages.create(
            model=model, max_tokens=16000,
            system=system, tools=tools, messages=messages)
        limits.record(response.usage)
        messages.append({"role": "assistant", "content": response.content})
        if response.stop_reason == "end_turn":
            return "".join(b.text for b in response.content if b.type == "text")
        if response.stop_reason != "tool_use":
            return f"[stopped: {response.stop_reason}]"
        results: list[ToolResultBlockParam] = []
        for b in response.content:
            if b.type == "tool_use":
                output = run_tool(b.name, b.input)
                print(f"  [tool] {b.name} {b.input}\n         -> {output}")
                results.append({"type": "tool_result", "tool_use_id": b.id,
                                "content": output})
        messages.append({"role": "user", "content": results})
    return f"[stopped: {reason}]"
