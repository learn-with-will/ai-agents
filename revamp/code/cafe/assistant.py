# cafe/assistant.py
from cafe.config import get_model
from cafe.model import Message, ToolResult
from cafe.tools import TOOLS, run_tool

SYSTEM = ("You take orders for Corner Café. Use the tools to read the menu and "
          "check stock. Never invent items or prices.")
MAX_STEPS = 10


def ask(request: str) -> str:
    model = get_model()
    messages: list[Message] = [request]
    for _ in range(MAX_STEPS):
        reply = model.reply(SYSTEM, messages, TOOLS)
        messages.append(reply)
        if reply.stop != "tools":
            return reply.text or f"[stopped: {reply.stop}]"
        results: list[ToolResult] = []
        for call in reply.tool_calls:
            output = run_tool(call.name, call.args)
            print(f"  [tool] {call.name}({call.args}) -> {output}")
            results.append(ToolResult(call, output))
        messages.append(results)
    return "Sorry, that took too many steps. Please ask a member of staff."
