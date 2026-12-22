---
slug: mcp-clients
title: "MCP clients"
topic: mcp
kind: task
summary: "Use MCP servers from your own agent: connect with the Python SDK, hand chosen tools to Claude, try the API's MCP connector, and decide which servers to trust."
goal: "Connect the café's agent to an MCP server, give Claude only the tools it needs, call a remote server through the MCP connector, and judge a server's trust."
requires: [mcp-servers, agent-runners]
api: ["mcp.Client", "async_mcp_tool", "mcp_servers"]
tags: [mcp, client, tool-runner, security]
related: [mcp-servers, agent-runners, least-privilege, prompt-injection]
---
## Why you need it

> **Key idea:** your own agent can be an MCP **host**, just like Claude Code.

In lesson 11.2, Claude Code got the café's stock tools with one command. Your own Python agent
deserves the same: instead of keeping its own copy of `check_stock`, it can use the inventory
server, so a fix to the server reaches every app at once.

This lesson makes the café's agent a host with one client, connected to the inventory server. It
also shows the other way, where the Claude API itself connects to a remote server, and ends with
the question that comes with every server: should you trust it?

## Connecting the agent

> **Key idea:** list the server's tools, **pick** the ones this agent may use, and let the runner call them.

Anthropic's SDK includes helpers for exactly this. The MCP connector page describes them: "the SDK
provides helper functions that convert between MCP types and Claude API types". For Python they
come with the `mcp` extra:

```bash
pip install "anthropic[mcp]"
```

The helper `async_mcp_tool` turns one MCP tool into a tool for the Tool Runner (lesson 5.4): the
runner shows Claude its name, description and input schema, and when Claude calls it, the helper
forwards the call to the server. The whole agent:

```python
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
```

Three things are new compared with lesson 5.4:

- **It's asynchronous.** The MCP client is `async`, so the agent uses `AsyncAnthropic` and `await`.
  Run it with `asyncio.run(...)`.
- **The server lives as long as the `async with` block.** Leaving the block stops the server
  process, so the runner must finish inside it.
- **`ALLOWED` filters the tools.** The server offers `record_delivery`, but a stock-question agent has
  no business changing stock, so Claude never sees that tool. That's **least privilege**, which
  chapter 16 builds on: give each agent only the tools its job needs.

## Try it

Ask the agent a stock question. With your API access from lesson 2.1:

```bash
python -c "import asyncio; from cafe.mcp_agent import ask; print(asyncio.run(ask('Which is running lower, scones or croissants?')))"
```

This lesson's check ran the real inventory server over stdio, with the stand-in model playing
Claude's part from a script. What the stand-in recorded shows the agent working as intended. The
tools sent to Claude in the first request held only `check_stock`, with the schema from the server:

```text
[('check_stock', {'type': 'object', 'properties': {'item': {'description': "A menu item, for example 'latte'.", 'title': 'Item', 'type': 'string'}}, 'required': ['item'], 'title': 'check_stockArguments'})]
```

Claude asked for the stock of both items in one reply, and the results that went back came from
the real server:

```text
[([{'type': 'text', 'text': '0 scone left.'}], None), ([{'type': 'text', 'text': '12 croissant left.'}], None)]
```

The stand-in's final sentence was "Scones are sold out (0 left) and there are 12 croissants, so
scones need restocking first." That's one possible reply; Claude's own will be worded its own way.

## The MCP connector

> **Key idea:** for a **remote** server, the Claude API can be the MCP client itself.

If the inventory server ran on the internet (with Streamable HTTP, lesson 11.2), your code wouldn't
need an MCP client at all. Anthropic's **MCP connector** lets the Messages API connect to it: you
name the server in `mcp_servers` and enable its tools with an `mcp_toolset` entry. As of December
2026 it's in **beta** (header `mcp-client-2025-11-20`), and the docs list two limits: only tool calls
are supported, and "the server must be publicly exposed through HTTP". Local stdio servers can't be
connected this way.

```python
# cafe/remote_inventory.py
import os
import anthropic

client = anthropic.Anthropic()


def ask(request: str) -> str:
    response = client.beta.messages.create(
        model="claude-opus-5-5", max_tokens=16000,
        betas=["mcp-client-2025-11-20"],
        mcp_servers=[{
            "type": "url", "name": "cafe-inventory",
            "url": "https://inventory.cornercafe.example/mcp",
            "authorization_token": os.environ["INVENTORY_TOKEN"],
        }],
        tools=[{
            "type": "mcp_toolset", "mcp_server_name": "cafe-inventory",
            "default_config": {"enabled": False},
            "configs": {"check_stock": {"enabled": True}},
        }],
        messages=[{"role": "user", "content": request}],
    )
    return "".join(b.text for b in response.content if b.type == "text")
```

The toolset uses the docs' **allowlist** pattern: `"enabled": False` as the default, then
`check_stock` switched on by name. The token comes from the environment, never from the code. The
café's address is made up, so this code was type-checked against the SDK but not run. In a reply,
the calls appear as `mcp_tool_use` and `mcp_tool_result` blocks, and Anthropic's servers run them:
your code has no loop to write.

| Choose | When |
|---|---|
| Your own client | local servers, or resources and prompts too |
| The MCP connector | a public HTTP server, tools only |

## Trusting a server

> **Key idea:** a server sees what Claude **sends** it, and what it returns lands in Claude's context.

Connecting a server is like installing an app. Before you do, ask:

| Question | Why it matters |
|---|---|
| Who wrote it? | a stdio server runs as a program on your computer |
| What do its tools do? | write tools can change or delete things |
| What does it read? | outside text can carry instructions |
| What do calls send it? | arguments may hold customer data |

Two warnings from primary sources. The specification says "there SHOULD always be a human in the
loop with the ability to deny tool invocations". And Claude Code's documentation: "Verify you trust
each server before connecting it. Servers that fetch external content can expose you to prompt
injection risk." Chapter 15 explains that risk, and chapter 16 the approvals that answer it.

## Common mistakes

- **Handing Claude every tool a server offers.** Filter to the tools the agent needs; it's the
  simplest guardrail you have.
- **Calling tools after the client has closed.** Keep the runner inside the `async with` block.
- **Pointing the MCP connector at a local server.** It only reaches public HTTP servers; use your
  own client for stdio.
- **Hard-coding a server's token.** Read it from the environment, like an API key.
- **Connecting unknown servers.** Check who wrote a server and what its tools do before an agent
  uses it.

## Recap

- Your agent becomes an MCP host: `mcp.Client` connects, `list_tools()` shows what's on offer.
- `async_mcp_tool` from `anthropic[mcp]` turns MCP tools into Tool Runner tools.
- Give Claude only the tools the agent needs; here, `check_stock` but not `record_delivery`.
- The MCP connector (beta) lets the API call a public HTTP server's tools, with an allowlist.
- Trust servers like software you install: know their author, their tools and what they read.

**You now know how to use MCP servers from your own agent.** Next, lesson 12.1 starts chapter 12
with planning: agents that write a to-do list before they act.
