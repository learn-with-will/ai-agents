---
slug: sdk-tool-runner
title: "Automating Execution with SDK Tool Runners"
topic: tools-and-loop
kind: tool
summary: "Leverage built-in SDK Tool Runners to manage message accumulation, tool execution, and error handling automatically."
tags: [tools, sdk, automation, tool-runner]
related: [building-the-while-loop, the-tool-round-trip, loop-limits-and-guardrails]
---
> **In one line:** The Anthropic SDK's Tool Runner automates the while loop, message history management, and tool execution in a single call.

## The idea

Writing custom while loops, parsing `tool_use` blocks, and formatting `tool_result` messages is instructional but involves repetitive boilerplate code.

The official Anthropic SDK provides built-in **Tool Runner** utilities (available under `client.beta.messages.tool_runner` or high-level helpers). The runner takes your tool definitions paired with their callable Python or TypeScript implementations, automatically driving the loop until completion.

The Tool Runner handles:
- Detecting `stop_reason == "tool_use"`.
- Dispatching execution directly to local Python functions.
- Formatting `tool_result` blocks and appending them to the conversation transcript.
- Handling unhandled tool exceptions and formatting them into `is_error` blocks.
- Emitting the final text answer once the model signals `end_turn`.

| Aspect | Custom While Loop | SDK Tool Runner |
|---|---|---|
| **Boilerplate Code** | ~50 lines of loop and dispatch logic | ~10 lines of declarative setup |
| **Control Granularity** | Full control over every intermediate turn | Standardized execution flow |
| **Error Formatting** | Manual exception catching and formatting | Automated `is_error` generation |
| **Best Used For** | Custom multi-agent swarms or unique routing | Standard single-agent tool workflows |

## See it

Driving an autonomous agent using the SDK runner pattern:

```python
from anthropic import Anthropic

client = Anthropic()

# Define tools as standard annotated Python functions
def get_user_balance(user_id: str) -> dict:
    '''Fetch current account balance for a given user ID.'''
    return {"user_id": user_id, "balance_usd": 1420.50}

# The runner executes the loop automatically until completion
runner = client.beta.messages.tool_runner(
    model="claude-opus-5",
    max_tokens=1024,
    tools=[get_user_balance],
    messages=[{"role": "user", "content": "Check balance for user usr_981"}]
)

# Iterate over events or inspect final message
final_message = runner.run()
print(final_message.content[0].text)
```

## Go deeper

Under the hood, the Tool Runner uses Python function introspection (`inspect.signature`) or TypeScript type reflection to generate the JSON Schema automatically from function docstrings and type hints. This eliminates schema synchronization drift between code and prompt definitions.

> **Tip:** Use custom while loops when you need advanced features like human-in-the-loop approval gates, custom telemetry tracing, or multi-agent handoffs. Use the SDK runner for straightforward tool calling.

## Watch out

- Neglecting docstrings on tool functions when using automated schema generation, leaving the model with empty descriptions.
- Assuming the Tool Runner has infinite timeout bounds; configure execution timeouts on the client.

## Remember

- SDK Tool Runners abstract while loop boilerplate, tool dispatch, and message formatting.
- Tool functions can be generated directly from typed Python functions with docstrings.
- Use Tool Runners for standard workflows and custom while loops for specialized routing and governance.
