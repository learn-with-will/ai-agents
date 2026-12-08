---
slug: context-management
title: "Context management"
topic: context
kind: task
summary: "Keep an agent's context small: trim history at safe points, let the API clear old tool results, and summarize long conversations with compaction."
goal: "Trim a conversation without breaking tool pairs, turn on the API's tool result clearing, and choose between trimming, clearing and compaction."
requires: [long-contexts, parallel-tool-calls]
api: ["context_management", "clear_tool_uses_20250919", "compaction"]
aliases: [context-management-tactics, memory-compaction]
tags: [context, context-editing, compaction, python]
related: [long-contexts, context-window, long-term-memory, prompt-caching]
---
## Why you need it

> **Key idea:** if nothing ever leaves the context, the agent gets **slower**, dearer and less sharp.

The counter tablet runs the order assistant all day for the staff. Lesson 8.2 showed what piles up:
stock checks for orders long gone, menus from the morning, thinking from finished tasks. Each request
resends all of it, so the day's last requests are the biggest, the most expensive and, by Anthropic's
account of context rot, not the most accurate.

Managing context means deciding what leaves. There are three ways, and they combine:

| Way | Who does it |
|---|---|
| Trimming: drop old turns | your code |
| Clearing: remove old tool results | the API, by your rules |
| Compaction: replace old turns with a summary | the API (beta) or your code |

## Trimming

> **Key idea:** cut only where a **customer** message starts, never inside a tool round trip.

The simplest move is to keep only the last few customer messages and everything after them. The
catch is where you cut. A `tool_result` must directly follow its `tool_use` (lesson 5.1), and the
conversation must start with a user message. Cut in the wrong place and the next request fails.

The safe places are the customer's own messages: user messages whose content is plain text. Tool
results are also user messages, but their content is a list of blocks.

```python
# cafe/trim.py
from anthropic.types import MessageParam


def customer_turns(messages: list[MessageParam]) -> list[int]:
    """Positions of the customer's own messages (not tool results)."""
    return [i for i, m in enumerate(messages)
            if m["role"] == "user" and isinstance(m["content"], str)]


def trim(messages: list[MessageParam], keep: int) -> list[MessageParam]:
    """Keep the last `keep` customer messages and everything after them."""
    starts = customer_turns(messages)
    if len(starts) <= keep:
        return messages
    return messages[starts[-keep]:]
```

Every cut starts at a customer message, so it never separates a tool call from its result, and the
trimmed list still begins with a user turn. Trimming forgets: anything the customer said before the
cut is gone. That's fine for the counter tablet, where each order stands alone, and wrong for a long
task where early facts matter. There, summarize instead.

## Try it

Run `trim` on the conversation from project 5.5. It held 19 messages at the end, with the customer's
five messages at positions 0, 6, 10, 14 and 16:

```python
# try_trim.py
from cafe.trim import customer_turns, trim

# messages: the conversation list from project 5.5, after the five test orders
print("customer turns at:", customer_turns(messages))
short = trim(messages, keep=2)
print(len(short), "messages; first:", short[0]["content"])
print([m["role"] for m in short])
```

The output, from a run of the project's conversation:

```text
customer turns at: [0, 6, 10, 14, 16]
5 messages; first: Is the croissant nut-free?
['user', 'assistant', 'user', 'assistant', 'user']
```

The last two customer messages and their replies remain: 5 messages instead of 19, and a valid
conversation. To use it, call `trim` on the list before each request, or trim once when a count from
`count_tokens` (lesson 8.1) passes a limit you choose.

## Clearing tool results

> **Key idea:** **context editing** lets the API drop old tool results for you, by rules you set.

Anthropic's API can do a gentler kind of trimming on the server: remove old tool results but keep
the rest of the conversation. The feature is called **context editing**, and as of December 2026 it
is in beta, so it uses the `client.beta` client and a beta header. Per the docs, the API "clears the
oldest tool results in chronological order" and "replaces each cleared result with placeholder
text", so Claude knows something was removed.

```python
# cafe/edited_request.py
import anthropic
from anthropic.types.beta import BetaMessage, BetaMessageParam
from cafe.prompts import SYSTEM_PROMPT_WITH_EXAMPLES
from cafe.tools import TOOLS

client = anthropic.Anthropic()


def create(messages: list[BetaMessageParam]) -> BetaMessage:
    return client.beta.messages.create(
        model="claude-opus-5-5", max_tokens=16000,
        system=SYSTEM_PROMPT_WITH_EXAMPLES, tools=TOOLS, messages=messages,
        betas=["context-management-2025-06-27"],
        context_management={"edits": [{
            "type": "clear_tool_uses_20250919",
            "trigger": {"type": "input_tokens", "value": 30_000},
            "keep": {"type": "tool_uses", "value": 3},
            "exclude_tools": ["place_order"],
        }]},
    )
```

Three settings shape it. The docs give their defaults:

| Setting | Default |
|---|---|
| `trigger`: when clearing starts | 100,000 input tokens |
| `keep`: recent tool uses to keep | 3 |
| `exclude_tools`: never cleared | none |

The café clears earlier, at 30,000 tokens (a number chosen for the café, not from the docs), and never
clears `place_order` results, which say what was actually ordered. Two more options exist:
`clear_tool_inputs` also removes the tool calls' inputs, and `clear_at_least` sets a minimum to clear.
That matters because, per the docs, clearing "invalidates cached prompt prefixes" (chapter 19), so a
clear should be worth it.

## Compaction

> **Key idea:** compaction replaces old turns with a **summary** instead of dropping them.

When early details matter, summarize them. The compaction page describes it: "Compaction replaces the
older turns of a conversation with a summary that Claude writes on the server, so you need no
summarization code of your own." As of December 2026 it's in beta, in two forms:

- **Compaction on demand** (beta header `compact-2026-09-04`): you ask for a summary when you decide,
  then send it back in place of the turns it covers. The docs recommend it "wherever it is available".
- **Compaction at a token threshold** (beta header `compact-2026-01-12`): the API summarizes inside an
  ordinary request when the input reaches your trigger; by default "compaction starts at 150,000 input
  tokens".

Anthropic's engineering article on context engineering calls compaction "the first lever" for long
tasks, and calls tool result clearing "one of the safest lightest touch forms of compaction". For the
café's counter tablet, trimming and clearing are enough; the research agent in chapter 21 is where
summaries earn their keep.

## Common mistakes

- **Cutting inside a tool round trip.** A `tool_result` without its `tool_use` makes the next request
  fail. Cut only at customer messages.
- **Clearing results you still need.** Exclude tools whose results record decisions, like
  `place_order`.
- **Clearing a little, often.** Each clear invalidates the prompt cache; use `clear_at_least` so a
  clear is worth it.
- **Trusting a summary with exact values.** A summary can drop details. Keep exact facts (an order, a
  total) in tool results you never clear, or in memory (chapter 9).

## Recap

- Three ways to shrink context: trim old turns, clear old tool results, compact old turns into a summary.
- Trim only at customer messages, so tool calls and results stay together.
- Context editing (beta) clears the oldest tool results by your `trigger`, `keep` and `exclude_tools`.
- Compaction (beta) summarizes old turns on the server, on demand or at a token threshold.
- Clearing breaks the prompt cache, so clear in large enough steps.

**You now know how to keep an agent's context small and useful.** Next, chapter 9 looks at what an
agent should remember between conversations, starting with lesson 9.1.
