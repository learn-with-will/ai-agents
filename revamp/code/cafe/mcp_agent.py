# cafe/mcp_agent.py
import sys
from mcp import Client, StdioServerParameters
from cafe.config import get_model
from cafe.limits import Limits
from cafe.model import Message, Tool, ToolCall, ToolResult

SERVER = StdioServerParameters(command=sys.executable, args=["-m", "cafe.inventory_server"])
ALLOWED = {"check_stock"}  # this agent may read stock, not record deliveries
SYSTEM = "You answer stock questions for Corner Café's staff."


async def call_server(server: Client, call: ToolCall) -> ToolResult:
    result = await server.call_tool(call.name, call.args)
    text = "\n".join(b.text for b in result.content if b.type == "text")
    print(f"  [mcp] {call.name}({call.args}) -> {text}")
    return ToolResult(call, text, failed=bool(result.is_error))


async def ask(request: str) -> str:
    model, limits, messages = get_model(), Limits(max_seconds=120), list[Message]([request])
    async with Client(SERVER) as server:
        tools: list[Tool] = [
            {"name": t.name, "description": t.description or "",
             "parameters": {**t.input_schema, "additionalProperties": False}}
            for t in (await server.list_tools()).tools if t.name in ALLOWED]
        while limits.exceeded() is None:
            reply = model.reply(SYSTEM, messages, tools)
            limits.record(reply)
            messages.append(reply)
            if reply.stop != "tools":
                return reply.text
            messages.append([await call_server(server, c) for c in reply.tool_calls])
    return "[stopped at a limit]"
