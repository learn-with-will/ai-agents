---
slug: structured-trace-anatomy
title: "Anatomy of an OpenTelemetry Agent Trace"
topic: evals-and-observability
kind: pattern
summary: "Dissect the schema of an agent trace: run IDs, step timestamps, prompt inputs, model responses, tool invocations, and token latency metrics."
tags: [observability, traces, schemas, instrumentation]
related: [why-agents-need-tracing, debugging-agent-failures, production-telemetry]
---
> **In one line:** A structured agent trace organizes multi-turn execution into a hierarchical tree of runs, steps, LLM calls, and tool spans.

## The idea

To achieve standard observability across monitoring tools (such as OpenTelemetry, Langfuse, or Datadog), agent execution must be structured according to an industry-standard **Trace Schema**.

An agent trace follows a hierarchical tree model:
- **Root Trace (Run):** Represents the entire end-to-end task (e.g. "Resolve GitHub issue #104"). Contains overall status, total token cost, and wall-clock duration.
- **Child Spans (Agent Turns):** Each loop iteration is a child span containing the model generation and reasoning trace.
- **Leaf Spans (Tool Executions):** Sub-spans within a turn capturing the specific external tool invocation, including raw arguments, execution exit codes, return payloads, and network duration.

```text
[Trace: Task Run (Run ID: run-982)]
  │
  ├── [Span: Turn 1 - LLM Deliberation & Tool Selection] (450ms, 1200 tokens)
  │     └── [Span: Tool Execution - search_codebase] (120ms, 0 tokens)
  │
  └── [Span: Turn 2 - LLM Synthesis & File Edit] (620ms, 1850 tokens)
        └── [Span: Tool Execution - apply_patch] (45ms, 0 tokens)
```

## See it

Defining a structured trace span schema in Python:

```python
from dataclasses import dataclass, field
from typing import Dict, Any, List

@dataclass
class ToolSpan:
    tool_name: str
    arguments: Dict[str, Any]
    output: Any
    duration_ms: float

@dataclass
class AgentTurnSpan:
    turn_index: int
    model_name: str
    input_tokens: int
    output_tokens: int
    tool_spans: List[ToolSpan] = field(default_factory=list)

@dataclass
class AgentTrace:
    trace_id: str
    user_id: str
    turns: List[AgentTurnSpan] = field(default_factory=list)

print("Trace schema initialized for structured observability logging.")
```

## Go deeper

Notice the distinction between span attributes: LLM spans consume input and output tokens, have reasoning blocks, and depend on model API latency. In contrast, tool execution spans consume zero LLM tokens, but involve external I/O, database connections, or subprocess execution. Capturing both within a unified tree allows developers to immediately distinguish whether a 4-second delay was caused by LLM token generation or a slow backend SQL query.

> **Tip:** Tag every trace with metadata including the git commit hash of your prompt repository and the exact pinned model version (e.g. `claude-3-5-sonnet-20241022`).

## Watch out

- Storing massive binary outputs (like 50MB PDFs or scraped HTML) directly in the trace schema; store pointers to S3/blob storage instead.
- Omitting step indices, making it impossible to reconstruct the chronological sequence of events.

## Remember

- Model agent execution as a hierarchical tree: Root Run -> Child Turn Spans -> Leaf Tool Spans.
- Record input/output tokens, durations, exact arguments, and raw outputs for every span.
- Tag traces with git commit SHAs, prompt versions, and pinned model strings for auditability.
