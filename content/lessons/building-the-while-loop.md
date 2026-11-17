---
slug: building-the-while-loop
title: "Building the Autonomous While Loop"
topic: tools-and-loop
kind: technique
summary: "Construct the core while loop that powers an autonomous agent, managing state transitions and clean termination."
tags: [agent-loop, control-flow, while-loop, architecture]
related: [the-tool-round-trip, parallel-tool-calls, loop-limits-and-guardrails]
---
> **In one line:** The agent while loop repeatedly queries the model, executes requested tools, and accumulates history until the model emits end_turn.

## The idea

A single tool round trip allows the model to check one fact. An **agent** connects multiple round trips together using an execution while loop.

In each iteration of the loop, the application:
1. Passes the accumulated conversation transcript to the model.
2. Checks `response.stop_reason`.
3. If `stop_reason == "end_turn"`, the model has achieved its goal; the loop terminates and returns the final answer.
4. If `stop_reason == "tool_use"`, the application executes the requested tools, appends both the assistant's request and the user's `tool_result` to the transcript, and continues to the next iteration.

| Loop Component | Role in Execution |
|---|---|
| **Transcript Array** | Holds chronological record of user requests, tool calls, and observations |
| **Termination Switch** | Breaks loop when `stop_reason == "end_turn"` |
| **Tool Dispatcher** | Maps tool names to local Python or TypeScript functions |
| **Safety Counter** | Hard ceiling on iterations to prevent infinite loops |

## See it

The canonical autonomous agent execution loop in Python:

```python
def run_autonomous_agent(client, prompt: str, tools: list, dispatch_map: dict) -> str:
    messages = [{"role": "user", "content": prompt}]
    for _ in range(10):
        resp = client.messages.create(
            model="claude-opus-5",
            max_tokens=2048,
            tools=tools,
            messages=messages
        )
        if resp.stop_reason == "end_turn":
            return resp.content[0].text
            
        messages.append({"role": "assistant", "content": resp.content})
        results = []
        for b in resp.content:
            if b.type == "tool_use":
                out = dispatch_map[b.name](**b.input)
                results.append({"type": "tool_result", "tool_use_id": b.id, "content": str(out)})
        messages.append({"role": "user", "content": results})
    return "Reached maximum execution steps."
```

## Go deeper

State management in the while loop is strictly additive: you append the assistant's `content` array (which contains thoughts and tool use requests), and then you append the user's `tool_result` array. Never overwrite or reorder historical turns, as this invalidates the model's perception of causal order.

> **Tip:** Keep a dictionary mapping tool names to callable Python functions (`dispatch_map`). This eliminates fragile if-else dispatch trees.

## Watch out

- Forgetting to append the assistant's message before appending the `tool_result`, violating API protocol.
- Omitting a hard iteration limit, allowing buggy agent prompts to loop infinitely and exhaust API quotas.

## Remember

- The while loop runs until the model signals completion with `stop_reason == "end_turn"`.
- Each step appends both the model's tool requests and the runtime's tool observations to the transcript.
- Always enforce a maximum step counter to protect against runaway execution loops.
