---
slug: the-tool-round-trip
title: "The Tool Call and Execution Round Trip"
topic: tools-and-loop
kind: technique
summary: "Execute the two-legged tool round trip: receive tool_use from the model, run local code, and return a tool_result block."
tags: [tools, round-trip, execution, tool-result]
related: [defining-tools, client-vs-server-tools, building-the-while-loop]
---
> **In one line:** The tool round trip consists of the model requesting a call with tool_use, your code executing it, and sending back a tool_result.

## The idea

A common beginner misconception is that the LLM executes your tools inside its own environment. In reality, the model never runs your code.

The tool-use cycle is a strict two-legged round trip:
1. **Leg 1 (Model Request):** The model analyzes the user prompt, determines that a tool is needed, and returns a response with `stop_reason: "tool_use"`. The response content contains a `ToolUseBlock` with a unique `id`, the tool `name`, and parsed `input` arguments.
2. **Execution (Your Application):** Your application catches the `ToolUseBlock`, invokes the matching local function using the provided arguments, and captures the return value.
3. **Leg 2 (Tool Result):** Your application appends the assistant's response to the transcript, followed by a user message containing a `tool_result` block matching the tool's `id`.

| Round Trip Step | Emitter | Payload Type | Key Attributes |
|---|---|---|---|
| 1. Request | Model | `tool_use` block | `id`, `name`, `input` dictionary |
| 2. Execution | Application | Native function call | Invokes local Python/TS code |
| 3. Observation | Application | `tool_result` block | `tool_use_id`, `content` string, `is_error` |

## See it

Executing the round trip in Python:

```python
resp = client.messages.create(
    model="claude-opus-5",
    max_tokens=1024,
    tools=[calculator_tool],
    messages=[{"role": "user", "content": "Calculate 42 * 1337"}]
)

if resp.stop_reason == "tool_use":
    tool = [b for b in resp.content if b.type == "tool_use"][0]
    result = run_calculator(tool.input["expression"])
    
    # Send tool result back in the next user turn
    follow_up = client.messages.create(
        model="claude-opus-5",
        max_tokens=1024,
        tools=[calculator_tool],
        messages=[
            {"role": "user", "content": "Calculate 42 * 1337"},
            {"role": "assistant", "content": resp.content},
            {"role": "user", "content": [
                {"type": "tool_result", "tool_use_id": tool.id, "content": str(result)}
            ]}
        ]
    )
    print(follow_up.content[0].text)
```

## Go deeper

Notice the `tool_use_id` property. When models call tools, they assign a random unique string (e.g. `toolu_01A...`). The corresponding `tool_result` must reference that exact `tool_use_id` so the model can associate the return value with the correct request.

> **Tip:** If a tool call fails, do not throw an uncaught exception. Return a `tool_result` with `is_error: True` and an error description so the model can recover.

## Watch out

- Omitting the assistant message containing the `tool_use` block when sending the `tool_result`, which causes an API protocol error.
- Mismatching the `tool_use_id` in the `tool_result` block.

## Remember

- The model requests tool execution; your host application code executes the function.
- Every `tool_use` block has an ID that must be matched in the subsequent `tool_result` block.
- Feed tool results back into the conversation so the model can synthesize the final answer.
