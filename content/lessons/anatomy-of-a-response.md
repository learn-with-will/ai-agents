---
slug: anatomy-of-a-response
title: "Anatomy of a Messages API Response"
topic: foundations
kind: api
summary: "Inspect the components of a Messages API response: content blocks, stop reasons, and input/output token usage metrics."
tags: [foundations, api, response, tokens]
related: [first-messages-call, roles-and-multi-turn, sdk-and-environment]
---
> **In one line:** A Messages response contains polymorphic content blocks, a stop reason indicating why generation ended, and token usage metrics.

## The idea

When an LLM responds, client software must inspect more than raw text. The `Message` response object returned by the Anthropic SDK is structured into three essential components:

1. **`content`:** An ordered list of content blocks. In a standard text response, this contains a `TextBlock`. When the model decides to invoke tools or engage in reasoning, this list contains `ToolUseBlock` or `ThinkingBlock` objects.
2. **`stop_reason`:** An enumeration signaling why the model ceased generating tokens.
3. **`usage`:** An accounting of `input_tokens` and `output_tokens` consumed by the request.

| Stop Reason | Meaning | Agent Action |
|---|---|---|
| `end_turn` | Model completed its thought naturally | Present answer to user or conclude task |
| `tool_use` | Model requested execution of one or more tools | Execute requested tools and continue loop |
| `max_tokens` | Output exceeded the `max_tokens` quota | Flag truncation warning or request continuation |
| `stop_sequence` | Model encountered a designated stop string | Process custom delimiter |

Observing these fields is essential for reliable agent engineering. For example, if `stop_reason == "max_tokens"`, the model ran out of token budget before finishing its generation. If this happens during a tool call, the emitted JSON argument block will be malformed and unparseable.

## See it

Inspect the response properties to direct control flow:

```python
response = client.messages.create(
    model="claude-opus-5",
    max_tokens=256,
    messages=[{"role": "user", "content": "Hello!"}]
)

# Inspect content blocks
for block in response.content:
    if block.type == "text":
        print("Text:", block.text)

# Inspect why generation finished
print("Stop Reason:", response.stop_reason)  # "end_turn"

# Inspect token usage
print(f"Usage: {response.usage.input_tokens} in, {response.usage.output_tokens} out")
```

## Go deeper

In agent development, `stop_reason` is your primary control flow switch. If `stop_reason == "tool_use"`, your program must not terminate; it must extract the tool input arguments from the content blocks, run the corresponding functions, and send the results back to the model.

> **Tip:** Monitor `response.usage.output_tokens`. If it frequently matches your `max_tokens` limit, your agent is suffering from silent output truncation.

## Watch out

- Assuming `response.content[0].text` always exists; tool calls return blocks of type `tool_use` without a `text` property.
- Ignoring `stop_reason: "max_tokens"`, which indicates cut-off JSON or incomplete thoughts.

## Remember

- Response content is an array of typed blocks (`text`, `tool_use`, `thinking`).
- The `stop_reason` field directs agent control flow: `tool_use` requires continuation, while `end_turn` signals completion.
- Usage metrics track input and output token consumption for cost and latency profiling.
