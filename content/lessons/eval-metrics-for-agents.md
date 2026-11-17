---
slug: eval-metrics-for-agents
title: "Trajectory and End-State Metrics for Agents"
topic: evals-and-observability
kind: technique
summary: "Measure trajectory-level and step-level metrics including tool selection accuracy, retrieval recall, and cost alongside final-answer pass rates."
tags: [evals, metrics, tool-accuracy, trajectories]
related: [eval-benchmarks-and-testsets, llm-as-a-judge, structured-trace-anatomy]
---
> **In one line:** Evaluate agents on both end-state success (did it complete the goal?) and trajectory efficiency (how cleanly and safely did it get there?).

## The idea

Relying solely on final answer accuracy gives an incomplete and misleading view of agent health. An agent might achieve a 90% final success rate, yet take 35 unnecessary tool calls, trigger 12 schema validation errors, and consume \$2.50 per run when a 3-step trajectory costing \$0.04 would suffice.

Comprehensive agent evaluation tracks two orthogonal metric classes:
1. **End-State Metrics (Outcome):**
   - *Task Completion Rate (Pass@1 / Pass@k):* Percentage of tasks where all acceptance criteria were satisfied.
   - *Factual Grounding:* Proportion of claims in the final answer supported by retrieved evidence.
2. **Trajectory Metrics (Process):**
   - *Tool Selection Precision:* Did the agent invoke appropriate tools without hallucinated tool names?
   - *Argument Validity:* Percentage of tool calls passing parameter validation on the first attempt.
   - *Trajectory Length & Efficiency:* Number of steps and loop turns taken relative to the optimal path.
   - *Cost & Latency per Task:* Total cumulative token cost and wall-clock execution duration.

| Metric | Measurement Target | What It Diagnoses |
|---|---|---|
| **Pass@1** | End-state validation | Raw model competence and goal delivery |
| **Tool Call Precision** | Per-step trajectory | Tool description clarity and prompt guidance |
| **Error Recovery Rate** | Multi-turn loops | Agent resilience when an API returns an error |
| **Cost per Task** | Full run accounting | Economic feasibility and loop efficiency |

## See it

Computing multi-dimensional evaluation metrics for an agent run:

```python
def compute_trajectory_metrics(trajectory: list, optimal_steps: int) -> dict:
    tool_calls = [step for step in trajectory if step["type"] == "tool_use"]
    errors = [step for step in trajectory if step["type"] == "error"]
    total_tokens = sum(step["tokens"] for step in trajectory)
    
    return {
        "total_steps": len(trajectory),
        "step_overhead_ratio": round(len(trajectory) / optimal_steps, 2),
        "tool_error_rate": round(len(errors) / max(1, len(tool_calls)), 2),
        "total_tokens": total_tokens,
        "loop_detected": len(set(s.get("tool_name") for s in tool_calls)) < len(tool_calls) / 3
    }

# Evaluating a 5-step run against a 3-step optimal baseline
metrics = compute_trajectory_metrics([
    {"type": "tool_use", "tool_name": "search", "tokens": 400},
    {"type": "error", "message": "Missing param", "tokens": 150},
    {"type": "tool_use", "tool_name": "search", "tokens": 350},
    {"type": "tool_use", "tool_name": "fetch", "tokens": 800},
    {"type": "final_answer", "tokens": 200}
], optimal_steps=3)

print("Run Trajectory Metrics:", metrics)
```

## Go deeper

Per-step metrics are crucial because they uncover subtle degradations before they cause catastrophic end-state failures. For instance, if an updated system prompt causes the tool error rate to rise from 2% to 18%, the agent might still recover and pass the test case through brute-force retries, masking a severe latency and cost regression.

> **Tip:** Track `Pass@k` (pass rate over $k$ independent samples) to measure the fundamental problem-solving capability of the agent versus `Pass@1` which measures consistency.

## Watch out

- Celebrating high pass rates without tracking total token expenditure per completed task.
- Treating trajectory length as the only efficiency metric; 2 slow calls to Opus may cost more than 5 fast calls to Haiku.

## Remember

- Measure both end-state goal satisfaction and intermediate trajectory efficiency metrics.
- Track tool selection accuracy, parameter validity, and error recovery rates on every step.
- Per-step trajectory metrics expose costly retry loops and regressions that final pass rates conceal.
