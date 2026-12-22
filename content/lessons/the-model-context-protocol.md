---
slug: the-model-context-protocol
title: "The Model Context Protocol"
topic: mcp
kind: concept
summary: "MCP is one open standard for connecting AI apps to tools and data: hosts, clients and servers; tools, resources and prompts; stdio and Streamable HTTP."
goal: "Explain what problem MCP solves, name its three roles and three server features, and pick the right transport for a local or a remote server."
requires: [tool-use, built-in-tools]
aliases: [what-is-mcp, mcp-architecture]
tags: [mcp, protocol, tools, architecture]
related: [mcp-servers, mcp-clients, tool-use, built-in-tools]
---
## Why you need it

> **Key idea:** without a standard, every app needs its **own** connection to every tool.

The café's stock lives in one place, but three programs want it. The order assistant (Track 1)
checks stock before it orders. The owner asks Claude in the desktop app how many croissants are
left. A staff member who keeps the café's code tidy uses Claude Code, and would like it to see the
stock too.

With what you know so far, each program needs its own copy of the stock tools: a `check_stock`
definition and the code behind it, written once for your Python agent, again in whatever form
Claude Code accepts, and again for the desktop app. Three apps and two systems (stock and, later,
supplier orders) already means six integrations, and every new app or system adds more.

The **Model Context Protocol** removes that multiplication: write the stock tools once, as a small
server, and every app that speaks the protocol can use them.

## A standard connector

> **Key idea:** MCP is to AI apps what a **plug standard** is to devices.

The protocol's own introduction describes it as "an open-source standard for connecting AI
applications to external systems", and offers a picture: "Think of MCP like a USB-C port for AI
applications." A laptop doesn't need a different socket for every brand of charger; it needs one
standard, and every charger that follows it fits.

> **MCP (Model Context Protocol):** an open standard that defines how an AI application discovers
> and uses tools and data offered by separate programs called MCP servers.

Under the hood, the messages are **JSON-RPC 2.0**: small JSON objects that name a method (such as
`tools/list` or `tools/call`) and carry its parameters. You'll rarely see them, because the official
SDKs build and read them for you. As of December 2026, the current version of the specification is
dated **2026-07-28**.

## Hosts, clients and servers

> **Key idea:** one **host** runs one client per server it connects to.

The specification names three roles:

| Role | At the café |
|---|---|
| Host | Claude Code, the desktop app, your agent |
| Client | the host's connection to one server |
| Server | the café's inventory program |

In the spec's words, hosts are "LLM applications that initiate connections", clients are
"connectors within the host application", and servers are "services that provide context and
capabilities". The architecture guide adds that a host creates one client for each server, with a
"dedicated connection" to it. If Claude Code connects to the inventory server and to a calendar
server, it runs two clients.

Here is the owner asking the desktop app about croissants, with the café's inventory server
connected:

```sequence
@steps
actor host: Claude app | host, with Claude @primary
actor client: MCP client | inside the host @neutral
actor server: Inventory | MCP server @amber
host -> client: which tools does the server have?
client -> server: tools/list
server --> client: check_stock, record_delivery
= The host passes these to Claude as ordinary tool definitions.
host -> client: Claude asked for check_stock(croissant)
client -> server: tools/call check_stock
server --> client: 12 croissant left.
client --> host: the result
= It goes back to Claude as a tool_result, exactly as in lesson 4.1.
```

The last step is the important one. To Claude, an MCP tool is just a tool: a name, a description
and an input schema, called with `tool_use` and answered with `tool_result`. MCP changes how the
**host** finds and runs the tool, not how the model uses it.

> **You might think:** "MCP is a new way for the model to call tools, replacing tool use."
>
> **Actually:** the model still uses the tool use you learned in chapter 4. MCP is the standard
> between the app and the program that owns the tool, so one server works in many apps.

## Tools, resources and prompts

> **Key idea:** a server offers three kinds of thing, and each has a different **controller**.

| Feature | Who decides to use it |
|---|---|
| Tools | the model |
| Resources | the application |
| Prompts | the user |

**Tools** are functions, like `check_stock`. The spec calls them "model-controlled": Claude decides
when to call one, as in chapter 4. **Resources** are read-only data, such as today's menu as JSON;
the host application decides when to read one and add it to the conversation. **Prompts** are
ready-made instructions, such as "list the items running low"; the spec says they're designed to
be "user-controlled", so a person picks one, often from a menu in the app.

Servers don't have to offer all three. Many offer only tools, and some hosts use only tools: the
Claude API's own way of reaching remote servers, for example, supports tool calls only (lesson 11.3).

## Transports

> **Key idea:** **stdio** for a server on your own computer, **Streamable HTTP** for one on a network.

A transport is how the JSON-RPC messages travel. The specification defines two:

- **stdio:** "the client launches the MCP server as a subprocess" and the two talk through its
  standard input and output. No network, no ports. Good for tools that run on the user's own
  machine, like a server that reads local files or the café's stock on the back-office computer.
- **Streamable HTTP:** "each message is an HTTP POST to a single MCP endpoint". The server runs on
  its own, somewhere on a network, and many clients can reach it. Good for a shared service, like
  an inventory server that every shop and app uses.

You may meet a third name in older tutorials: **SSE**. The spec explains that Streamable HTTP "was
introduced in protocol version 2025-03-26 as a replacement for the HTTP+SSE transport" of the
2024-11-05 version, and Claude Code's documentation says plainly: "The SSE (Server-Sent Events)
transport is deprecated." Build new servers with stdio or Streamable HTTP.

## Common mistakes

- **Thinking MCP replaces tool use.** The model sees ordinary tools; MCP is the plumbing between
  the app and the server.
- **Building a server for one app only.** If only your own agent will ever use a tool, a plain
  Python function (chapter 4) is simpler. MCP pays off when several apps share the same tools.
- **Following an SSE tutorial.** SSE is the deprecated transport; use stdio locally and Streamable
  HTTP for remote servers.
- **Treating resources like tools.** The model doesn't call a resource; the application decides
  when to read it.

## Recap

- MCP is an open standard for connecting AI apps to tools and data, so one server works in many apps.
- A host (the AI app) runs one client per server; the server offers the capabilities.
- Servers offer tools (the model decides), resources (the app decides) and prompts (the user decides).
- Messages are JSON-RPC 2.0; the specification's current version is 2026-07-28 (as of December 2026).
- Use stdio for local servers and Streamable HTTP for remote ones; SSE is deprecated.

**You now know what MCP is and how its parts fit together.** Next, lesson 11.2 builds the café's
inventory server with the official Python SDK.
