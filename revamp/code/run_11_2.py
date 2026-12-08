import asyncio
import sys
from mcp import Client, StdioServerParameters

SERVER = StdioServerParameters(command=sys.executable, args=["-m", "cafe.inventory_server"])


async def main() -> None:
    async with Client(SERVER) as client:
        tools = await client.list_tools()
        for tool in tools.tools:
            print("TOOL", tool.name, "|", tool.description, "|", tool.input_schema, "|", tool.annotations)
        res = await client.list_resources()
        for r in res.resources:
            print("RESOURCE", r.uri, r.name, r.mime_type, "|", r.description)
        prompts = await client.list_prompts()
        for p in prompts.prompts:
            print("PROMPT", p.name, "|", p.description)
        for name, args in [("check_stock", {"item": "croissant"}), ("check_stock", {"item": "mocha"}),
                           ("record_delivery", {"item": "scone", "quantity": 24}), ("check_stock", {"item": "scone"})]:
            r = await client.call_tool(name, args)
            print("CALL", name, args, "->", [c.text for c in r.content if c.type == "text"], "is_error", r.is_error, "structured", r.structured_content)
        m = await client.read_resource("cafe://menu")
        print("READ", m.contents)
        g = await client.get_prompt("low_stock_report")
        print("GETPROMPT", g.messages)

asyncio.run(main())
