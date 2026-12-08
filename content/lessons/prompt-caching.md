---
slug: prompt-caching
title: "Prompt caching"
topic: cost-and-speed
kind: task
summary: "Let the API reuse the unchanged start of each request: cache_control, the tools-system-messages order, minimum length, and how to check it worked."
goal: "Add prompt caching to the café's agent loop, explain what makes a cache hit and what breaks one, and confirm it from the usage fields."
requires: [agent-costs]
api: ["cache_control", "cache_read_input_tokens", "cache_creation_input_tokens"]
aliases: [prompt-caching-mechanics]
tags: [cost, caching, latency, tokens]
related: [agent-costs, cost-levers, batch-processing, context-management]
---
## Why you need it

> **Key idea:** most of every request is the **same** as the last one; caching stops paying full price for it.

Lesson 19.1 showed that each step of the loop resends the system prompt, the tools and the whole
conversation. That resending is unavoidable: the model keeps nothing between requests. But the API
can **cache** the start of a request it has seen recently, and charge much less for it the next
time. Anthropic's cost guide puts it first among all levers: "Turn on prompt caching before any other
lever".

## How the cache works

> **Key idea:** the cache matches a **prefix**: the request from its start up to a marked point.

> **Prompt caching:** the API's reuse of the unchanged beginning of a request (the prefix) that a
> recent request already sent, billed at a lower rate.

Every request is read in a fixed order. The caching page: "Prompt caching covers the full prefix:
`tools`, `system`, and `messages` (in that order), up to and including the block designated with
`cache_control`." You mark that point with `cache_control`. On the next request, if everything up to
that point is byte-for-byte the same, the API reads it from the cache.

The cache doesn't last forever: "By default, the cache has a 5-minute lifetime. The cache is
refreshed for no additional cost each time the cached content is used." A one-hour lifetime is
available at a higher write price, for gaps longer than five minutes between requests.

## Prices

> **Key idea:** writing to the cache costs a **little** more; reading from it costs much less.

From the pricing page, as of December 2026:

| Operation | Price |
|---|---|
| 5-minute cache write | 1.25 × the input price |
| 1-hour cache write | 2 × the input price |
| Cache read on Opus 5.5 and Sonnet 5.5 | 0.05 × the input price |
| Cache read on most other models | 0.1 × the input price |

The page sums up when it pays off: a 5-minute cache saves money "after one cache read", a 1-hour cache
"after two cache reads". An agent loop reads the same prefix on every step, so it pays off from the
second step.

## Turning it on

> **Key idea:** one field for the **conversation**, one breakpoint for the fixed system prompt.

There are two ways to mark the cache point, and they combine. **Automatic caching** is one field at
the top level of the request: "The system automatically applies the cache breakpoint to the last
cacheable block", and in a conversation "the cache point moves forward automatically as
conversations grow." An **explicit breakpoint** puts
`cache_control` on a particular block. The docs suggest exactly this pairing: "use an explicit
breakpoint to cache your system prompt, while automatic caching handles the conversation".

```python
# cafe/cached_request.py (part 1 of 2)
from anthropic.types import Message, MessageParam, TextBlockParam, Usage
from cafe.order_assistant import client
from cafe.prompts import SYSTEM_PROMPT_WITH_EXAMPLES
from cafe.tools import TOOLS

SYSTEM: list[TextBlockParam] = [{"type": "text", "text": SYSTEM_PROMPT_WITH_EXAMPLES,
                                 "cache_control": {"type": "ephemeral"}}]


def ask_cached(messages: list[MessageParam]) -> Message:
    return client.messages.create(
        model="claude-opus-5-5", max_tokens=16000,
        tools=TOOLS, system=SYSTEM, messages=messages,
        cache_control={"type": "ephemeral"},  # automatic: moves along with the conversation
    )
```

The system prompt is now a list with one text block, because `cache_control` sits on a block.
`"ephemeral"` is the cache type; with no `ttl`, it's the 5-minute cache. A request may hold up to
four breakpoints; this one uses two.

**The minimum.** "Shorter prompts cannot be cached, even if marked with `cache_control`." As of
December 2026 the minimum is 512 tokens for Opus 5.5, Sonnet 5.5 and Haiku 5.5, more for some older
models. Below it there's no error: the request simply isn't cached. The café's tools and system
prompt together are a few hundred words, so check the usage fields to see whether they're cached.

## Checking it worked

> **Key idea:** the **usage** fields say exactly what was cached.

Three fields split the input: `cache_read_input_tokens` (read from the cache),
`cache_creation_input_tokens` (written to it now) and `input_tokens` (after the last breakpoint,
not cached). Their sum is everything Claude read.

```python
# cafe/cached_request.py (part 2 of 2)
def cache_report(usage: Usage) -> str:
    read = usage.cache_read_input_tokens or 0
    written = usage.cache_creation_input_tokens or 0
    total = read + written + usage.input_tokens
    return f"{total:,} input tokens: {read:,} read from cache, {written:,} written, " \
           f"{usage.input_tokens:,} not cached"
```

## Try it

Ask a two-step question ("Do you have tea?": a stock check, then an answer) through `ask_cached` and
print the report for each request. With your key, the numbers are Claude's. The course checked the
code against its stand-in model: the request the SDK sent really had both `cache_control` marks, but
the stand-in can't cache, so the usage numbers below were **scripted** to show the pattern, then
priced by `cafe/costs.py`:

```text
request 1: 2,140 input tokens: 0 read from cache, 2,100 written, 40 not cached
  cost $0.01186, without caching $0.00976
request 2: 2,320 input tokens: 2,100 read from cache, 150 written, 70 not cached
  cost $0.00205, without caching $0.00988
```

The first request pays the write premium and costs a little more than without caching. From the
second on, the prefix is read at a twentieth of the input price on Opus 5.5. If you see
`cache_read_input_tokens` at zero on every request, something is breaking the cache.

## What breaks the cache

> **Key idea:** any **change** before the breakpoint means a new prefix, and no hit.

The caching page lists what invalidates which part. The ones agents trip over:

- **Tool definitions:** changing a name, description or parameter "invalidates the entire cache".
- **`tool_choice`:** changes "only affect message blocks", but they do invalidate those.
- **Anything that changes per request** placed early: a timestamp or a request id in the system
  prompt makes every prefix new.
- **Effort and thinking settings:** changing them can invalidate the cached messages.

Keep the fixed parts fixed and first (tools, then the system prompt), and put anything that changes
after the last breakpoint.

## Common mistakes

- **A timestamp in the system prompt.** It changes every request, so nothing after it is ever cached.
- **A prefix below the minimum.** No error, no caching; check `cache_creation_input_tokens`.
- **Changing tools between steps.** Adding or editing a tool invalidates the whole cache.
- **Not checking the usage fields.** Caching that silently doesn't happen looks just like caching
  that does, until the bill arrives.

## Recap

- Caching reuses an unchanged prefix (tools, system, messages, in that order) up to a `cache_control`
  mark, for 5 minutes by default.
- Writes cost 1.25 × the input price (5 minutes); reads cost 0.05 × on Opus 5.5 and Sonnet 5.5.
- Use automatic caching for the conversation and an explicit breakpoint on the system prompt.
- Prefixes under the minimum (512 tokens on the current models) aren't cached, silently.
- Check `cache_read_input_tokens`; anything that changes early in the request breaks the cache.

**You now know how to make every step after the first much cheaper.** Next, lesson 19.3 goes through
the other cost levers in order.
