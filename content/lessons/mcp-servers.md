---
slug: mcp-servers
title: "MCP servers"
topic: mcp
kind: task
summary: "Write the café's stock as an MCP server with the official Python SDK, test it without a model, and connect it to an application."
goal: "Write an MCP server with two tools, a resource and a prompt, test it with a client, and avoid the mistakes that break the connection."
requires: [the-model-context-protocol, tool-schemas]
youtube: vRtW8cT-lCU
youtubeLength: "2:44"
api: ["MCPServer", "@mcp.tool()", "mcp.run()"]
aliases: [mcp-primitives, building-an-mcp-server]
tags: [mcp, server, python, stdio]
related: [the-model-context-protocol, mcp-clients, tool-descriptions, least-privilege]
---
## Why you need it

Lesson 11.1 promised that the café would write its stock tool only once. This lesson does it: a small program,
`cafe/inventory_server.py`, that offers the stock through MCP. Lesson 11.3 connects your own agent to it, and the catering project
in 14.5 uses it again.

You need the official [Python SDK](https://github.com/modelcontextprotocol/python-sdk). The code was tested with version 2.4:

```bash
pip install mcp
```

Many tutorials import `FastMCP`. That was the name in version 1. In version 2 the class is called `MCPServer`.

## The server

It uses `cafe/shop.py` from lesson 4.1. The first part creates the server and a tool that only reads:

```python
# cafe/inventory_server.py (part 1 of 3)
import json
import sys
from typing import Annotated
from pydantic import Field
from mcp.server import MCPServer
from mcp.types import ToolAnnotations
from cafe import shop

mcp = MCPServer("cafe-inventory")
Item = Annotated[str, Field(description="A menu item, for example 'latte'.")]


@mcp.tool(annotations=ToolAnnotations(read_only_hint=True))
def check_stock(item: Item) -> str:
    """How many portions of one menu item are left today."""
    item = item.lower()
    if item not in shop.MENU:
        return f"'{item}' is not on the menu. Items: {', '.join(shop.MENU)}."
    return f"{shop.STOCK[item]} {item} left."
```

`@mcp.tool()` works like the function tools in lesson 5.4. The function's name, the text in triple quotes and the types become the
tool definition. The descriptions of the inputs go into `Field`. When we wrote them into the docstring instead, they ended up in the
tool's description, and the schema had none.

`read_only_hint=True` tells clients that this tool changes nothing. It is only a hint. The specification says that clients must not
rely on it unless they trust the server.

The second tool changes the stock, so it says who may use it and checks its input:

```python
# cafe/inventory_server.py (part 2 of 3)
@mcp.tool(annotations=ToolAnnotations(read_only_hint=False, destructive_hint=False))
def record_delivery(
    item: Item,
    quantity: Annotated[int, Field(description="How many portions arrived, 1 or more.")],
) -> str:
    """Add delivered portions of one menu item to today's stock. Staff use only."""
    item = item.lower()
    if item not in shop.MENU:
        return f"'{item}' is not on the menu. Items: {', '.join(shop.MENU)}."
    if quantity < 1:
        return "The quantity must be 1 or more."
    shop.STOCK[item] += quantity
    print(f"delivery: {quantity} {item}", file=sys.stderr)  # logs go to stderr
    return f"{shop.STOCK[item]} {item} in stock now."
```

The last part adds a resource and a prompt, and starts the server:

```python
# cafe/inventory_server.py (part 3 of 3)
@mcp.resource("cafe://menu", mime_type="application/json")
def menu() -> str:
    """Today's menu: every item and its price in euros."""
    return json.dumps(shop.MENU)


@mcp.prompt()
def low_stock_report() -> str:
    """Ask for a list of the items that are running low."""
    return ("Check the stock of every item on the café's menu and list the ones "
            "with fewer than 10 portions left, lowest first.")


if __name__ == "__main__":
    mcp.run()  # stdio: the client starts this file and talks over stdin/stdout
```

A resource has an address, here `cafe://menu`. `mcp.run()` without arguments uses stdio.

## Try it

You can test a server without a model, because the SDK includes a client. This script starts the server, lists its tools, calls one
of them and reads the menu:

```python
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
```

```text
check_stock | How many portions of one menu item are left today.
record_delivery | Add delivered portions of one menu item to today's stock. Staff use only.
['12 croissant left.']
["'mocha' is not on the menu. Items: latte, flat white, tea, scone, croissant."]
{"latte": 3.5, "flat white": 3.4, "tea": 2.2, "scone": 2.8, "croissant": 2.6}
```

With stdio, every client starts its own copy of the server, and each copy has its own stock in memory. A real café would keep the
stock in a database that all copies share.

To run the server on a network, change its last line to `mcp.run(transport="streamable-http", host="127.0.0.1", port=8765)`, and give
the client the address `http://127.0.0.1:8765/mcp`.

## Never print to standard output

With stdio, the client and the server talk through the server's standard output. A normal `print()` puts a stray line in the middle
of that conversation. The specification forbids it. That is why `record_delivery` prints to `sys.stderr`, which is free for logs.

When we tried a plain `print()` in `check_stock`, the client reported invalid JSON. That call still returned a result, but another
client might stop.

## Using it in an application

The [MCP Inspector](https://modelcontextprotocol.io/docs/tools/inspector) is the project's own tool for trying out a server by hand.
It needs Node.js:

```bash
npx @modelcontextprotocol/inspector python -m cafe.inventory_server
```

After that, any host can use the server. Each has its own way to add one, usually a settings file or a command that contains the same
two things: a name and the command that starts the server. Look in the documentation of yours, for example
[Visual Studio Code](https://code.visualstudio.com/docs/copilot/chat/mcp-servers),
[Gemini CLI](https://geminicli.com/docs/tools/mcp-server/) or [Claude Code](https://code.claude.com/docs/en/mcp). For the café, the name
is `cafe-inventory` and the command is `python -m cafe.inventory_server`, run from the folder that holds `cafe/`.

## Common mistakes

- Importing `FastMCP` with version 2 of the package.
- Printing to standard output. Use `stderr`.
- Writing the descriptions of inputs only in the docstring.
- Relying on `read_only_hint` for safety. What the function does is what counts.
- Offering a tool that changes data without checking its input.

## Recap

- `MCPServer` turns Python functions into tools, resources and prompts.
- Types and `Field` descriptions become the input schema.
- `mcp.run()` serves over stdio, and the same server can run over HTTP.
- Never print to standard output in a stdio server.
- Test with the SDK's client or the Inspector, then add the server to any host.

Next, lesson 11.3 connects the café's own agent to it.
