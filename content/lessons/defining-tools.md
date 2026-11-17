---
slug: defining-tools
title: "Defining Tools with JSON Schemas"
topic: tools-and-loop
kind: api
summary: "Define client tools with explicit names, comprehensive descriptions, and JSON Schema input specifications."
tags: [tools, schemas, function-calling, api]
related: [the-tool-round-trip, client-vs-server-tools, tool-choice-configuration]
---
> **In one line:** A tool definition informs the model of an available function through a unique name, descriptive prompt guidance, and an input schema.

## The idea

Tool use (also known as function calling) is the mechanism that transforms a passive text predictor into an active agent. To give a model access to a tool, you pass an array of tool specifications in the `tools` parameter of the Messages API.

Each tool definition requires three properties:
1. **`name`:** A unique identifier (e.g. `query_database`, `fetch_webpage`). Use descriptive snake_case names.
2. **`description`:** Natural language instructions explaining what the tool does, when the model should choose it over other tools, and any operational caveats.
3. **`input_schema`:** A JSON Schema object defining the parameters the function accepts.

| Tool Property | Required | Description |
|---|---|---|
| `name` | Yes | Unique function identifier (`^[a-zA-Z0-9_-]{1,64}$`) |
| `description` | Highly Recommended | Contextual documentation steering when and how to call |
| `input_schema` | Yes | JSON Schema object specifying accepted parameters |

## See it

Defining a search tool and passing it in a Messages request:

```python
search_tool = {
    "name": "search_customer_records",
    "description": "Lookup customer by email or ID. Use for account queries.",
    "input_schema": {
        "type": "object",
        "properties": {
            "query": {"type": "string", "description": "Email or customer ID"},
            "limit": {"type": "integer", "description": "Max rows to return"}
        },
        "required": ["query"]
    }
}

response = client.messages.create(
    model="claude-opus-5",
    max_tokens=1024,
    tools=[search_tool],
    messages=[{"role": "user", "content": "Find account for ada@example.com"}]
)
```

## Go deeper

The tool description is not mere documentation for developers; it is injected into the model's system prompt during inference. If you have two tools with similar names (e.g. `get_weather` and `get_forecast`), use the `description` field to clearly delineate their scopes. Explicit descriptions prevent hallucinated argument names and dramatically reduce parameter validation errors across repetitive autonomous execution cycles.

> **Tip:** Keep tool input schemas as flat as possible. Deeply nested schemas increase parameter hallucination rates compared to shallow structures.

## Watch out

- Using cryptic abbreviated names like `f1` or `do_work` instead of self-describing identifiers.
- Failing to list required arguments in the `required` array, causing the model to omit essential parameters.

## Remember

- Tools are defined by `name`, `description`, and `input_schema`.
- Tool descriptions are active prompt instructions that guide model selection.
- Prefer flat parameter structures with explicit types and clear property descriptions.
