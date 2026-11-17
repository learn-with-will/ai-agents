---
slug: parallel-tool-calls
title: "Handling Multiple Tool Calls in One Turn"
topic: tools-and-loop
kind: technique
summary: "Process parallel tool calls emitted in a single turn, executing functions concurrently and returning all results together."
tags: [tools, concurrency, parallel, performance]
related: [building-the-while-loop, the-tool-round-trip, loop-limits-and-guardrails]
---
> **In one line:** When a model requests multiple tools in a single turn, execute them concurrently and return all tool_result blocks in one user message.

## The idea

Frontier models possess the ability to emit multiple `tool_use` blocks within a single assistant turn. For example, if asked "What is the weather in Tokyo and Paris?", the model will emit two separate `tool_use` blocks simultaneously rather than waiting for two sequential turns.

Your runtime code must handle this correctly:
1. Iterate through all `ToolUseBlock` elements in the response content.
2. Execute each tool. Because independent tool calls have no shared state, you can execute them concurrently using thread pools or `asyncio.gather`.
3. Package all resulting `tool_result` blocks into a **single user message** and return them together.

| Execution Mode | Latency for 3 Independent Calls | Complexity |
|---|---|---|
| **Sequential Turns** | 3 model round trips + 3 tool latencies | Simplest |
| **Batch Single Turn** | 1 model round trip + sum of 3 tool latencies | Moderate |
| **Parallel Single Turn** | 1 model round trip + max(tool latencies) | High performance |

## See it

Executing multiple tool requests concurrently with Python's `ThreadPoolExecutor`:

```python
from concurrent.futures import ThreadPoolExecutor

def handle_assistant_turn(response, dispatch_map: dict) -> dict:
    tool_blocks = [b for b in response.content if b.type == "tool_use"]
    
    def run_one(block):
        func = dispatch_map[block.name]
        result = func(**block.input)
        return {
            "type": "tool_result",
            "tool_use_id": block.id,
            "content": str(result)
        }
        
    # Execute tools concurrently across thread pool
    with ThreadPoolExecutor(max_workers=5) as executor:
        results = list(executor.map(run_one, tool_blocks))
        
    # Return all results together in one user message
    return {"role": "user", "content": results}
```

## Go deeper

Returning separate user messages for each tool result in a multi-tool turn causes an immediate API error. The Messages API requires a 1:1 pairing: every assistant turn containing $N$ tool calls must be answered by exactly one subsequent user turn containing $N$ matching tool results.

> **Tip:** If one tool in a parallel batch fails, do not abort the entire turn. Return the error in that tool's result block with `is_error: True` while returning successful data for the others.

## Watch out

- Sending multiple user messages for each tool call instead of packaging all results into one message.
- Forgetting to return a result for even one requested tool, which causes a protocol validation error.

## Remember

- Models frequently emit multiple `tool_use` blocks in a single turn for independent operations.
- Execute independent tool calls concurrently using thread pools or async tasks to minimize latency.
- Always bundle all corresponding `tool_result` blocks into a single subsequent user turn.
