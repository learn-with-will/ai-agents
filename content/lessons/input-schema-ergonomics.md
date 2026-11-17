---
slug: input-schema-ergonomics
title: "Designing Ergonomic Input Schemas"
topic: tool-engineering-mcp
kind: technique
summary: "Design flat, strictly typed, and forgiving tool input schemas that minimize parameter generation errors."
tags: [tools, schemas, ergonomics, json-schema]
related: [tool-description-engineering, formatting-tool-results, actionable-tool-errors]
---
> **In one line:** Design flat, strongly typed input schemas with sensible defaults, enum constraints, and minimal nesting to eliminate parameter errors.

## The idea

Models construct tool arguments by sampling JSON tokens sequentially. Complex, deeply nested, or poorly constrained schemas dramatically increase the probability of syntax errors, type mismatches, and hallucinated keys.

**Ergonomic schema design** follows proven reliability principles:
1. **Flat Hierarchy:** Prefer flat parameter objects over deeply nested sub-dictionaries. A flat object has fewer opportunities for unclosed brackets or mismatched indentation.
2. **Constrained Enums:** Whenever a parameter accepts a discrete set of choices, enforce an `enum` rather than relying on open-ended string descriptions.
3. **Sensible Defaults:** Keep required parameters to the absolute minimum necessary for execution. Make optional parameters truly optional.
4. **Forgiving Types:** If a parameter could plausibly be passed as an integer or string (e.g. a zip code or user ID), accept strings to prevent type coercion crashes.

| Schema Anti-Pattern | Ergonomic Best Practice | Benefit |
|---|---|---|
| Deeply nested 4-level objects | Flat top-level properties | Eliminates syntax brackets errors |
| Free-form string for status | `enum: ["active", "pending"]` | Prevents invalid state values |
| 12 required parameters | 2 required, 10 optional with defaults | Reduces missing-key errors |
| Ambiguous date strings | Explicit format: `"YYYY-MM-DD"` | Guarantees parseable timestamps |

## See it

Refactoring a fragile nested schema into a resilient flat schema:

```python
# FRAGILE: Deeply nested and unconstrained
fragile_schema = {
    "type": "object",
    "properties": {
        "filter": {"type": "object", "properties": {"date": {"type": "string"}}}
    }
}

# ERGONOMIC: Flat, typed, and enum-constrained
ergonomic_schema = {
    "type": "object",
    "properties": {
        "start_date": {
            "type": "string",
            "description": "ISO 8601 start date formatted as YYYY-MM-DD"
        },
        "status_filter": {
            "type": "string",
            "enum": ["ALL", "COMPLETED", "FAILED"],
            "description": "Filter by job status. Defaults to ALL."
        }
    },
    "required": ["start_date"]
}
```

## Go deeper

If a tool natively requires complex nested configuration (such as a Kubernetes pod manifest), don't force the LLM to generate the entire nested AST. Expose a simplified, ergonomic tool interface with 3–4 high-level arguments, and let your internal Python wrapper hydrate the complex nested object behind the scenes.

> **Tip:** Write Python Pydantic models with `Field(description="...")` and export them using `.model_json_schema()` to generate ergonomic schemas automatically.

## Watch out

- Requiring Boolean flags where an enum would be clearer (e.g. `is_asc: false` vs `order: "DESC"`).
- Creating monolithic tools with 15+ arguments; split complex tasks into focused, smaller tools.

## Remember

- Flat parameter structures are far less prone to model generation errors than nested objects.
- Use `enum` arrays to strictly restrict values for categorical arguments.
- Keep required fields minimal, providing safe defaults for optional parameters in application code.
