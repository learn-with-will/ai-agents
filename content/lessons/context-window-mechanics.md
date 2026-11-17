---
slug: context-window-mechanics
title: "Context Windows and Token Accumulation"
topic: context-and-memory
kind: concept
summary: "Understand the finite token capacity of context windows and how multi-turn agent execution accumulates tokens exponentially."
tags: [context, tokens, memory, capacity]
related: [statelessness-and-history, context-bloat-and-degradation, context-management-tactics]
---
> **In one line:** Every token in the system prompt, conversation history, tool definitions, and tool outputs shares one finite context window.

## The idea

The **context window** represents the maximum quantity of tokens an LLM can ingest in a single forward pass. While modern frontier models boast large context windows (such as 1M tokens in Claude Opus 5 and Sonnet 5), context is neither infinite nor free.

In an autonomous agent, the context window is not just conversational history; it holds:
1. **System Prompt:** Core instructions and behavioral policies.
2. **Tool Definitions:** The full JSON Schemas of all available functions.
3. **Execution Transcript:** The alternating history of thoughts, tool invocations, and tool results.
4. **Retrieved Documents:** External documents or search results fetched during runtime.

| Context Component | Typical Token Share | Growth Dynamic Across Turns |
|---|---|---|
| **System Prompt** | 500 – 2,000 tokens | Constant (static prefix) |
| **Tool Schemas** | 1,000 – 5,000 tokens | Constant (static prefix) |
| **User Query** | 50 – 500 tokens | Constant (turn 1 entry) |
| **Execution Transcript** | 5,000 – 100,000+ tokens | Monotonically increasing per turn |

## See it

Measuring token accumulation across sequential agent turns:

```python
def estimate_transcript_tokens(client, messages: list) -> int:
    # Use count_tokens to inspect exact usage before calling create
    token_count = client.messages.count_tokens(
        model="claude-opus-5",
        messages=messages
    )
    return token_count.input_tokens

# Turn 1: Initial query
messages = [{"role": "user", "content": "Investigate cluster health."}]
print("Turn 1 Tokens:", estimate_transcript_tokens(client, messages))

# Simulate 5 turns of tool execution observations
for turn in range(5):
    messages.append({"role": "assistant", "content": "Checking pod metrics..."})
    messages.append({"role": "user", "content": "Pod metrics payload (1,200 tokens)"})
    print(f"Turn {turn + 2} Tokens:", estimate_transcript_tokens(client, messages))
```

## Go deeper

Because LLM self-attention operates across all pairwise token combinations, processing very large contexts incurs quadratic or linear computational scaling depending on the attention architecture. This directly translates into higher time-to-first-token (TTFT) latency and increased cost on every subsequent step of an agent run.

> **Tip:** Call `client.messages.count_tokens()` during development to profile which tools or prompt sections consume the largest share of your context window.

## Watch out

- Assuming a 1M token context window means you can dump unbounded database dumps without paying significant latency and cost penalties.
- Forgetting that tool definitions consume context tokens on every single turn, even if the tools are never invoked.

## Remember

- The context window holds system instructions, tool schemas, conversation history, and observations.
- Token count grows with every execution turn, increasing request latency and inference spend.
- Measure token accumulation proactively to identify bloated tool schemas and excessive observation outputs.
