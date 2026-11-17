---
slug: plan-and-solve
title: "Plan-and-Solve: Upfront Task Planning"
topic: planning-and-reasoning
kind: pattern
summary: "Implement Plan-and-Solve architectures that generate explicit multi-step roadmaps before executing tool actions."
tags: [planning, reasoning, decomposition, architecture]
related: [hierarchical-task-decomposition, dynamic-replanning, task-state-tracking]
---
> **In one line:** Plan-and-Solve prompts the agent to formulate an explicit multi-step execution roadmap before taking any tool actions.

## The idea

Naive agents often suffer from **premature execution**: upon receiving a complex user goal, they immediately invoke the first tool that comes to mind, wandering into dead ends and burning tokens without a clear strategy.

The **Plan-and-Solve** pattern divides execution into two explicit phases:
1. **Planning Phase:** The model analyzes the overall goal, breaks it into subtasks, identifies tool dependencies, and writes an explicit sequential plan.
2. **Execution Phase:** The agent executes the plan step-by-step, referencing the roadmap to track progress and maintain alignment with the original objective.

| Approach | First Action Taken | Handling Dependencies | Token Efficiency on Complex Tasks |
|---|---|---|---|
| **Naive Reactive** | Immediately calls a tool | Discovers missing data reactively | Low (frequent backtracking) |
| **Plan-and-Solve** | Generates numbered roadmap | Anticipates prerequisites upfront | High (structured execution) |

## See it

Guiding an agent to generate an explicit plan before calling tools:

```python
PLANNING_SYSTEM_PROMPT = '''You are a strategic software engineering agent.

Before calling any tools, you MUST formulate an explicit 3-5 step plan.
Output your plan inside a <plan> block.
Each step must state:
- Goal of the step
- Tools required
- Verification condition

Example:
<plan>
1. Search repository for authentication middleware using `grep_search`.
2. Inspect token validation logic in `auth.ts` using `read_file`.
3. Verify test coverage by running `run_tests`.
</plan>

After planning, proceed to execute step 1.
'''

response = client.messages.create(
    model="claude-opus-5",
    max_tokens=1500,
    system=PLANNING_SYSTEM_PROMPT,
    messages=[{"role": "user", "content": "Fix the JWT expiration vulnerability."}]
)
```

## Go deeper

Upfront planning acts as an externalized chain-of-thought scratchpad. When the model writes out "Step 2 depends on the output of Step 1," its attention mechanism conditions subsequent token generation on that explicit dependency, drastically reducing tool argument errors.

> **Tip:** Instruct the model to assign unique IDs to plan steps (e.g. `[STEP-1]`, `[STEP-2]`). This makes referring to past milestones straightforward during execution.

## Watch out

- Creating rigid 15-step plans that fail completely when step 2 encounters an unexpected runtime error.
- Planning simple, one-shot questions (like "What is 2+2?") where planning adds pure latency overhead.

## Remember

- Plan-and-Solve decouples strategic roadmap generation from immediate tool execution.
- Formulating a plan forces the model to anticipate dependencies before invoking tools.
- Balance planning depth: use lightweight 3–5 step roadmaps rather than brittle, micro-managed scripts.
