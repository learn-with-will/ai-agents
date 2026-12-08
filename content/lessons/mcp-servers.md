---
slug: mcp-servers
title: "MCP servers"
topic: mcp
kind: task
summary: "Build the café's inventory as an MCP server with the official Python SDK: two tools, a resource and a prompt, tested over stdio and added to Claude Code."
goal: "Write an MCP server with MCPServer, call its tools and resource from a test client, keep stdout clean, and connect it to Claude Code."
requires: [the-model-context-protocol, tool-schemas]
api: ["MCPServer", "@mcp.tool()", "mcp.run()"]
aliases: [mcp-primitives, building-an-mcp-server]
tags: [mcp, server, python, stdio]
related: [the-model-context-protocol, mcp-clients, tool-descriptions, least-privilege]
---
## Why you need it

> **Key idea:** a server **wraps** the café's stock once, for every app that speaks MCP.

Lesson 11.1 promised one stock integration instead of three. This lesson writes it: a small Python
program, `cafe/inventory_server.py`, that offers the café's stock through MCP. Lesson 11.3 connects
your own agent to it, and project 14.5 reuses it for catering orders.

It uses the same `cafe/shop.py` as Track 1, and the official **MCP Python SDK** (the `mcp` package,
version 2.3.0 as of December 2026, Python 3.10 or later). Install it in the same environment as the
`anthropic` package:

```bash
pip install mcp
```

If an older tutorial imports `FastMCP`, it was written for version 1. Version 2 renamed it, and the
SDK's own error message says so: "FastMCP was renamed to MCPServer (from
mcp.server.mcpserver import MCPServer)". The package also exports it as `from mcp.server import
MCPServer`, as in its README.

## The server

> **Key idea:** each **decorated** function becomes something the server offers.

The first part creates the server and its read-only tool:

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
        return f"'{item}' is not on the menu."
    return f"{shop.STOCK[item]} {item} left."
```

`@mcp.tool()` turns the function into a tool, much like `@beta_tool` in lesson 5.4: the function
name is the tool name, the docstring is its description, and the type hints become the input schema.
Two details from checking it:

- **Parameter descriptions go in `Field`.** When we wrote an `Args:` section in the docstring instead,
  `MCPServer` put the whole docstring, `Args:` and all, into the tool's description, and the schema
  had no description for `item`. `Annotated[str, Field(description=...)]` puts it where Claude
  expects it.
- **Annotations are hints.** `read_only_hint=True` tells clients this tool changes nothing. The spec
  warns that clients "MUST consider tool annotations to be untrusted unless they come from trusted
  servers", so a host may show them to a person but shouldn't rely on them.

The second tool writes, so it says who should use it and checks its input:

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
        return f"'{item}' is not on the menu."
    if quantity < 1:
        return "The quantity must be 1 or more."
    shop.STOCK[item] += quantity
    print(f"delivery: {quantity} {item}", file=sys.stderr)  # logs go to stderr
    return f"{shop.STOCK[item]} {item} in stock now."
```

Then a resource, a prompt, and the line that starts the server:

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

A **resource** has an address, here `cafe://menu`, that a client reads; it takes no decisions. A
**prompt** returns a ready-made instruction a person can pick in their app. `mcp.run()` with no
arguments uses stdio, the transport for a server that runs on the same computer.

## Try it

You don't need an AI app to test a server: the SDK includes a client. This script starts the
server as a subprocess, lists its tools, calls `check_stock` twice and reads the menu. Run it from
the folder that holds `cafe/`; it makes no API calls, so it costs nothing:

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

Its real output:

```text
check_stock | How many portions of one menu item are left today.
record_delivery | Add delivered portions of one menu item to today's stock. Staff use only.
['12 croissant left.']
["'mocha' is not on the menu."]
{"latte": 3.5, "flat white": 3.4, "tea": 2.2, "scone": 2.8, "croissant": 2.6}
```

`StdioServerParameters` tells the client which command starts the server; `sys.executable` is the
Python you're running, so the server uses the same environment. Each client starts its own copy of
the server, with its own fresh stock: a real café would keep stock in a database that every copy
shares.

For a server on a network, change the last line of the server, and give the client a URL instead
of a command. Both were run for this lesson:

```python
# serving and reaching the same server over Streamable HTTP
mcp.run(transport="streamable-http", host="127.0.0.1", port=8765)  # in the server
Client("http://127.0.0.1:8765/mcp")                                # in the client
```

## Stdout belongs to the protocol

> **Key idea:** over stdio, the server's **stdout** is the wire, so never print to it.

The spec is strict: the server "MUST NOT write anything to its `stdout` that is not a valid MCP
message", and it "MAY write UTF-8 strings to `stderr`" for logging. That's why `record_delivery`
prints with `file=sys.stderr`; the client passes those lines on to your terminal.

A plain `print()` in a tool breaks the rule. When we tried it, the SDK's client logged a parsing
error for the stray line (`Invalid JSON ... input_value='checking croissant'`). This time the call
still returned, but other clients may fail outright. Log to `stderr`, always.

## Testing with MCP Inspector

> **Key idea:** the **Inspector** is the official tool for poking at a server by hand.

The MCP project's documentation describes the Inspector as "the reference developer tool for testing
and debugging MCP servers". It runs through `npx` (it needs Node.js) and comes as a web page, a
command-line client and a terminal interface. Following its docs, you'd open the web version on the
café's server like this:

```bash
npx @modelcontextprotocol/inspector python -m cafe.inventory_server
```

From the page you can list the tools, call `check_stock` with your own input, read `cafe://menu`
and watch every JSON-RPC message. (The command-line variant adds `--cli`; see the Inspector's docs.)

## Adding it to Claude Code

> **Key idea:** one **command** gives Claude Code the café's stock tools.

Claude Code's documentation gives this shape for a stdio server:

```text
claude mcp add [options] <name> -- <command> [args...]
```

Everything after `--` is the command that starts the server. For the café, run from the folder
that holds `cafe/`:

```bash
claude mcp add --transport stdio cafe-inventory -- python -m cafe.inventory_server
```

Claude Code then starts the server itself and can call `check_stock` when you ask it about stock.
The same server, unchanged, is what your own agent uses in lesson 11.3.

## Common mistakes

- **Importing `FastMCP` with `mcp` 2.x.** It was renamed; use `MCPServer`.
- **Printing to stdout.** Over stdio it corrupts the protocol stream; log to `stderr`.
- **Putting parameter help in an `Args:` docstring.** Use `Field(description=...)` so it lands in the
  input schema.
- **Trusting annotations.** `read_only_hint` is a hint from the server, not a guarantee; the real
  protection is what the function's code actually does.
- **Vague write tools.** Say who a tool is for ("Staff use only") and check every input, as for any
  tool (chapter 6).

## Recap

- `MCPServer` from the `mcp` package (version 2) builds a server; `FastMCP` is the version 1 name.
- `@mcp.tool()`, `@mcp.resource(...)` and `@mcp.prompt()` turn functions into the three features.
- Type hints make the input schema; `Field(description=...)` adds parameter descriptions.
- `mcp.run()` serves over stdio; never print to stdout there, log to `stderr`.
- Test with the SDK's `Client` or MCP Inspector, then add the server to hosts like Claude Code.

**You now know how to build and test an MCP server.** Next, lesson 11.3 connects the café's own
agent to it, as an MCP client.
