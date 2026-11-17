---
slug: mcp-primitives
title: "MCP Primitives: Tools, Resources, and Prompts"
topic: tool-engineering-mcp
kind: concept
summary: "Explore the three core primitives of the Model Context Protocol: executable Tools, read-only Resources, and reusable Prompts."
tags: [mcp, primitives, resources, prompts]
related: [what-is-mcp, mcp-architecture, building-an-mcp-server]
---
> **In one line:** MCP standardizes three core primitives: executable Tools for actions, read-only Resources for data, and Prompts for templates.

## The idea

The Model Context Protocol does not just standardize function calling. It organizes external capabilities into three distinct architectural **primitives**:

1. **Tools:** Model-controlled executable functions that perform computations or produce side effects (e.g. `execute_sql`, `send_email`, `create_github_issue`). The model decides when to invoke them.
2. **Resources:** Read-only data payloads identified by URI (e.g. `file:///var/logs/app.log`, `postgres://schema/users`). The application or user controls when to attach them to the context, like attaching a file to an email.
3. **Prompts:** Pre-engineered, reusable prompt templates exposed by the server to guide models on specific domain tasks (e.g. `audit_pull_request`, `summarize_incident`).

| MCP Primitive | Initiator | Modality | Primary Use Case |
|---|---|---|---|
| **Tools** | Model-directed | Executable function call | Active operations, write actions, dynamic search |
| **Resources** | User or Client-directed | Read-only data stream | Attaching documents, schemas, log streams |
| **Prompts** | User or Host-directed | Slash-command template | Setting up standard multi-turn workflows |

## See it

Querying all three primitives from an active MCP session:

```python
async def inspect_mcp_server(session):
    # 1. Discover Tools (Executable actions)
    tools = await session.list_tools()
    print("Tools:", [t.name for t in tools.tools])
    
    # 2. Discover Resources (Read-only data URIs)
    resources = await session.list_resources()
    print("Resources:", [r.uri for r in resources.resources])
    
    # 3. Read a specific Resource content
    if resources.resources:
        content = await session.read_resource(resources.resources[0].uri)
        print("Resource Payload:", content[:100], "...")
        
    # 4. Discover Prompt Templates
    prompts = await session.list_prompts()
    print("Prompts:", [p.name for p in prompts.prompts])
```

## Go deeper

The distinction between Tools and Resources is an essential architectural and security boundary in production systems. Because Resources are strictly read-only and user-attached, attaching a 50MB database schema as a Resource carries zero risk of destructive modifications or unintended side effects. Tools, by contrast, can modify production state and require confirmation gates and permissions. Understanding how to compose Tools for active mutation and Resources for contextual grounding allows developers to construct modular, highly secure agentic systems with clean permission boundaries.

> **Tip:** Use Resources when you want to supply background reference context to an agent, and Tools when you want the agent to explore interactively.

## Watch out

- Implementing read-only static file lookups as complex interactive Tools when they could be served as simple MCP Resources.
- Allowing unauthenticated clients to invoke destructive MCP Tools without authorization checks.

## Remember

- Tools provide model-driven executable functions with side effects.
- Resources provide URI-addressable, read-only data streams for context attachment.
- Prompts provide standardized, parameterizable prompt templates for domain workflows.
