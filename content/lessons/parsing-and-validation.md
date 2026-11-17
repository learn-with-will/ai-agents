---
slug: parsing-and-validation
title: "Parsing, Pydantic Validation, and Recovery"
topic: prompting-and-structure
kind: technique
summary: "Parse and validate model outputs using Pydantic or Zod models, implementing graceful error-recovery loops when validation fails."
tags: [structured-output, pydantic, validation, error-recovery]
related: [why-structured-output, json-schema-fundamentals, structured-outputs-api]
---
> **In one line:** Always parse model outputs into typed data models and feed validation error messages back to the model for self-correction.

## The idea

Even with constrained decoding, runtime validation remains an essential defensive engineering practice. While the model may output valid JSON syntax, the data may violate business logic constraints—such as an invalid date range, an unrecognized SKU, or a negative monetary balance.

Modern agent runtimes pair JSON Schema generation with validation libraries: **Pydantic** in Python or **Zod** in TypeScript.

When validation fails, an agent must not crash. Instead, catch the validation error, format the failure report, and send it back to the model in the next loop turn, enabling the agent to correct its own mistake.

| Validation Layer | Tool / Library | Catches |
|---|---|---|
| **Syntactic** | Provider JSON parser | Malformed JSON, unclosed brackets |
| **Structural** | JSON Schema Engine | Missing fields, wrong primitive types |
| **Semantic** | Pydantic / Zod | Value ranges, custom regexes, business rules |

## See it

Validating with Pydantic and implementing a self-correction retry loop:

```python
import json
from pydantic import BaseModel, Field, ValidationError

class TicketTriage(BaseModel):
    ticket_id: int
    priority: int = Field(ge=1, le=5)
    component: str

def parse_with_recovery(client, messages: list, schema_model) -> BaseModel:
    for attempt in range(3):
        resp = client.messages.create(model="claude-opus-5", max_tokens=500, messages=messages)
        try:
            data = json.loads(resp.content[0].text)
            return schema_model.model_validate(data)
        except (json.JSONDecodeError, ValidationError) as err:
            # Feed the exact validation error back to the model
            messages.append({"role": "assistant", "content": resp.content})
            messages.append({
                "role": "user",
                "content": f"Schema validation failed: {str(err)}. Please correct and retry."
            })
    raise RuntimeError("Failed to obtain schema-valid output after 3 attempts.")
```

## Go deeper

Pydantic automatically generates the JSON Schema required by the Messages API via `Model.model_json_schema()`. This ensures your runtime validation models and your API prompt schemas remain perfectly synchronized without duplicate code maintenance.

> **Tip:** Include the exact Pydantic error dictionary in your retry prompt. Models are remarkably proficient at interpreting standard validation traces and fixing the offending fields.

## Watch out

- Using generic `try-except Exception` blocks that swallow validation errors without providing corrective feedback.
- Retrying indefinitely without an attempt counter, risking infinite loops on impossible constraints.

## Remember

- Validate model outputs against typed Pydantic or Zod models before passing them to application logic.
- Synchronize API JSON Schemas directly from your code models using `model_json_schema()`.
- Implement self-correction loops by feeding validation error messages back to the model.
