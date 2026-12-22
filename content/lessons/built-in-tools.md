---
slug: built-in-tools
title: "Built-in tools"
topic: tools
kind: task
summary: "Tools your code runs, tools Anthropic runs (web search, web fetch, code execution) and tools Anthropic defines for you to run, plus pause_turn."
goal: "Tell client, server and Anthropic-schema tools apart, add web search to a request, read its result blocks and continue a turn that pauses."
requires: [tool-use, tool-schemas]
api: ["web_search", "server_tool_use", "pause_turn"]
aliases: [client-vs-server-tools, server-tools]
tags: [server-tools, web-search, code-execution, pause-turn]
related: [tool-use, the-agent-loop, sandboxes, research-agents]
---
## Why you need it

> **Key idea:** some tools you **write**; others Anthropic runs for you.

The café's owner wants to know which oat milks baristas recommend for latte art. The answer is on
the web, not in `shop.py`. You could write a `search_web` tool yourself: pick a search provider,
get a key, fetch pages, clean the HTML. Or you can switch on a tool that Anthropic has already
built and runs on its own servers.

So far every tool in this chapter ran in your program. This lesson sorts tools by **where the code
runs**, which decides who writes it, who pays for it and what your loop has to do.

## Three kinds of tool

> **Key idea:** the question is always "**who runs** the code?"

Anthropic's documentation puts it in one line: "Tools differ primarily by where the code runs."

| Kind | Who defines it / who runs it |
|---|---|
| Your own tools | you / your code (`get_menu`, `check_stock`) |
| Anthropic-schema tools | Anthropic / your code (bash, text editor, memory) |
| Server tools | Anthropic / Anthropic (web search, web fetch, code execution) |

> **Client tool:** a tool whose calls your application runs and answers with a `tool_result`;
> both your own tools and Anthropic-schema tools are client tools.

> **Server tool:** a tool that Anthropic runs on its own infrastructure; its result arrives in
> Claude's reply, with no `tool_result` from you.

**Anthropic-schema tools** sit in the middle. Anthropic publishes their definition and trains
Claude on it, so you declare them by a dated `type` instead of writing a schema, for example
`{"type": "memory_20250818", "name": "memory"}`. But they are still client tools: the memory tool's
page says "Claude only requests memory operations. Your application runs each request against
storage you control". The bash and text editor tools work the same way. Lesson 9.2 uses the memory
tool.

## Server tools

> **Key idea:** a server tool runs **inside** the request; you read what happened.

Anthropic's server tools, as of December 2026, include:

- **Web search:** searches the web and returns results with their sources.
- **Web fetch:** reads the full text of a page or PDF whose address is already in the conversation.
- **Code execution:** runs code in a sandbox (a closed-off container) that Anthropic hosts.

You add one by its type, with no schema and no handler. Newer versions get new dated types: the
web search page lists `web_search_20260209`, which added "dynamic filtering" (Claude writes code to
filter results before they fill its context), and `web_search_20260318`, the newest version as of
December 2026. Check the tool's page for the current one.

When a server tool runs, Claude's reply contains a `server_tool_use` block (its `id` starts with
`srvtoolu_`) and a result block such as `web_search_tool_result` right after it. The docs: "Unlike
client `tool_use` blocks, you don't need to respond with a `tool_result`." The answer that follows
can carry citations: links to the pages it used (lesson 21.2).

## Costs

> **Key idea:** server tools can cost **more** than their tokens.

Each tool's page has a "Usage and pricing" section, and they differ:

- **Web search** is charged per search, on top of the tokens, and its results count as input
  tokens. `max_uses` caps the searches in one request.
- **Web fetch** has "no additional charges beyond standard token costs", but a long page adds a lot
  of tokens.
- **Code execution** is free when web search or web fetch (version 20260209 or later) is in the
  same request. On its own, it's billed by execution time, after a monthly free allowance.

Check the current prices on each tool's page and in the pricing page before you switch a tool on
for real customers. Chapter 19 looks at agent costs in detail.

## Pauses

> **Key idea:** a long server-side turn can **pause**; you send it back to continue.

A single request with a server tool can run several searches before replying. That loop runs on
Anthropic's side, and it has an iteration limit. When it's hit, the reply comes back with
`stop_reason: "pause_turn"` instead of `"end_turn"`.

> **pause_turn:** a stop reason meaning a server-side tool loop paused before finishing; send the
> reply back unchanged, with the same tools, to let Claude continue.

The docs' rules for continuing: pass the paused response back as it is, include the same tools,
expect that it can pause again, and cap how many times you continue.

## Try it

This function asks a question with web search switched on, and continues if the turn pauses:

```python
# cafe/search.py
import anthropic
from anthropic.types import MessageParam, ToolUnionParam

client = anthropic.Anthropic()
WEB_SEARCH: ToolUnionParam = {
    "type": "web_search_20260318", "name": "web_search", "max_uses": 3,
}


def search(question: str) -> str:
    messages: list[MessageParam] = [{"role": "user", "content": question}]
    text = ""
    for _ in range(5):  # a paused turn can pause again; cap the continuations
        response = client.messages.create(
            model="claude-opus-5-5", max_tokens=16000,
            tools=[WEB_SEARCH], messages=messages,
        )
        messages.append({"role": "assistant", "content": response.content})
        print(response.stop_reason, [b.type for b in response.content])
        text = "".join(b.text for b in response.content if b.type == "text")
        if response.stop_reason != "pause_turn":
            break
    return text
```

On a pause, the paused reply is appended and the same request goes out again; the conversation
now ends with Claude's own message, and Claude carries on from there. Any other stop reason ends
the loop. `max_uses: 3` keeps the cost of one question small.

Web search is billed per search, so running this costs a little more than the earlier lessons:
`search("Which oat milks do baristas recommend for latte art?")`. The `print` line shows which
blocks each reply contains. This is what it printed in a test where the turn paused once:

```text
pause_turn ['thinking', 'server_tool_use', 'web_search_tool_result']
end_turn ['thinking', 'text']
```

In a real run, the number of searches, whether the turn pauses and the answer all depend on Claude
and the web. The answer's text blocks may carry citations as well.

## Common mistakes

- **Answering a server tool with a `tool_result`.** Server tools need nothing from you; only
  client tools do.
- **Treating `pause_turn` as the end.** The work isn't finished: send the reply back with the same
  tools.
- **Assuming Anthropic-schema tools run themselves.** Bash, text editor and memory calls are
  executed by your code, like your own tools.
- **Switching on web search without a limit.** Each search costs extra; set `max_uses`.
- **Using an old tool version from a tutorial.** Server tools get new dated types; check the
  tool's page for the current one.

## Recap

- Tools differ by where the code runs: your tools and Anthropic-schema tools run in your program,
  server tools run on Anthropic's side.
- Server tools (web search, web fetch, code execution) are declared by a dated `type`; their calls
  and results arrive as `server_tool_use` and result blocks, with no `tool_result` from you.
- Server tools can add their own charges; read each tool's pricing section and cap web search with
  `max_uses`.
- `pause_turn` means the server-side loop paused: resend the reply with the same tools, a limited
  number of times.

**You now know the three kinds of tool and how server tools fit into a request.** Next, lesson 5.1
puts tool calls into the loop that turns the café's assistant into an agent.
