---
slug: prompt-caching-mechanics
title: "Prompt Caching Mechanics and Prefix Invalidation"
topic: cost-and-scale
kind: technique
summary: "Exploit prefix-based prompt caching to reuse tool definitions, documentation, and system instructions across repetitive agent turns."
tags: [caching, prompt-caching, anthropic, optimization]
related: [agent-economics, cost-reduction-levers, batch-api-processing]
---
> **In one line:** Prompt caching offers up to 90% discounts on input tokens by reusing identical prefixes across turns, provided static content precedes volatile data.

## The idea

In multi-turn agent systems, 80% to 95% of the input tokens sent on each turn are identical: the same detailed system prompt, the same 15 tool schemas, and the same accumulated earlier conversation history.

Frontier providers (notably Anthropic) offer **Prompt Caching**. When you designate cache breakpoints, the provider saves the key-value (KV) attention states of your prompt in server memory. Subsequent requests sharing that exact prefix read directly from cache:
- **Cost Reduction:** Cached input tokens cost **90% less** than standard input tokens.
- **Latency Reduction:** Reading pre-computed KV states cuts Time-to-First-Token by up to **80%**.

However, prompt caching relies on **strict byte-exact prefix matching**. If even a single character changes at byte position 50, every single token following byte position 50 misses the cache!

```text
[Static System Instructions] ──> [Tool Schemas (15 tools)] ──> [Dynamic User Request]
         │                                   │                                │
  (100% Cache Hit)                    (100% Cache Hit)                 (Cache Miss: Processed)
```

## See it

Structuring an Anthropic API call with explicit cache breakpoints:

```python
import anthropic

client = anthropic.Anthropic()

# Long system prompt and tool definitions cached with ephemeral breakpoint
response = client.messages.create(
    model="claude-3-5-sonnet-20241022",
    max_tokens=1024,
    system=[{
        "type": "text",
        "text": "You are a specialized coding agent...",
        "cache_control": {"type": "ephemeral"}
    }],
    tools=[{"name": "read_file", "description": "Reads file...", "input_schema": {"type": "object"}}],
    messages=[{"role": "user", "content": "Refactor auth.py"}]
)

print("Cache read tokens:", getattr(response.usage, "cache_read_input_tokens", 0))
```

## Go deeper

The single most common bug with prompt caching is **prefix contamination**. If you inject a dynamic timestamp (e.g. `Current time: 2024-11-17 10:14:02 UTC`) at the very top of your system prompt, every turn has a unique opening prefix, causing `cache_read_input_tokens` to stay at zero! To maximize cache hits, place static documentation and tools first, and push volatile variables (timestamps, user inputs) to the very end of the prompt.

> **Tip:** Keep JSON tool schemas deterministically ordered (e.g. sort keys) so dictionary serialization does not arbitrarily alter byte strings across requests.

## Watch out

- Placing dynamic timestamps, session IDs, or random numbers at the beginning of system prompts.
- Setting cache breakpoints on content smaller than the provider's minimum cache threshold (1,024 tokens on Anthropic).

## Remember

- Prompt caching cuts input token costs by up to 90% and slashes time-to-first-token.
- Caching operates on byte-exact prefix matching; a single modified byte invalidates downstream tokens.
- Structure prompts so invariant system instructions and tools come first, with volatile user data last.
