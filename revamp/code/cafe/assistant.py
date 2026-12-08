# cafe/assistant.py
import anthropic
from anthropic.types import MessageParam, ToolResultBlockParam
from cafe.tools import TOOLS, run_tool

client = anthropic.Anthropic()
SYSTEM = ("You take orders for Corner Café. Use the tools to read the menu and "
          "check stock. Never invent items or prices.")
MAX_STEPS = 10


def ask(request: str) -> str:
    messages: list[MessageParam] = [{"role": "user", "content": request}]
    for _ in range(MAX_STEPS):
        response = client.messages.create(
            model="claude-opus-5-5", max_tokens=16000,
            system=SYSTEM, tools=TOOLS, messages=messages,
        )
        messages.append({"role": "assistant", "content": response.content})
        if response.stop_reason != "tool_use":
            return "".join(b.text for b in response.content if b.type == "text")
        results: list[ToolResultBlockParam] = []
        for block in response.content:
            if block.type == "tool_use":
                output = run_tool(block.name, block.input)
                print(f"  [tool] {block.name}({block.input}) -> {output}")
                results.append({"type": "tool_result",
                                "tool_use_id": block.id, "content": output})
        messages.append({"role": "user", "content": results})
    return "Sorry, that took too many steps. Please ask a member of staff."
