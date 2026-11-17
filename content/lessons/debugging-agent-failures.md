---
slug: debugging-agent-failures
title: "Debugging Agent Trajectories and Root Causes"
topic: evals-and-observability
kind: technique
summary: "Trace failures back to their earliest root cause, diagnose tool or retrieval breakdowns, and codify bug reproductions into permanent regression evals."
tags: [debugging, root-cause, regression-testing, evals]
related: [why-agents-need-tracing, structured-trace-anatomy, eval-benchmarks-and-testsets]
---
> **In one line:** Debug agent failures by locating the earliest divergent step in the trace, fixing the root cause, and converting the trace into a regression test.

## The idea

When an agent fails, developers make a frequent mistake: they look only at the final step where the error manifested and attempt to patch the prompt with a band-aid instruction like *"Make sure to answer correctly"*.

In multi-step agents, the step where the failure becomes obvious is rarely the step where the bug originated. Real-world debugging follows a disciplined four-step protocol:
1. **Retrieve the Full Trace:** Load the complete chronological span timeline including all tool inputs and outputs.
2. **Locate the Earliest Divergent Step:** Identify the very first step where the agent's action or observation deviated from what an expert operator would expect.
3. **Diagnose the Category of Failure:**
   - *Tool Failure:* The tool returned malformed data or threw an unhandled exception.
   - *Retrieval Failure:* RAG returned empty or irrelevant chunks, giving the model nothing to ground on.
   - *Prompt / Reasoning Failure:* The tool and data were correct, but the model misinterpreted the schema or instructions.
4. **Codify as a Permanent Regression Test:** Create a minimal reproducible test case in your eval suite so the bug cannot recur silently.

| Symptom at Final Step | Common Earliest Root Cause | Remediation |
|---|---|---|
| Model hallucinates fake data | Step 1 search returned empty list; model guessed | Add instruction: "If search empty, halt and report" |
| Agent stuck in infinite loop | Tool output lacked error details; model retried blindly | Return actionable error messages in `tool_result` |
| Malformed tool parameters | Complex nested JSON schema confused the model | Flatten tool schema parameters |

## See it

Systematic trace inspection locating the first point of divergence:

```python
def find_earliest_divergence(trace_steps: list) -> dict:
    for step in trace_steps:
        # Check 1: Tool execution errors
        if step.get("tool_result", {}).get("is_error"):
            return {"step": step["index"], "cause": "TOOL_ERROR", "detail": step["tool_result"]["error"]}
        # Check 2: Empty retrieval results leading to hallucination
        if step.get("tool_name") == "search" and not step.get("tool_result", {}).get("records"):
            return {"step": step["index"], "cause": "EMPTY_RETRIEVAL", "detail": "Search returned 0 records"}
        # Check 3: Schema validation failure
        if step.get("status") == "SCHEMA_INVALID":
            return {"step": step["index"], "cause": "PARAMETER_MISMATCH", "detail": step.get("error")}
    return {"status": "NO_EARLY_FAILURE_DETECTED"}

sample_trace = [
    {"index": 1, "tool_name": "search", "tool_result": {"records": []}},
    {"index": 2, "tool_name": "write_report", "tool_result": {"status": "ok"}} # Hallucinated!
]
print("Root cause diagnosis:", find_earliest_divergence(sample_trace))
```

## Go deeper

Notice the diagnosis in the example: the final report was written smoothly without tool errors, but the trace revealed that step 1 search returned 0 records. The agent simply fabricated the findings! Fixing this bug requires updating the search query formulation or instructing the agent to admit lack of data, rather than modifying the report-writing prompt.

> **Tip:** Keep a "hall of fame" folder of raw JSON traces from your most catastrophic production failures; replay these against new prompt candidates before deploying.

## Watch out

- Patching system prompts to prevent specific words without checking if upstream retrieval failed.
- Closing a bug ticket without committing an automated regression test to the evaluation suite.

## Remember

- The step where an agent visibly fails is rarely where the error actually occurred.
- Find the earliest divergent step by inspecting tool return payloads and retrieval chunks.
- Codify every diagnosed production bug into a permanent benchmark test case.
