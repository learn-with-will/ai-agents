---
slug: structured-outputs-api
title: "Strict Schemas and Output Formatting APIs"
topic: prompting-and-structure
kind: api
summary: "Use output_config.format and strict tool calling to guarantee 100% schema-valid JSON generation without prompt drift."
tags: [structured-output, api, json-schema, strict]
related: [why-structured-output, json-schema-fundamentals, parsing-and-validation]
---
> **In one line:** Enforce schema compliance using provider-level structured output parameters and strict tool configurations.

## The idea

Historically, developers prompted models to "respond only with valid JSON," then wrapped `json.loads()` in try-except blocks to catch inevitable syntax errors.

Modern frontier APIs solve this at the decoding layer. By using **`output_config.format`** (in Anthropic) or **`response_format: json_schema`** (in OpenAI), the inference engine constrains token generation: tokens that would violate the provided JSON Schema receive zero probability during sampling.

Alternatively, you can enforce structured output by providing a **strict tool** (`strict: true`) and configuring `tool_choice` to force the model to invoke that tool, guaranteeing an exact schema match.

| Approach | Enforcement Level | Syntax Guarantee | Schema Guarantee |
|---|---|---|---|
| **Prompt Engineering** | Zero enforcement | No | No |
| **output_config.format** | Provider decoding constraint | 100% Valid JSON | 100% Valid Schema |
| **Strict Tool Calling** | Provider decoding constraint | 100% Valid JSON | 100% Valid Schema |

## See it

Configuring structured outputs with a strict schema in Python:

```python
from anthropic import Anthropic

client = Anthropic()

customer_schema = {
    "type": "object",
    "properties": {
        "customer_id": {"type": "integer"},
        "sentiment": {"type": "string", "enum": ["positive", "neutral", "negative"]},
        "urgency": {"type": "integer", "minimum": 1, "maximum": 5}
    },
    "required": ["customer_id", "sentiment", "urgency"],
    "additionalProperties": False
}

response = client.messages.create(
    model="claude-opus-5",
    max_tokens=500,
    output_config={
        "format": {"type": "json_schema", "schema": customer_schema}
    },
    messages=[{"role": "user", "content": "Customer 8192 says: 'My server crashed!'"}]
)

print(response.content[0].text)  # Guaranteed valid JSON matching customer_schema
```

## Go deeper

Constrained decoding works by building a grammar trie from your JSON Schema. At each token generation step, the engine masks out any token that cannot legally follow according to the schema rules. If a closing bracket `}` is required next, the model cannot physically sample a letter or digit.

> **Tip:** When you need an agent to return a final structured payload, use `output_config.format`. When the agent needs to invoke intermediate actions, use strict tools.

## Watch out

- Supplying overly complex recursive schemas that exceed provider schema complexity limits.
- Omitting `additionalProperties: False`, which weakens schema enforcement on some provider backends.

## Remember

- Constrained decoding enforces valid JSON syntax and schema compliance at the sampling layer.
- Use `output_config.format` to guarantee typed responses from single model turns.
- Strict schemas eliminate runtime JSON parsing errors in automated agent loops.
