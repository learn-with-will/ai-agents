---
slug: building-an-mcp-server
title: "Building a Custom MCP Server"
topic: tool-engineering-mcp
kind: tool
summary: "Build and expose a custom MCP server in Python or TypeScript using official SDK decorators for tools and resources."
tags: [mcp, server, python, development]
related: [what-is-mcp, mcp-architecture, mcp-primitives]
---
> **In one line:** Build a custom MCP server in Python using the official FastMCP framework to expose tools and resources in under 20 lines of code.

## The idea

Building an MCP server does not require writing manual JSON-RPC protocol handlers from scratch. The official `mcp` SDK provides **FastMCP**, a high-level framework modeled after FastAPI.

With FastMCP:
- You decorate standard Python functions with `@mcp.tool()`.
- The framework automatically generates the JSON Schema from type annotations and docstrings.
- Incoming JSON-RPC calls are dispatched directly to your functions.
- The server manages standard `stdio` or `SSE` transport lifecycles automatically.

| Component | How FastMCP Handles It |
|---|---|
| **JSON Schema Generation** | Inferred automatically from Python type hints and docstrings |
| **Transport Lifecycle** | Configured with a single `mcp.run()` call |
| **Error Handling** | Unhandled Python exceptions formatted into protocol error blocks |
| **Tool Dispatch** | Direct reflection mapping function names to handlers |

## See it

A complete, runnable custom MCP server providing system diagnostic tools:

```python
# server.py: Run with 'python server.py' or register in Claude Desktop
from mcp.server.fastmcp import FastMCP
import platform
import shutil

# Initialize FastMCP server
mcp = FastMCP("SystemDiagnosticsServer")

@mcp.tool()
def get_system_metrics() -> dict:
    '''Retrieve host system OS, Python version, and free disk space in GB.'''
    total, used, free = shutil.disk_usage("/")
    return {
        "os": platform.system(),
        "release": platform.release(),
        "free_disk_gb": round(free / (2**30), 2)
    }

if __name__ == "__main__":
    mcp.run(transport="stdio")
```

## Go deeper

To test your new server before integrating it into an agent, use the official MCP Inspector utility:
```bash
npx @modelcontextprotocol/inspector python server.py
```
The inspector launches a web UI in your browser where you can inspect discovered tool schemas, test parameter execution, and verify JSON-RPC payloads in real time.

FastMCP abstracts protocol negotiation, stream buffering, JSON-RPC parsing, and response serialization into clean idiomatic Python. By packaging internal corporate databases, cloud CLI operations, and business logic into lightweight FastMCP servers, engineering organizations establish secure, auditable capability layers accessible across all agent workflows.

> **Tip:** Write clear docstrings on every `@mcp.tool()` function. FastMCP uses the docstring as the tool's public description in the protocol manifest.

## Watch out

- Using `print()` inside tool functions when running over stdio; standard output is reserved strictly for JSON-RPC messages.
- Forgetting to provide type annotations on tool parameters, which results in empty untyped schema properties.

## Remember

- FastMCP allows building production-grade MCP servers using simple Python decorators.
- Function docstrings and type annotations automatically produce validated JSON Schemas.
- Test servers using the official MCP Inspector before deploying them to autonomous agents.
