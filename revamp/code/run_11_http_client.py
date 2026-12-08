import asyncio
from mcp import Client


async def main() -> None:
    async with Client("http://127.0.0.1:8765/mcp") as inventory:
        listing = await inventory.list_tools()
        print([t.name for t in listing.tools])
        result = await inventory.call_tool("check_stock", {"item": "tea"})
        print([c.text for c in result.content if c.type == "text"])

asyncio.run(main())
