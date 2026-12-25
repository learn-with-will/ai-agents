---
slug: mcp-clients
title: "MCP clients"
topic: mcp
kind: task
summary: "Use an MCP server from your own agent with any model, let a hosted provider connect to one directly, and decide which servers to trust."
goal: "Connect the café's agent to an MCP server, give the model only the tools it needs, and judge whether a server can be trusted."
requires: [mcp-servers, the-agent-loop]
youtube: oMUUPZLjMkM
youtubeLength: "2:42"
api: ["mcp.Client", "list_tools()", "call_tool()"]
tags: [mcp, client, tools, security]
related: [mcp-servers, agent-runners, least-privilege, prompt-injection]
---
## Why you need it

Any MCP application can now use the café's stock. Your own agent can too. If it uses the inventory server instead of its own copy of
`check_stock`, a fix on the server reaches every program at once.

This lesson makes the agent an MCP host. It also shows how a hosted model can connect to a server directly, and what to check before
you connect to anyone's server.

## The agent as a host

The program starts the server, asks for its tools and picks the ones this agent may use:

```python
# cafe/mcp_agent.py (part 1 of 2)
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
```

`call_server` turns a tool call from the model into an MCP call, and the answer into a `ToolResult`. The rest is the familiar loop:

```python
# cafe/mcp_agent.py (part 2 of 2)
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
```

- MCP describes a tool with a name, a description and an input schema. Those are the same three things that our `Tool` needs. The only
  change is `additionalProperties`, which OpenAI's strict mode wants.
- `ALLOWED` filters the list. The server also offers `record_delivery`, but an agent that answers questions has no reason to change the
  stock. The model never sees that tool.
- The MCP package is asynchronous, which is why `async` and `await` appear here. The server stops when the `async with` block ends, so
  the whole loop has to be inside it.

## Try it

```python
# try_mcp_agent.py
import asyncio
from cafe.mcp_agent import ask

print(asyncio.run(ask("Which is running lower, scones or croissants?")))
```

With `qwen3:8b`:

```text
  [mcp] check_stock({'item': 'scones'}) -> 'scones' is not on the menu. Items: latte, flat white, tea, scone, croissant.
  [mcp] check_stock({'item': 'croissants'}) -> 'croissants' is not on the menu. Items: latte, flat white, tea, scone, croissant.
  [mcp] check_stock({'item': 'scone'}) -> 0 scone left.
  [mcp] check_stock({'item': 'croissant'}) -> 12 croissant left.
The scone has 0 portions left, while there are 12 croissants remaining. Therefore, **scones are running lower** than croissants.
```

The first two calls failed, because the model used the plural. The server's message lists the items, so the next two calls were right.

In an earlier version, the message only said "'scones' is not on the menu." The same model then told the customer that the café sells neither scones nor croissants. We changed the message on the server, and every application that uses the server gets the better one.

Now add `record_delivery` to `ALLOWED` and ask "Ten scones arrived." Then think about who should be able to say that.

Agent SDKs can do this work for you. OpenAI's
[Agents SDK](https://openai.github.io/openai-agents-python/mcp/), Google's [ADK](https://adk.dev/tools-custom/mcp-tools/) and Anthropic's
Python package all turn MCP tools into tools for their runners.

## Letting the provider connect

If a server is reachable on the internet, the provider can be the client. You name the server in the request, and the provider lists the
tools, calls them and gives the results to the model. Your code has no loop:

```python
# cafe/remote_gemini.py
import os
from google import genai

reply = genai.Client().interactions.create(
    model="gemini-helium", input="How many croissants are left?",
    tools=[{
        "type": "mcp_server", "name": "cafe_inventory",
        "url": "https://inventory.cornercafe.example/mcp",
        "headers": {"Authorization": f"Bearer {os.environ['INVENTORY_TOKEN']}"},
        "allowed_tools": [{"tools": ["check_stock"]}],
    }],
)
print(reply.output_text)
```

```python
# cafe/remote_openai.py
import os
from openai import OpenAI

reply = OpenAI().responses.create(
    model="gpt-6.2-sol", input="How many croissants are left?",
    tools=[{
        "type": "mcp", "server_label": "cafe_inventory",
        "server_url": "https://inventory.cornercafe.example/mcp",
        "authorization": os.environ["INVENTORY_TOKEN"],
        "allowed_tools": ["check_stock"], "require_approval": "never",
    }],
)
print(reply.output_text)
```

```python
# cafe/remote_claude.py
import os
import anthropic

reply = anthropic.Anthropic().beta.messages.create(
    model="claude-opus-5-6", max_tokens=16000, betas=["mcp-client-2025-11-20"],
    messages=[{"role": "user", "content": "How many croissants are left?"}],
    mcp_servers=[{
        "type": "url", "name": "cafe-inventory",
        "url": "https://inventory.cornercafe.example/mcp",
        "authorization_token": os.environ["INVENTORY_TOKEN"],
    }],
    tools=[{
        "type": "mcp_toolset", "mcp_server_name": "cafe-inventory",
        "default_config": {"enabled": False}, "configs": {"check_stock": {"enabled": True}},
    }],
)
print("".join(b.text for b in reply.content if b.type == "text"))
```

The address is made up, so we checked this code against the packages but didn't run it. Claude's version was in beta in December 2026.
All three let you name the allowed tools. OpenAI also asks you to approve each call unless you switch that off, as the example does for a
tool that only reads.

| Choose | When |
|---|---|
| Your own client | local servers, any model, or when you want to check each call |
| The provider connects | a server on the internet, and less code |

## Which servers to trust

Connecting to a server is like installing a program. Ask first:

- Who wrote it? A stdio server runs on your computer, with your permissions.
- What can its tools do? Some can delete or send things.
- What does it read? Text from outside can carry instructions for your agent (chapter 15).
- What will it see? The model fills in the inputs, and they may contain customer data.

The specification says that a person should always be able to refuse a tool call. OpenAI's
[guide to MCP](https://developers.openai.com/api/docs/guides/tools-connectors-mcp) warns about the same risks and advises using servers that
the service itself runs, instead of copies made by others.

## Common mistakes

- Giving the model every tool that a server offers.
- Using the client after its block has ended.
- Expecting a provider to reach a server on your own computer. It can't.
- Writing a server's access token into the code.
- Connecting to an unknown server because its description sounds useful.

## Recap

- Your agent becomes a host by listing a server's tools and passing calls on to it.
- Filter the list down to what the agent needs.
- Hosted models can connect to a public server directly, with less control on your side.
- Treat a server like software you install. Know who wrote it, what it can do and what it will see.

Next, chapter 12 looks at agents that plan before they act.

Sources, checked 22 December 2026: remote MCP at
[Google](https://ai.google.dev/gemini-api/docs/interactions/function-calling),
[OpenAI](https://developers.openai.com/api/docs/guides/tools-connectors-mcp) and
[Anthropic](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector); the
[MCP specification](https://modelcontextprotocol.io/specification/2026-07-28).
