---
slug: mcp-architecture
title: "MCP Architecture: Hosts, Clients, and Servers"
topic: tool-engineering-mcp
kind: concept
summary: "Understand the three-tier MCP topology—host applications, protocol clients, and modular servers—and their transport layers."
tags: [mcp, architecture, transports, json-rpc]
related: [what-is-mcp, mcp-primitives, building-an-mcp-server]
---
> **In one line:** MCP architecture connects a Host application via an MCP Client to one or more independent MCP Servers over standard transport protocols.

## The idea

The Model Context Protocol establishes a clean separation of concerns across three core architectural roles:

1. **Host:** The user-facing application or agent environment (e.g. Claude Desktop, an IDE extension, or an autonomous Python agent) that coordinates LLM calls.
2. **Client:** The protocol adapter inside the Host that maintains 1:1 connections with individual MCP servers, sending JSON-RPC queries and receiving capabilities.
3. **Server:** A standalone, lightweight process that exposes specific capabilities (tools, data resources, prompt templates) over the standard protocol.

| Architectural Component | Responsibility | Practical Example |
|---|---|---|
| **Host Application** | Coordinates model, UI, and security permissions | Autonomous Agent Script / Claude Desktop |
| **MCP Client** | Manages JSON-RPC handshakes and message routing | `mcp.ClientSession` in Python |
| **MCP Server** | Implements domain tools and connects to data | Postgres MCP Server, Filesystem Server |

## See it

Connecting an MCP client to a local server over stdio transport:

```python
import asyncio
from mcp import ClientSession, StdioServerParameters
from mcp.client.stdio import stdio_client

async def run_mcp_agent():
    # Configure the local server process
    server_params = StdioServerParameters(
        command="npx",
        args=["-y", "@modelcontextprotocol/server-sqlite", "--db-path", "app.db"]
    )
    
    # Establish stdio transport connection
    async with stdio_client(server_params) as (read_stream, write_stream):
        async with ClientSession(read_stream, write_stream) as session:
            await session.initialize()
            
            # Discover tools dynamically from server
            tools_result = await session.list_tools()
            print("Connected to server! Available tools:", [t.name for t in tools_result.tools])
```

## Go deeper

MCP supports two standard transport layers:
- **`stdio` (Standard Input/Output):** The Host launches the Server as a child subprocess, communicating over raw standard streams. Ideal for local filesystem tools, CLI scripts, and desktop apps.
- **`SSE` (Server-Sent Events over HTTP):** The Server runs as a remote HTTP microservice, streaming JSON-RPC events back to the client. Ideal for enterprise cloud deployments and shared multi-tenant tool services.

> **Tip:** Use `stdio` transport for local developer workstation tools and `SSE` transport when tools must run behind enterprise VPC firewalls.

## Watch out

- Writing debug `print()` statements to stdout in an MCP server using stdio transport, which corrupts JSON-RPC message framing.
- Forgetting that an MCP Client must complete the `initialize` handshake before issuing tool requests.

## Remember

- The MCP topology consists of a Host application, internal Clients, and modular Servers.
- `stdio` transport runs servers as local child processes; `SSE` transport runs remote HTTP services.
- Never write unstructured text to stdout in a stdio server; use stderr or MCP logging primitives.
