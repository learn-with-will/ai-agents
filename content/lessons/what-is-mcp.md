---
slug: what-is-mcp
title: "What Is the Model Context Protocol?"
topic: tool-engineering-mcp
kind: concept
summary: "Discover the Model Context Protocol (MCP), an open standard for connecting AI models to external tools, databases, and resources."
tags: [mcp, standards, architecture, integrations]
related: [mcp-architecture, mcp-primitives, building-an-mcp-server]
---
> **In one line:** The Model Context Protocol (MCP) is an open industry standard that connects LLM applications to external tools and data sources seamlessly.

## The idea

Before the **Model Context Protocol (MCP)**, connecting an agent to external systems required writing custom bespoke integration code for every provider and tool: custom schemas for Claude, custom plugins for OpenAI, custom wrappers for local SQLite databases. If you built a GitHub integration for one agent, you could not easily reuse it in another.

MCP (open-sourced by Anthropic) solves the **M-times-N integration problem**. By establishing a standardized JSON-RPC protocol:
- Tool developers build an MCP server once (e.g. for PostgreSQL, Slack, or GitHub).
- Any compliant AI client or agent runtime (Claude Desktop, IDEs, autonomous agent frameworks) connects to that server out-of-the-box.

| Dimension | Bespoke Custom Tooling | Model Context Protocol (MCP) |
|---|---|---|
| **Interface Standard** | Proprietary Python/TS dictionaries | Standardized JSON-RPC 2.0 messages |
| **Reusability** | Tied to a specific agent codebase | Shareable across any MCP-compliant client |
| **Discovery** | Hard-coded into script files | Dynamic runtime tool and resource discovery |
| **Ecosystem** | Siloed per application | Universal open-source server marketplace |

## See it

An agent client dynamically discovering tools exposed by an MCP server:

```python
# MCP decouples tool implementation from agent prompt code
# The client queries the server: "What capabilities do you offer?"
# Request: {"jsonrpc": "2.0", "method": "tools/list", "id": 1}

# Server Response:
mcp_tool_manifest = {
    "tools": [
        {
            "name": "sqlite_query",
            "description": "Execute read-only SQL queries on the local SQLite DB.",
            "inputSchema": {
                "type": "object",
                "properties": {"query": {"type": "string"}},
                "required": ["query"]
            }
        }
    ]
}
# The agent runtime injects these discovered schemas directly into Messages API
```

## Go deeper

MCP is to AI agents what the Language Server Protocol (LSP) is to modern code editors. Just as LSP allowed Microsoft to build code intelligence once and share it across VS Code, Vim, and Emacs, MCP allows teams to build enterprise tool servers once and share them across desktop assistants, developer CLI agents, and background cloud swarms.

> **Tip:** Before writing a custom client tool for popular services like GitHub, Slack, Postgres, or Google Drive, check the open-source MCP catalog—an official server likely already exists.

## Watch out

- Assuming MCP is a proprietary closed Anthropic feature; MCP is an open specification usable with any model.
- Running untrusted third-party MCP servers with full local filesystem write permissions.

## Remember

- MCP standardizes how AI applications discover and invoke external tools and data resources.
- It decouples tool development from agent prompt engineering via a universal JSON-RPC protocol.
- Build an MCP server once and share it across desktop clients, IDEs, and autonomous agent loops.
