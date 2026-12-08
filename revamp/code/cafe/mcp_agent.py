# cafe/mcp_agent.py
import sys
import anthropic
from anthropic.lib.tools.mcp import async_mcp_tool
from mcp import Client, StdioServerParameters

SERVER = StdioServerParameters(command=sys.executable, args=["-m", "cafe.inventory_server"])
ALLOWED = {"check_stock"}  # this agent may read stock, not record deliveries
claude = anthropic.AsyncAnthropic()


async def ask(request: str) -> str:
    async with Client(SERVER) as inventory:
        listing = await inventory.list_tools()
        tools = [async_mcp_tool(tool, inventory.session)
                 for tool in listing.tools if tool.name in ALLOWED]
        runner = claude.beta.messages.tool_runner(
            model="claude-opus-5-5", max_tokens=16000, max_iterations=10,
            system="You answer stock questions for Corner Café's staff.",
            tools=tools,
            messages=[{"role": "user", "content": request}],
        )
        final = await runner.until_done()
    return "".join(b.text for b in final.content if b.type == "text")
