---
slug: client-vs-server-tools
title: "Client Tools vs. Server Tools"
topic: tools-and-loop
kind: concept
summary: "Distinguish client-side tools executed on your infrastructure from hosted server tools managed and executed directly by the provider."
tags: [tools, architecture, server-tools, cloud]
related: [defining-tools, the-tool-round-trip, tool-choice-configuration]
---
> **In one line:** Client tools execute in your application code; server tools are hosted, executed, and billed directly by the model provider.

## The idea

In modern agent architectures, tools fall into two distinct execution models:

1. **Client Tools:** Traditional function calling. You define the schema, the model returns a `tool_use` block over HTTP, your server runs the Python or TypeScript code locally, and you send back a `tool_result`. The provider has zero access to your code, database, or internal network.
2. **Server Tools (Provider-Hosted):** Managed capabilities provided directly by Anthropic (such as web search, code execution sandboxes, or computer use). In this model, the provider executes the action in their cloud environment and supplies the result to the model internally.

| Dimension | Client Tools | Server Tools (Provider-Hosted) |
|---|---|---|
| **Execution Environment** | Your local server or container | Anthropic cloud infrastructure |
| **Network Access** | Has access to your private VPC/DB | Public internet only / isolated sandbox |
| **Implementation Effort** | You write and maintain execution code | Managed zero-code configuration |
| **Billing** | Standard token inference costs | Inference tokens + per-call fees (e.g. $10/1k searches) |

## See it

Configuring a client tool alongside a hosted server tool:

```python
# Client tool: Executed by your local runtime
client_db_tool = {
    "name": "query_internal_db",
    "description": "Query private customer SQL database",
    "input_schema": {"type": "object", "properties": {"sql": {"type": "string"}}}
}

# Server tool: Executed by Anthropic (e.g. web search)
web_search_tool = {
    "type": "web_search_20260209",
    "name": "web_search"
}

response = client.messages.create(
    model="claude-opus-5",
    max_tokens=1024,
    tools=[client_db_tool, web_search_tool],
    messages=[{"role": "user", "content": "What are our latest private sales numbers?"}]
)
```

## Go deeper

Server tools drastically simplify building research agents because you don't need to manage headless Chromium clusters or rate-limited search engine APIs. However, for any task requiring proprietary enterprise data, private APIs, or write operations to internal microservices, client tools remain the standard.

> **Note:** Web search server tools are billed at provider rates (e.g. $10 per 1,000 searches plus token costs as of writing). Track usage in production.

## Watch out

- Attempting to execute server tools in your local application code; the provider handles execution automatically.
- Exposing private client databases to server tools that only operate over the public internet.

## Remember

- Client tools run on your infrastructure with full access to private network resources.
- Server tools are managed by the provider in isolated cloud environments.
- Choose client tools for enterprise data and server tools for zero-infrastructure search and sandboxing.
