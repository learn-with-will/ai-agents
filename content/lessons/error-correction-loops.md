---
slug: error-correction-loops
title: "Error Recovery and Self-Correction"
topic: planning-and-reasoning
kind: technique
summary: "Design automated error-recovery loops that classify runtime failures, format diagnostic feedback, and execute corrective strategies."
tags: [error-recovery, self-correction, resilience, debugging]
related: [the-react-pattern, reflection-and-self-critique, actionable-tool-errors]
---
> **In one line:** Error-correction loops catch runtime tool failures and feed structured diagnostic context back to the model to trigger automated recovery.

## The idea

A brittle agent crashes upon the first tool error. A resilient agent treats runtime failures as learning opportunities:
1. **Error Interception:** Application code catches exceptions from tool execution (e.g. `SyntaxError`, `404 Not Found`, `PermissionDenied`).
2. **Classification:** The error is classified: Is it a transient network glitch? An invalid parameter? Or a fundamental missing capability?
3. **Diagnostic Prompting:** The failure context is formatted into a `tool_result` observation with `is_error: True` and explicit instructions to formulate a recovery plan.
4. **Correction Attempt:** The model analyzes the error trace and generates a revised call with corrected arguments or an alternative tool.

| Error Category | Example Cause | Corrective Agent Strategy |
|---|---|---|
| **Parameter Typo** | Invalid table name `usr` | Query schema, discover table `users`, retry |
| **Transient Network** | HTTP 504 Gateway Timeout | Exponential backoff retry via client wrapper |
| **Logic Failure** | Test suite assertions failed | Inspect assertion diff, modify source code |
| **Security Barrier** | Permission denied on write | Request human confirmation or abort step |

## See it

Implementing a self-correcting SQL execution loop:

```python
def robust_sql_executor(client, goal: str, sql_tool: dict) -> str:
    messages = [{"role": "user", "content": goal}]
    for _ in range(4):
        resp = client.messages.create(
            model="claude-opus-5", max_tokens=1000,
            tools=[sql_tool], messages=messages
        )
        if resp.stop_reason == "end_turn":
            return resp.content[0].text
        tool = [b for b in resp.content if b.type == "tool_use"][0]
        try:
            res = run_db_query(tool.input["query"])
            obs = {"type": "tool_result", "tool_use_id": tool.id, "content": str(res)}
        except Exception as err:
            obs = {"type": "tool_result", "tool_use_id": tool.id, "content": f"DatabaseError: {err}", "is_error": True}
        messages.append({"role": "assistant", "content": resp.content})
        messages.append({"role": "user", "content": [obs]})
    return "Failed query after 4 attempts."
```

## Go deeper

Notice how SQL syntax errors (such as `column "created_time" does not exist; did you mean "created_at"?`) provide exact hints. Frontier models interpret these compiler hints with near-perfect accuracy, fixing the query on the very next attempt.

> **Tip:** Always include the database or compiler's native "did you mean?" suggestions in your error observations. They are high-value signals for self-correction.

## Watch out

- Retrying identical parameters repeatedly without inspecting the error message.
- Masking errors behind generic strings like `"Error occurred"`, stripping the model of diagnostic hints.

## Remember

- Treat tool execution failures as diagnostic observations that trigger self-correction.
- Return exact database, compiler, or API error messages inside the `tool_result` block.
- Cap recovery attempts to 3 or 4 turns to avoid infinite loops on unrecoverable infrastructure outages.
