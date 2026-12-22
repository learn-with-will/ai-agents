---
slug: research-agents
title: "Research agents"
topic: research
kind: concept
summary: "Agents that plan searches, read, find gaps and search again: the web search and web fetch tools, pause_turn, and knowing when to stop."
goal: "Describe the research loop, set up web search and web fetch with limits for a café question, continue a paused turn, and set a clear stopping rule."
requires: [built-in-tools, agentic-retrieval, loop-limits]
api: ["web_search_20260318", "web_fetch_20260318", "pause_turn"]
aliases: [research-agent-architecture, iterative-evidence-gathering]
tags: [research, web-search, web-fetch, server-tools]
related: [citations, project-supplier-research-agent, multi-agent-systems, data-exfiltration]
---
## Why you need it

> **Key idea:** some questions have no answer in your own data; the agent has to **find** it.

The café's oat-milk supplier has raised its prices again, and the owner wants options: "Find three
oat-milk suppliers that deliver to a small café, with prices and sources." Nothing in the café's
documents answers that. It takes searching the web, reading supplier pages, noticing what is still
missing (a minimum order, a delivery area) and searching again.

That's a **research agent**: an agent whose tools find and read information, and whose job ends in
a written answer with sources. This lesson covers how it works and when to stop it; lesson 21.2
covers citations, and project 21.3 builds the café's version.

## The research loop

> **Key idea:** plan, search, read, find the **gaps**, search again, then write.

Anthropic's post on its own research system (June 2025) describes the same rhythm. Research is
open-ended: the agent makes "decisions about which directions to pursue based on intermediate
findings", which "A linear, one-shot pipeline cannot handle". In the café's terms:

1. **Plan** what to look for: suppliers, prices, minimum orders, delivery.
2. **Search** with short queries.
3. **Read** the most promising pages, not just the search snippets.
4. **Find the gaps**: which supplier has no price yet?
5. **Search again** for exactly those gaps.
6. **Write up**, with a source for each fact and a clear note of what wasn't found.

Step 4 is what separates research from a single search. It's the same idea as replanning in lesson
12.2: the next step depends on what the last one found.

## Web search and web fetch

> **Key idea:** Anthropic **runs** these two tools; your code only turns them on and sets limits.

Lesson 4.4 introduced server tools. Two of them do research's heavy lifting:

| Tool | What it does |
|---|---|
| Web search | runs a search and returns results with sources |
| Web fetch | reads the full text of one page |

As of December 2026 the newest versions are `web_search_20260318` and `web_fetch_20260318`. You
add them to `tools` with a type and a name, no schema:

```python
# cafe/research.py (part 1 of 2)
import anthropic
from anthropic.types import Message, MessageParam, ToolUnionParam

client = anthropic.Anthropic()
RESEARCH_TOOLS: list[ToolUnionParam] = [
    {"type": "web_search_20260318", "name": "web_search", "max_uses": 8},
    {"type": "web_fetch_20260318", "name": "web_fetch", "max_uses": 4,
     "citations": {"enabled": True}},
]
RESEARCH_SYSTEM = (
    "You research suppliers for Corner Café, a small café. Plan your searches, search, "
    "read the most useful pages, then check what is still missing and search again. "
    "Stop when every part of the question is answered or you have searched 8 times. "
    "Cite a source for every fact, and say plainly what you could not find.")
```

`max_uses` caps how many times each tool may run in one turn. The web search page gives a sense of
scale: "Single-fact queries typically use 1–3 searches; comparative or multientity research can use
10 or more." Three suppliers with prices is comparative, so 8 searches is a deliberate ceiling.

Two more facts from the docs shape the design. Web search is billed per search on top of tokens,
while web fetch has "no additional charges beyond standard token costs" (chapter 19 has the numbers).
And for safety, web fetch only reads addresses already in the conversation: Claude "cannot fetch
URLs that appear only in its own output." Lesson 15.2 explains why that matters.

## Pausing and continuing

> **Key idea:** a long search turn can **pause**; you send it back unchanged to continue.

With server tools, the searching happens inside one API request: "A single request from your
application might trigger several web searches". On a long turn, the API may stop early with
`stop_reason: "pause_turn"`. Your code continues it by sending the paused reply back, as it is:

```python
# cafe/research.py (part 2 of 2)
def research(question: str, max_continues: int = 3) -> Message:
    messages: list[MessageParam] = [{"role": "user", "content": question}]
    response = client.messages.create(
        model="claude-opus-5-5", max_tokens=16000, system=RESEARCH_SYSTEM,
        tools=RESEARCH_TOOLS, messages=messages)
    for _ in range(max_continues):
        if response.stop_reason != "pause_turn":
            break
        messages.append({"role": "assistant", "content": response.content})  # unchanged
        response = client.messages.create(
            model="claude-opus-5-5", max_tokens=16000, system=RESEARCH_SYSTEM,
            tools=RESEARCH_TOOLS, messages=messages)
    return response
```

The docs' own example ends the continuation request with the paused assistant message, exactly like
this. "Unchanged" matters: search results carry an `encrypted_content` field, and "If
`encrypted_content` is missing or modified, the request fails with a 400 validation error."

This was checked with the course's stand-in model, scripted to pause once after two searches and
finish after a third. The stand-in recorded what the SDK sent:

```text
stop_reason: end_turn
request 1: 1 messages; tools sent: ['web_search_20260318', 'web_fetch_20260318']; blocks sent back: []
request 2: 2 messages; tools sent: ['web_search_20260318', 'web_fetch_20260318']; blocks sent back: ['server_tool_use', 'web_search_tool_result', 'server_tool_use', 'web_search_tool_result']
```

The second request carried the first one's searches and results back, untouched.

## Knowing when to stop

> **Key idea:** research has no natural end, so **you** define one.

A research agent can always search once more. Three kinds of stop work together:

- **A goal it can check:** "every part of the question is answered", spelled out in the prompt (three
  suppliers, each with a price, a minimum order and a source).
- **Hard limits:** `max_uses` per tool, `max_continues` for paused turns, and the step, time and token
  limits from lesson 5.3 around the whole job. Task budgets (lesson 5.3) suit long research too.
- **An honest exit:** when the limit comes first, the answer says what's missing instead of filling
  gaps with guesses.

Anthropic's research post put scaling rules in its prompts for the same reason. "Agents struggle to
judge appropriate effort for different tasks", so: "Simple fact-finding requires just 1 agent with
3-10 tool calls".

> **You might think:** "More searches means a better answer."
>
> **Actually:** searches cost money and fill the context with results (chapter 8). A clear goal and
> a cap beat an agent that keeps looking because nothing told it to stop.

## Common mistakes

- **No `max_uses`.** Without it, nothing in the request limits how many searches one turn runs.
- **Editing paused content.** Send a `pause_turn` reply back exactly as received; changed or missing
  `encrypted_content` is a 400 error.
- **Stopping at the snippets.** Search results are short; read the key pages with web fetch before
  writing facts down.
- **Filling gaps with guesses.** Tell the agent to say what it couldn't find; a research answer is
  only as good as its sources.

## Recap

- A research agent plans, searches, reads, finds gaps, searches again and writes up with sources.
- Web search and web fetch are server tools: Anthropic runs them, your code sets limits like
  `max_uses`.
- Web search is billed per search; web fetch only reads URLs already in the conversation.
- A long turn can end with `pause_turn`; send the reply back unchanged to continue.
- Define the stop: a checkable goal, hard limits, and an honest note of what wasn't found.

**You now know how a research agent works.** Next, lesson 21.2 makes its answers checkable with
citations.
