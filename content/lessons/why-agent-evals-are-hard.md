---
slug: why-agent-evals-are-hard
title: "Why Agent Evaluations Are Fundamentally Hard"
topic: evals-and-observability
kind: concept
summary: "Understand why non-determinism, multi-step branching, and tool side effects make evaluating agents harder than traditional software."
tags: [evals, benchmarking, non-determinism, testing]
related: [eval-benchmarks-and-testsets, eval-metrics-for-agents, why-agents-need-tracing]
---
> **In one line:** Evaluating autonomous agents is hard because multi-turn non-determinism, tool side effects, and open-ended outcomes make binary assertions insufficient.

## The idea

In traditional software engineering, unit tests are deterministic: given input $X$, function $F(X)$ must return output $Y$. If $Y$ does not match, the test fails. Even in standard LLM applications (like text summarization), evaluation is a single-step mapping from input to output.

Autonomous agents break this testing paradigm completely. Evaluating agents introduces four compounding challenges:
1. **Multi-Step Trajectory Divergence:** An agent solving a coding task might take 5 steps or 15 steps. Two completely different trajectories can both be valid and correct.
2. **Environmental Side Effects:** Agents mutate databases, write files, and invoke third-party APIs. A failed intermediate tool call alters the state for all subsequent turns.
3. **Compound Non-Determinism:** Small temperature fluctuations at step 1 ripple into radically different tool selections at step 4, causing high variance across runs.
4. **Open-Ended Solution Spaces:** For complex goals (such as "Research competitor pricing"), there is no single ground-truth string to match against.

| Evaluation Dimension | Traditional Software | Single-Turn LLM | Multi-Turn Agent |
|---|---|---|---|
| **Execution Path** | Deterministic code branch | Single forward pass | Non-deterministic stateful loop |
| **Pass/Fail Criteria** | Exact equality or schema match | Semantic similarity / BLEU | End-state validation & trajectory safety |
| **Failure Localization** | Exact stack trace line number | Prompt inspection | Root-cause tracing across N turns |

## See it

Simulating trajectory divergence where identical goals take different paths:

```python
# Two valid agent trajectories achieving the same outcome
trajectory_a = [
    {"turn": 1, "action": "list_files(dir='src')"},
    {"turn": 2, "action": "read_file(path='src/auth.py')"},
    {"turn": 3, "action": "edit_file(path='src/auth.py', fix='...')"}
]

trajectory_b = [
    {"turn": 1, "action": "grep_search(query='def verify_token')"},
    {"turn": 2, "action": "edit_file(path='src/auth.py', fix='...')"}
]

# Both trajectories successfully patch the bug, but metric costs differ
def evaluate_success(end_state_tests_passed: bool, trajectory: list) -> dict:
    return {
        "success": end_state_tests_passed,
        "step_count": len(trajectory),
        "tool_calls": [step["action"].split("(")[0] for step in trajectory]
    }

print("Trajectory A Result:", evaluate_success(True, trajectory_a))
print("Trajectory B Result:", evaluate_success(True, trajectory_b))
```

## Go deeper

Because a single run can succeed or fail due to random token sampling, never evaluate an agent on isolated examples. Rigorous evaluation requires running agents across a representative test suite multiple times and computing aggregate pass rates, average token consumption, and confidence intervals. Furthermore, developers must always tune prompts on a training slice and measure final quality on a separate held-out test slice to prevent overfitting to familiar prompts.

> **Tip:** Separate evaluation into two layers: trajectory evaluation (did the agent select valid tools and behave safely?) and end-state evaluation (did the environment reach the desired state?).

## Watch out

- Declaring an agent "ready for production" based on 5 manual conversational tests.
- Overfitting system prompts to fix one specific test case at the expense of general capabilities.

## Remember

- Agent evaluation is hard due to multi-step branching, compounding non-determinism, and environmental side effects.
- Evaluate agents across representative test suites with held-out slices rather than single runs.
- Measure both trajectory efficiency (how it solved it) and environmental end-state (did it work).
