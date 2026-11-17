---
slug: dynamic-replanning
title: "Dynamic Replanning in Changing Environments"
topic: planning-and-reasoning
kind: technique
summary: "Adapt agent execution plans on-the-fly when tool actions encounter unexpected errors, missing prerequisites, or environment changes."
tags: [planning, replanning, resilience, adaptation]
related: [plan-and-solve, hierarchical-task-decomposition, task-state-tracking]
---
> **In one line:** Dynamic replanning allows an agent to update its roadmap when tools fail or unexpected environment states emerge.

## The idea

The primary failure mode of static planning is fragility: "No plan survives contact with the runtime environment." If an agent generates a 5-step plan and step 2 fails because a required API endpoint is deprecated, continuing blindly to step 3 is guaranteed to fail.

**Dynamic Replanning** introduces a feedback branch into the execution loop:
1. **Action Execution:** Execute the planned tool call.
2. **Outcome Evaluation:** Compare the tool observation against the expected result.
3. **Plan Revision Trigger:** If the observation contradicts the plan's assumptions, pause execution and instruct the model to revise remaining steps before taking further actions.

| Planning Architecture | Reaction to Failed Tool Step | Success Rate on Complex Tasks |
|---|---|---|
| **Static Planning** | Executes remaining steps blindly | Low (cascading errors) |
| **Reactive Only** | No plan; wanders haphazardly | Moderate (incoherent exploration) |
| **Dynamic Replanning** | Detects deviation and recalculates path | High (adaptive and strategic) |

## See it

Implementing a plan evaluation check after tool execution:

```python
def check_and_replan(client, current_plan: list, failed_step: str, error_msg: str) -> list:
    replan_prompt = f'''The execution of {failed_step} failed with error:
{error_msg}

Current remaining plan:
{current_plan}

Instructions:
1. Analyze why this step failed.
2. Formulate an alternative technical approach.
3. Emit an updated list of remaining steps to reach the original goal.
'''
    resp = client.messages.create(
        model="claude-opus-5",
        max_tokens=1000,
        messages=[{"role": "user", "content": replan_prompt}]
    )
    print("Plan adapted:", resp.content[0].text)
    return parse_updated_steps(resp.content[0].text)
```

## Go deeper

Replanning must be bounded. If an agent replans on every single turn, it can fall into **hyper-reactive oscillation**: changing its entire architecture every time a minor syntax error occurs. Enforce a threshold: minor errors trigger parameter retries; only fundamental structural failures trigger full roadmap replanning.

> **Tip:** When replanning, explicitly ask the model: "What assumption in the original plan proved false?" Stating the broken assumption prevents the model from generating an identical broken plan.

## Watch out

- Replanning infinitely in a loop when a core service is completely offline.
- Discarding completed successful steps during a replan; only revise future unexecuted milestones.

## Remember

- Dynamic replanning revises remaining roadmap steps when runtime observations contradict assumptions.
- Pause execution to evaluate tool outcomes before proceeding with subsequent steps.
- Require the model to identify the invalid assumption that triggered the replan.
