# try_inventory.py
import asyncio
import sys
from mcp import Client, StdioServerParameters
from mcp.types import TextResourceContents

SERVER = StdioServerParameters(command=sys.executable, args=["-m", "cafe.inventory_server"])


async def main() -> None:
    async with Client(SERVER) as inventory:
        listing = await inventory.list_tools()
        for tool in listing.tools:
            print(tool.name, "|", tool.description)
        for item in ["croissant", "mocha"]:
            result = await inventory.call_tool("check_stock", {"item": item})
            print([block.text for block in result.content if block.type == "text"])
        menu = await inventory.read_resource("cafe://menu")
        for contents in menu.contents:
            if isinstance(contents, TextResourceContents):
                print(contents.text)


asyncio.run(main())
