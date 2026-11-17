---
slug: context-management-tactics
title: "Sliding Windows, Summarization, and Pruning"
topic: context-and-memory
kind: technique
summary: "Implement active context management strategies: rolling message windows, intermediate LLM summarization, and observation pruning."
tags: [context, management, summarization, pruning]
related: [context-bloat-and-degradation, memory-taxonomies, memory-compaction]
---
> **In one line:** Keep transcripts lean and focused using rolling sliding windows, periodic summarization, and historical observation pruning.

## The idea

To run long-horizon agents that execute dozens of steps without crashing into context limits or cost ceilings, you must implement **active context management**.

Three primary strategies maintain a clean working memory:
1. **Sliding Window:** Keep the initial system prompt and user objective intact, but only retain the most recent $K$ turns (e.g. the last 6 turns). Older intermediate turns are dropped.
2. **Transcript Summarization:** When the transcript exceeds a token threshold, trigger a background LLM call that condenses older turns into an executive summary block.
3. **Observation Pruning (Scratchpad Clearing):** Older tool results containing verbose data are stripped or replaced with lightweight placeholders (e.g. `"[Table data read; 4 rows processed]"`), preserving the model's actions while discarding the bulk payload.

| Tactic | How It Works | Information Retained | Complexity |
|---|---|---|---|
| **Sliding Window** | Truncates messages older than $K$ turns | Only recent steps | Simplest |
| **Summarization** | Condenses older turns into a text digest | High-level synthesis | Moderate |
| **Observation Pruning** | Clears payloads of historical tool results | Action trail without data | Highly effective |

## See it

Implementing historical observation pruning to reclaim context tokens:

```python
def prune_historical_observations(messages: list, keep_recent: int = 3) -> list:
    '''Replaces verbose tool results in older turns with compact stubs.'''
    pruned = []
    total_turns = len(messages)
    
    for idx, msg in enumerate(messages):
        # Always preserve recent turns without alteration
        if idx >= total_turns - (keep_recent * 2):
            pruned.append(msg)
            continue
            
        if msg["role"] == "user" and isinstance(msg["content"], list):
            new_content = []
            for block in msg["content"]:
                if block.get("type") == "tool_result" and len(str(block.get("content", ""))) > 200:
                    new_block = dict(block)
                    new_block["content"] = "[Output pruned to save context budget]"
                    new_content.append(new_block)
                else:
                    new_content.append(block)
            pruned.append({"role": "user", "content": new_content})
        else:
            pruned.append(msg)
    return pruned
```

## Go deeper

Notice that observation pruning preserves the `tool_use_id` and the metadata indicating that a tool was called. This keeps the causal conversation valid—the model still sees that it called `query_database` and received data—without forcing the model to re-read the 5,000 tokens of raw data on every subsequent step.

> **Tip:** Never prune the original user prompt or the first planning step. The root objective must always remain visible to prevent goal drift.

## Watch out

- Pruning messages aggressively so that the model forgets crucial facts discovered early in the run.
- Severing the alternating role pattern while truncating historical messages.

## Remember

- Active context management prevents runaway token costs and keeps agent attention focused.
- Observation pruning strips heavy historical payloads while preserving the causal action trace.
- Always preserve the original user goal and the most recent execution turns intact.
