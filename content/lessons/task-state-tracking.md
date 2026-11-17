---
slug: task-state-tracking
title: "Explicit Task State and Checklist Tracking"
topic: planning-and-reasoning
kind: technique
summary: "Maintain explicit task checklists and state registers in the context window to prevent goal drift and track milestone completion."
tags: [planning, state-tracking, checklists, memory]
related: [plan-and-solve, hierarchical-task-decomposition, dynamic-replanning]
---
> **In one line:** Task state tracking maintains a visible checklist of completed and pending items to anchor agent attention across multi-turn loops.

## The idea

As conversations grow long, models suffer from **attentional drift**: they get absorbed in debugging a minor regex on step 4 and completely forget the original high-level goal of step 1.

**Explicit Task State Tracking** solves this by maintaining a persistent state block in the context window. At the end of every turn, the agent updates a standardized Markdown checklist:
- `[x] Completed Steps:` Steps verified by tool outputs.
- `[>] Active Step:` The single immediate action currently executing.
- `[ ] Pending Steps:` Remaining roadmapped tasks.
- `Key Findings:` Critical facts discovered so far (e.g. IP addresses, passwords, file paths).

| State Tracking Method | Visibility to Model | Risk of Goal Drift | Overhead |
|---|---|---|---|
| **Implicit (in weights)** | Zero (relies on attention) | High | 0 tokens |
| **External Database** | Invisible unless queried | High | Low |
| **Visible Context Checklist** | Immediate on every turn | Very low | ~100 tokens / turn |

## See it

Formatting an explicit state register inside an agent loop turn:

```python
CHECKLIST_TEMPLATE = '''### Current Execution State
[x] 1. Cloned repository and located requirements.txt
[x] 2. Identified deprecated cryptography library dependency
[>] 3. Update poetry.lock and run compatibility checks
[ ] 4. Run test suite to verify no breaking regressions
[ ] 5. Commit patch and create pull request

Key Discoveries:
- Minimum required cryptography version is >= 42.0.0
- Python runtime is pinned to 3.11.8
'''

# The agent appends the updated checklist to its thoughts on every turn
def inject_state_checklist(messages: list, checklist_text: str):
    messages.append({
        "role": "user",
        "content": f"Update your execution state:\n{checklist_text}"
    })
```

## Go deeper

By enforcing a rigid checklist update protocol at each agent turn, engineering harnesses can implement automatic termination assertions. If an agent attempts to emit a final response while active or pending tasks remain on the checklist, the execution runtime intercepts the call and forces the model to either finish the remaining steps or report an explicit blocker.

Visible checklists act as psychological anchoring for transformer attention. When the model generates its next action, the self-attention heads attending to `[>] Active Step` strongly suppress actions that belong to pending steps, keeping the agent disciplined and sequential.

> **Tip:** Use standard GitHub-flavored markdown checkboxes (`- [ ]`, `- [x]`). Frontier models have been heavily trained on GitHub issues and understand checkbox semantics natively.

## Watch out

- Allowing the agent to mark a checkbox `[x]` before the corresponding tool has actually returned a successful verification result.
- Writing novel-length checklists that consume hundreds of tokens on every step.

## Remember

- Maintain an explicit Markdown checklist of completed, active, and pending steps in context.
- Visible state tracking prevents attention drift across long multi-turn execution loops.
- Update key findings alongside the checklist so discovered facts remain top-of-mind.
