---
slug: cost-reduction-levers
title: "Architectural Levers for Cost Reduction"
topic: cost-and-scale
kind: technique
summary: "Apply architectural levers to slash agent expenses: prompt caching, model routing, context window pruning, and asynchronous batching."
tags: [cost, optimization, caching, routing]
related: [agent-economics, cost-per-task-metric, prompt-caching-mechanics]
---
> **In one line:** Slash agent operating costs by combining prompt caching, model routing, context window trimming, and batch processing.

## The idea

Reducing agent costs does not mean settling for inferior task performance. High-performing engineering teams deploy four synergistic architectural levers that cut expenses by 60% to 90% while preserving or even improving overall quality:

1. **Prompt Caching:** Cache stable system instructions, tool definitions, and reference documentation. Cached input tokens receive an 80% to 90% discount and cut latency dramatically.
2. **Dynamic Model Routing:** Route simple classification, routing, and schema verification steps to small, inexpensive models (e.g. Haiku), reserving frontier models (e.g. Sonnet) for difficult reasoning.
3. **Context Trimming & Windowing:** Prune obsolete tool results and intermediate scratchpads from the conversation history instead of re-sending raw JSON payloads across 20 turns.
4. **Asynchronous Batch API:** For offline evaluations, data ingestion, and non-interactive workflows, process requests via batch endpoints for an immediate 50% discount.

| Architectural Lever | Typical Cost Savings | Latency Impact | Implementation Complexity |
|---|---|---|---|
| **Prompt Caching** | 70% - 90% on input tokens | Significant reduction | Low (add cache headers) |
| **Model Routing** | 50% - 80% on simple turns | Faster overall throughput | Moderate (classifier triage) |
| **Context Pruning** | 30% - 50% on long runs | Prevents token accumulation | Moderate (history compressor) |
| **Batch API** | 50% flat discount | Async turnaround (hours) | Low (change endpoint) |

## See it

Implementing active context pruning to prevent history bloat:

```python
def prune_agent_history(messages: list, keep_last: int = 3) -> list:
    if len(messages) <= keep_last * 2:
        return messages
    pruned = [messages[0]]  # Keep original user directive
    for msg in messages[1:-keep_last * 2]:
        if msg["role"] == "user" and isinstance(msg["content"], list):
            compact = []
            for item in msg["content"]:
                if item.get("type") == "tool_result" and len(str(item.get("content", ""))) > 200:
                    compact.append({**item, "content": "[Pruned old output]"})
                else:
                    compact.append(item)
            pruned.append({"role": "user", "content": compact})
        else:
            pruned.append(msg)
    pruned.extend(messages[-keep_last * 2:])
    return pruned

print("Context pruning algorithm defined to eliminate quadratic history bloat.")
```

## Go deeper

The compounding power of combining these levers is dramatic. If you route 70% of your operational turns to Haiku, apply prompt caching to your Sonnet system prompts, and prune raw tool outputs after 3 turns, the aggregate cost per completed task drops by up to an order of magnitude compared to naive monolithic execution.

> **Tip:** Always profile before optimizing. Measure where your tokens are actually spent (input vs output, system prompt vs tool results) to target the biggest cost driver first.

## Watch out

- Pruning tool results that contain critical state variables needed in later steps.
- Putting volatile timestamps ahead of static tool definitions, invalidating the prompt cache.

## Remember

- Apply four core levers: prompt caching, model routing, context window pruning, and batch processing.
- Cache stable prefixes to unlock up to 90% discounts on ingested prompt tokens.
- Profile token expenditure across input, output, and tool results before deciding which lever to pull.
