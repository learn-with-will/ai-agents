---
slug: hierarchical-task-decomposition
title: "Hierarchical Task Decomposition"
topic: planning-and-reasoning
kind: technique
summary: "Decompose complex, long-horizon user objectives into manageable hierarchies of milestones, subtasks, and atomic tool actions."
tags: [planning, decomposition, hierarchy, architecture]
related: [plan-and-solve, dynamic-replanning, task-state-tracking]
---
> **In one line:** Hierarchical task decomposition breaks vague, long-horizon goals into high-level milestones and leaf-level tool calls.

## The idea

Frontier language models struggle with long-horizon tasks when asked to operate across large cognitive leaps. Asking an agent: "Migrate this legacy Django monolith to FastAPI microservices" invites chaos if approached as a single unconstrained loop.

**Hierarchical Task Decomposition** structures problem spaces across three distinct abstraction layers:
1. **Milestones (Strategic Layer):** Broad phases of work (e.g. "Audit database models", "Implement API endpoints", "Write integration tests").
2. **Subtasks (Tactical Layer):** Specific deliverables within a milestone (e.g. "Extract user auth routes into router.py").
3. **Atomic Actions (Operational Layer):** Individual tool invocations (e.g. `read_file`, `write_file`, `run_pytest`).

| Layer | Time Horizon | Decided By | Example |
|---|---|---|---|
| **Milestone** | Days / Hours | High-level planner prompt | "Phase 1: Database Migration" |
| **Subtask** | Minutes | Execution controller | "Create SQLAlchemy models for Users" |
| **Atomic Action** | Seconds | Active tool call | `write_file(path="models/user.py")` |

## See it

Structuring decomposed task hierarchies as typed Python models:

```python
from pydantic import BaseModel
from typing import List

class AtomicAction(BaseModel):
    tool_name: str
    rationale: str

class Subtask(BaseModel):
    title: str
    actions: List[AtomicAction]

class Milestone(BaseModel):
    phase: str
    subtasks: List[Subtask]

resp = client.messages.create(
    model="claude-opus-5",
    max_tokens=2048,
    output_config={"format": {"type": "json_schema", "schema": Milestone.model_json_schema()}},
    messages=[{"role": "user", "content": "Plan auth migration."}]
)
```

## Go deeper

In practice, hierarchical decomposition prevents context bloat by scoping intermediate tool outputs to their respective subtask. When an operational action completes, the tactical layer digests the raw output into a concise milestone summary, shielding the high-level planner from low-level noise and ensuring long-range consistency across hundreds of execution steps.

Decomposition enforces **bounded context windows**. Instead of dumping the entire codebase migration into one transcript, the agent works on Subtask 1, commits its progress, clears its working memory, and begins Subtask 2 with a clean context, passing only the updated state forward.

> **Tip:** Keep leaf-level subtasks small enough to complete within 3 to 5 tool invocations. If a subtask requires 20 tool calls, it should be split into smaller subtasks.

## Watch out

- Over-decomposing simple 2-step tasks into absurd 5-tier organizational hierarchies.
- Failing to verify prerequisites between parent and child milestones before kicking off workers.

## Remember

- Hierarchical decomposition organizes goals into Milestones, Subtasks, and Atomic Actions.
- Isolating subtasks enables agents to execute with clean, unpolluted context windows.
- Size subtasks so that each can complete within 3–5 targeted tool invocations.
