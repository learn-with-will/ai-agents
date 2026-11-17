---
slug: formatting-tool-results
title: "Formatting Compact and Informative Tool Results"
topic: tool-engineering-mcp
kind: technique
summary: "Format tool observations to maximize informational density while ruthlessly eliminating token waste and conversational clutter."
tags: [tools, observations, context, optimization]
related: [tool-description-engineering, input-schema-ergonomics, actionable-tool-errors]
---
> **In one line:** Return compact, structured, and informative tool results that provide high signal-to-noise ratios without bloating context.

## The idea

When an agent executes a tool, the return value is serialized into a string and sent back to the model in a `tool_result` block. This string becomes a permanent part of the context window for all remaining turns of the agent's life.

Returning raw, unfiltered API payloads (such as raw GitHub API JSON containing 80 unneeded user metadata fields, or raw HTML containing megabytes of CSS and SVG code) is an engineering disaster. It burns tokens, slows response latency, and distracts the model's attention.

**High-performance tool result formatting** requires:
- **Ruthless Filtering:** Strip out all keys that the agent does not specifically require to make its next decision.
- **Structural Density:** Return compact JSON or tabular Markdown rather than verbose prose.
- **Truncation with Notice:** If a database query returns 5,000 rows, return the top 10 rows and explicitly append a notice: `"[Showing 10 of 5,000 rows. Narrow query with filters.]"`.

| Raw Tool Return (Wasteful) | Formatted Tool Return (Optimized) | Token Savings |
|---|---|---|
| Full HTML page (45,000 tokens) | Extracted main article text (850 tokens) | 98% savings |
| Unfiltered Stripe JSON response | `{"charge_id": "ch_1", "status": "succeeded"}` | 92% savings |
| 500 rows of raw SQL results | Markdown table of top 5 rows + count | 95% savings |

## See it

Sanitizing and compacting a database query result before returning to the model:

```python
def execute_query_tool(sql_query: str) -> str:
    raw_rows = db.execute(sql_query) # e.g. list of 200 row dictionaries
    total_count = len(raw_rows)
    
    if total_count == 0:
        return "Query executed successfully: 0 rows returned."
        
    # Cap output to top 5 rows to preserve context tokens
    sample_rows = raw_rows[:5]
    
    # Extract only primary columns, discarding verbose audit fields
    compact_data = [
        {"id": r["id"], "status": r["status"], "created_at": r["created_at"]}
        for r in sample_rows
    ]
    
    result_text = json.dumps(compact_data, indent=None)
    if total_count > 5:
        result_text += f"\n[Note: Truncated. Showing 5 of {total_count} total records.]"
    return result_text
```

## Go deeper

Compact JSON (generated with `json.dumps(obj, separators=(',', ':'))`) removes unnecessary whitespace and indentation, saving up to 25% of token usage on large data structures compared to pretty-printed JSON.

> **Tip:** If the agent needs to inspect a huge file, provide a tool that supports pagination (e.g. `read_file_lines(path, start_line, end_line)`) rather than forcing the model to ingest the whole file at once.

## Watch out

- Returning empty strings on success; the model needs explicit confirmation like `"Status: 200 OK"`.
- Returning raw Python object repr strings (`<Object at 0x7f... >`) that provide zero semantic value.

## Remember

- Tool observations permanently consume context tokens for all remaining turns.
- Filter out unneeded metadata keys and truncate large collections with informative notices.
- Use compact JSON or markdown tables to maximize signal-to-noise ratio in observations.
