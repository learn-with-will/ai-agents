---
slug: tool-choice-configuration
title: "Configuring Tool Choice and Execution Modes"
topic: tools-and-loop
kind: api
summary: "Control model tool invocation behavior using tool_choice modes: auto, any, specific tool forcing, and disabling tools."
tags: [tools, api, configuration, tool-choice]
related: [defining-tools, the-tool-round-trip, building-the-while-loop]
---
> **In one line:** The tool_choice parameter controls whether the model chooses tools freely, is forced to call a tool, or is restricted to a specific function.

## The idea

By default, language models decide autonomously whether to call a tool or reply with text based on the user's prompt. However, production workflows often require deterministic control over tool invocation.

The Anthropic API provides the **`tool_choice`** parameter with three primary operational modes:
1. **`{"type": "auto"}` (Default):** The model decides freely whether to call a tool, call multiple tools, or reply with standard text.
2. **`{"type": "any"}`:** The model is forced to call at least one tool, but may select whichever tool in the `tools` array is most appropriate.
3. **`{"type": "tool", "name": "target_tool"}`:** The model is strictly forced to call the specified tool. It cannot emit text or choose an alternative tool.

| tool_choice Value | Behavior | Use Case |
|---|---|---|
| `{"type": "auto"}` | Model decides whether to call a tool | Standard autonomous agent turn |
| `{"type": "any"}` | Forced tool call; model picks tool | First turn of a dedicated research pipeline |
| `{"type": "tool", "name": "X"}` | Forced execution of tool X | Structured data extraction, schema routing |
| Omitted / Empty tools | Standard text conversation | Pure summarization or conversation turns |

## See it

Forcing a model to invoke a structured extraction tool:

```python
extract_lead_tool = {
    "name": "record_customer_lead",
    "description": "Save extracted lead info into CRM",
    "input_schema": {
        "type": "object",
        "properties": {
            "name": {"type": "string"},
            "company": {"type": "string"}
        },
        "required": ["name", "company"]
    }
}

# Force the model to invoke 'record_customer_lead'
response = client.messages.create(
    model="claude-opus-5",
    max_tokens=500,
    tools=[extract_lead_tool],
    tool_choice={"type": "tool", "name": "record_customer_lead"},
    messages=[{"role": "user", "content": "I am Sarah from Acme Corp."}]
)

# stop_reason is guaranteed to be 'tool_use'
assert response.stop_reason == "tool_use"
print("Extracted:", response.content[0].input)
```

## Go deeper

Forcing a tool call via `{"type": "tool", "name": "..."}` is one of the most reliable techniques for guaranteed structured data extraction. The model is physically constrained from outputting introductory conversational pleasantries like "Sure, I can help with that!", jumping straight to emitting the schema arguments.

> **Tip:** Use `tool_choice: {"type": "any"}` on the first turn of an agent to prevent the model from lazily asking clarifying questions when it should be searching.

## Watch out

- Forcing a specific tool that does not exist in the `tools` array, which triggers an immediate 400 Bad Request error.
- Leaving `tool_choice: {"type": "any"}` active during multi-turn loops, which prevents the agent from ever returning a final text answer.

## Remember

- `tool_choice: "auto"` allows the model to decide whether to call tools or respond in prose.
- `tool_choice: {"type": "tool", "name": "..."}` forces invocation of a specific function.
- Reset `tool_choice` back to `auto` after forcing a tool call so the agent can terminate cleanly.
