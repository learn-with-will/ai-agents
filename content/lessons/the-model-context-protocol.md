---
slug: the-model-context-protocol
title: "The Model Context Protocol"
topic: mcp
kind: concept
summary: "MCP is an open standard that connects AI applications to tools and data: hosts, clients and servers, what a server offers, and how they talk."
goal: "Explain what problem MCP solves, name its three roles and what a server can offer, and choose how a client and a server connect."
requires: [tool-use, built-in-tools]
youtube: ldk9phm3ofg
youtubeLength: "2:42"
aliases: [what-is-mcp, mcp-architecture]
tags: [mcp, protocol, tools, architecture]
related: [mcp-servers, mcp-clients, tool-use, built-in-tools]
---
## Why you need it

Three programs want to know the café's stock. The order assistant checks it before it orders. The owner would like to ask about
it in a chat app. A developer who looks after the café's code wants to see it in the code editor.

So far, each program needs its own version of the stock tool, written the way that program expects. Add supplier orders, and you
write everything three times again.

> **Model Context Protocol (MCP):** an open standard for how AI applications find and use tools and data that other programs
> offer.

With MCP you write the stock tool once, as a small server. Every application that speaks the protocol can use it. The project's
own [introduction](https://modelcontextprotocol.io/docs/getting-started/intro) compares it to USB-C: one connector for many
devices.

Anthropic published MCP in November 2024. It is now a project of the
[Agentic AI Foundation](https://aaif.io/projects/), and many products support it, among them ChatGPT, Claude and Visual Studio
Code.

## Hosts, clients and servers

The [specification](https://modelcontextprotocol.io/specification/2026-07-28) names three roles:

| Role | At the café |
|---|---|
| Host | the application with the model: a chat app, an editor, your agent |
| Client | the part of the host that talks to one server |
| Server | the program that offers the stock |

A host has one client for each server it is connected to. Here the owner asks a chat app about croissants:

```sequence
@steps
actor host: Chat app | host, with a model @primary
actor client: MCP client | inside the host @neutral
actor server: Inventory | MCP server @amber
host -> client: which tools does the server have?
client -> server: tools/list
server --> client: check_stock, record_delivery
= The host gives these to the model as ordinary tool definitions.
host -> client: the model asked for check_stock(croissant)
client -> server: tools/call check_stock
server --> client: 12 croissant left.
client --> host: the result
= It goes back to the model as a tool result, as in lesson 4.1.
```

> **You might think:** "MCP is a new way for a model to use tools."
>
> **Actually:** for the model, nothing changes. It sees a name, a description and inputs, and it asks for a call. MCP is the
> agreement between the application and the program that owns the tool.

## Tools, resources and prompts

A server can offer three kinds of things. They differ in who decides to use them:

| Feature | Who decides |
|---|---|
| Tools | the model |
| Resources | the application |
| Prompts | the person using it |

Tools are functions, such as `check_stock`. Resources are data to read, such as today's menu. Prompts are ready-made
instructions, such as "list the items that are running low", which a person picks from a menu. Many servers offer only tools, and
some hosts support only tools.

## Two ways to connect

> **Transport:** the way messages travel between an MCP client and a server.

The specification defines two:

- **stdio**, for a server on the same computer. The client starts the server as a program and talks to it through its input and
  output. No network is involved.
- **Streamable HTTP**, for a server somewhere on a network. It runs on its own, and many clients can use it.

Older tutorials mention a third one, HTTP with SSE. Streamable HTTP replaced it in 2025.

The messages themselves are small JSON texts in a format called JSON-RPC. You won't write them by hand, because the official
packages do that.

## When you need it

MCP helps when several applications should use the same tools, or when you want to use a server that someone else has written. If
only your own agent will ever check the stock, a Python function is simpler, and chapter 4 has everything you need.

## Common mistakes

- Thinking that MCP replaces tool calls. It sits between the application and the tool.
- Building a server that only one program will ever use.
- Following an old tutorial that uses SSE.
- Connecting to any server you find. It gets to see what the model sends, and its answers go into your agent's context. Lesson 11.3
  looks at trust.

## Recap

- MCP is an open standard that connects AI applications to tools and data.
- A host runs one client for each server.
- Servers offer tools, resources and prompts, chosen by the model, the application and the person.
- Use stdio for a server on the same computer and Streamable HTTP over a network.
- For tools that only your own agent uses, a plain function is enough.

Next, lesson 11.2 builds the café's inventory server.
