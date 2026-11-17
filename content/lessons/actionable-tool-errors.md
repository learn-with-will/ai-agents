---
slug: actionable-tool-errors
title: "Returning Actionable Errors for Self-Correction"
topic: tool-engineering-mcp
kind: technique
summary: "Transform tool execution failures into diagnostic, actionable error observations that guide the model to self-correct its parameters."
tags: [tools, error-handling, self-correction, resilience]
related: [tool-description-engineering, formatting-tool-results, building-the-while-loop]
---
> **In one line:** When tools fail, return structured error observations explaining what went wrong and how the model can adjust its arguments to succeed.

## The idea

In standard application software, an uncaught exception crashes the program. In an autonomous agent system, **errors are valuable feedback signals**.

If a tool call fails—due to an invalid argument, a missing file, or a network timeout—crashing the agent destroys the accumulated context. Conversely, returning a vague error like `"Error: Failed"` causes the model to hallucinate or repeat the exact same call in a futile loop.

An **actionable error observation** does three things:
1. Sets `is_error: True` in the `tool_result` block so the model recognizes that an exception occurred.
2. Explains the exact failure root cause in plain English.
3. Suggests specific corrective actions (e.g. valid parameter values, existing file paths, or alternative tools).

| Unhelpful Error (Fails Loop) | Actionable Error (Enables Recovery) |
|---|---|
| `"File not found."` | `"File 'src/index.js' not found. Available files in 'src/': ['app.ts', 'main.ts']."` |
| `"Invalid parameter."` | `"Invalid sort_order 'random'. Permitted values are: ['ASC', 'DESC']."` |
| `"HTTP 401 Unauthorized."` | `"Authentication failed for customer 81. Check account_id or verify permissions."` |

## See it

Formatting diagnostic error responses with suggestions in Python:

```python
def safe_read_file(filepath: str) -> dict:
    try:
        with open(filepath, "r", encoding="utf-8") as f:
            return {"content": f.read(), "is_error": False}
    except FileNotFoundError:
        # Provide directory contents so model can pick the correct filename
        parent = os.path.dirname(filepath) or "."
        available = os.listdir(parent) if os.path.exists(parent) else []
        diagnostic = (
            f"FileNotFoundError: '{filepath}' does not exist. "
            f"Files available in '{parent}': {available[:8]}. "
            f"Please verify the filename and retry."
        )
        return {"content": diagnostic, "is_error": True}
    except Exception as e:
        return {"content": f"ExecutionError: {type(e).__name__}: {str(e)}", "is_error": True}
```

## Go deeper

Setting `"is_error": True` in the `tool_result` content block informs Anthropic's attention heads that the tool failed. The model shifts into diagnostic mode, analyzing the error text to generate an alternative hypothesis or retry with corrected arguments.

> **Tip:** If a parameter value fails validation, always list the set of valid allowed options in the error message. Language models correct parameter errors instantly when given the valid enumeration.

## Watch out

- Swallowing exceptions silently and returning empty strings or `"Success"`.
- Returning raw internal stack traces with memory pointers that consume hundreds of tokens without explaining the business error.

## Remember

- Treat tool errors as feedback observations that enable autonomous self-correction.
- Set `is_error: True` on the `tool_result` block to signal failure to the model.
- Include the failure root cause and explicit suggestions for valid arguments in the error message.
