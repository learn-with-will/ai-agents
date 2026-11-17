---
slug: json-schema-fundamentals
title: "JSON Schema Fundamentals for LLM Tooling"
topic: prompting-and-structure
kind: technique
summary: "Master JSON Schema vocabulary—types, properties, required fields, and enums—used by frontier models to validate tool parameters."
tags: [structured-output, json-schema, tools, types]
related: [why-structured-output, structured-outputs-api, parsing-and-validation]
---
> **In one line:** JSON Schema defines the names, data types, constraints, and descriptions that guide how models construct structured payloads.

## The idea

Both Anthropic and OpenAI standardize on **JSON Schema** (Draft 7 or Draft 2020-12) to define tool interfaces and structured output targets.

A model reads your JSON Schema to understand what arguments exist and what values are permissible. If your schema is ambiguous or lacks descriptions, the model must guess argument names.

A well-crafted JSON Schema includes:
- `type`: The root type, almost always `"object"`.
- `properties`: A dictionary of expected keys and their scalar or nested types (`string`, `integer`, `boolean`, `array`).
- `required`: An array listing all mandatory property names.
- `additionalProperties`: Set to `false` in strict schemas to prevent hallucinated keys.
- `description`: Prose explaining the semantic meaning of each field to the model.

| Keyword | Type | Purpose | Example |
|---|---|---|---|
| `type` | string | Constrains data type | `"type": "integer"` |
| `enum` | array | Restricts to fixed list of values | `"enum": ["asc", "desc"]` |
| `description` | string | Explains field purpose to model | `"description": "User ID integer"` |
| `required` | array | Lists non-optional properties | `"required": ["query", "limit"]` |

## See it

A production-grade JSON Schema defining a database search tool:

```json
{
  "type": "object",
  "properties": {
    "table_name": {
      "type": "string",
      "description": "Target SQL table to query (e.g. 'users', 'orders')"
    },
    "limit": {
      "type": "integer",
      "description": "Max rows to return. Must be between 1 and 100.",
      "minimum": 1,
      "maximum": 100
    },
    "sort_order": {
      "type": "string",
      "enum": ["ASC", "DESC"],
      "description": "Sort direction for timestamps"
    }
  },
  "required": ["table_name", "limit"],
  "additionalProperties": false
}
```

## Go deeper

Field descriptions in JSON Schemas are directly ingested by the model's attention mechanism. Think of `description` as an inline prompt explaining how to populate that field. Adding constraints like `minimum`, `maximum`, or `enum` guides the model away from out-of-bounds parameters before generation begins.

> **Tip:** Always set `"additionalProperties": false`. This prevents the model from inventing plausible-sounding but unhandled parameters.

## Watch out

- Omitting the `description` attribute on properties, leaving the model to infer semantics from the variable name alone.
- Forgetting to list mandatory fields in the `required` array, leading to unexpected `None` or `undefined` values.

## Remember

- JSON Schema is the universal language for defining LLM tool inputs and structured responses.
- Explicit property descriptions directly improve parameter accuracy.
- Use `required` arrays and `additionalProperties: false` to enforce strict schema boundaries.
