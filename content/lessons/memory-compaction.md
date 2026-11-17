---
slug: memory-compaction
title: "Memory Compaction and Entity Extraction"
topic: context-and-memory
kind: technique
summary: "Compact long-running agent state using automated entity extraction, hierarchical summarization, and memory pruning."
tags: [memory, compaction, extraction, optimization]
related: [memory-taxonomies, context-management-tactics, episodic-memory-stores]
---
> **In one line:** Memory compaction transforms verbose multi-turn transcripts into structured entity tables and condensed milestone digests.

## The idea

Long-running autonomous agents (such as automated software engineers working across days or multi-session personal assistants) cannot maintain raw message arrays indefinitely. Eventually, token costs, context saturation, and attention distraction necessitate **memory compaction**.

Compaction is an active consolidation pipeline:
1. **Milestone Extraction:** Identifying completed subtasks and replacing their detailed tool logs with a high-level outcome summary.
2. **Entity Distillation:** Extracting discovered facts (file paths, bug root causes, verified credentials) into a structured key-value state block.
3. **Transcript Pruning:** Discarding the intermediate back-and-forth turns, leaving only the original goal, the consolidated state block, and the current active task.

| Raw Transcript (Uncompacted) | Compacted State Block |
|---|---|
| 45 turns of `read_file`, `grep`, and compile logs | "Inspected `auth.py`. Found missing null check on line 42." |
| 15 failed database connection attempts | "Database endpoint requires SSL mode `require`." |
| 80,000 accumulated tokens ($0.40 / turn) | 1,200 consolidated tokens ($0.006 / turn) |

## See it

Executing an automated compaction step when context reaches a watermark:

```python
def compact_transcript(client, messages: list) -> list:
    compaction_prompt = (
        "Summarize the technical progress so far in 3-4 bullet points. "
        "List all discovered file paths, verified bug causes, and remaining open tasks. "
        "Omit all conversational filler and failed dead-end attempts."
    )
    summary_resp = client.messages.create(
        model="claude-haiku-4-5",  # Use fast/cheap model for compaction
        max_tokens=500,
        messages=messages + [{"role": "user", "content": compaction_prompt}]
    )
    
    # Rebuild transcript: keep original user goal, inject summary, resume
    original_goal = messages[0]
    consolidated_turn = {
        "role": "user",
        "content": f"[Previous progress consolidated]:\n{summary_resp.content[0].text}"
    }
    return [original_goal, consolidated_turn]
```

## Go deeper

Notice the model selection in the compaction step: use a lightweight, fast model like **Claude Haiku 4.5** to perform transcript summarization and entity extraction. Using your flagship reasoning model to summarize logs is an unnecessary expense.

> **Tip:** Trigger compaction at a defined watermark (e.g. whenever context reaches 75% of your target budget), rather than waiting until the model hits a hard token limit.

## Watch out

- Over-compacting and dropping subtle error messages that the agent still needs to resolve the task.
- Allowing compaction summaries to hallucinate details that were not present in the original transcript.

## Remember

- Compaction replaces verbose multi-turn execution logs with concise milestone summaries.
- Extract concrete entities (paths, findings, verified facts) into structured state blocks.
- Use lightweight, cost-effective models like Haiku 4.5 to perform background compaction.
