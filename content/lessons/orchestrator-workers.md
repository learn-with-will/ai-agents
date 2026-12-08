---
slug: orchestrator-workers
title: "Orchestrator-workers"
topic: workflows
kind: task
summary: "One model call splits a job it couldn't plan in advance into sub-tasks, worker calls handle each one, and a final call puts the results together."
goal: "Build an orchestrator that turns a catering request into sub-tasks, run a worker call per sub-task, and combine the results into one quote."
requires: [parallelization, task-decomposition]
api: ["plan_tasks()", "json.loads"]
tags: [workflows, orchestrator-workers, catering, decomposition]
related: [parallelization, task-decomposition, subagents, project-catering-agent]
---
## Why you need it

> **Key idea:** sometimes the sub-tasks themselves depend on the **request**.

Sectioning in lesson 13.3 worked because the café always runs the same three checks on a review.
Catering requests aren't like that. "Lunch for 40, 10 vegan" needs a vegan count and a main count.
"A birthday lunch for 25: 6 vegan, 2 children, and a cake if you can" also needs something for the
children and an answer about the cake, which isn't on the catering menu. Next week someone asks about
gluten. You can't write the list of sub-tasks in advance, because each request brings its own.

The fourth pattern in Anthropic's *Building effective agents* lets a model write that list:
**orchestrator-workers**.

## The pattern

> **Key idea:** the orchestrator **decides** the sub-tasks; workers do them; one call combines.

The guide's definition: "a central LLM dynamically breaks down tasks, delegates them to worker LLMs,
and synthesizes their results." It fits "complex tasks where you can't predict the subtasks needed".
And it names the difference from parallelization exactly: "the key difference from parallelization is
its flexibility—subtasks aren't pre-defined, but determined by the orchestrator based on the specific
input."

```sequence
@steps
actor code: Your code | the workflow @primary
actor orch: Orchestrator | the planning and final calls @neutral
actor work: Workers | one call per sub-task @amber
code -> orch: the catering request
= The orchestrator only plans: it returns a list of sub-tasks.
orch --> code: 3 sub-tasks, as JSON
= Your code checks the list before using it.
code -> work: one call per sub-task
= Each worker sees only its own sub-task and the menu.
work --> code: 3 results
code -> orch: request + all results
= A final call writes one quote from the pieces.
orch --> code: the quote for the customer
```

It's still a workflow: your code runs the three stages in a fixed order. Only the *list* in the
middle comes from the model. When the model also chooses what happens after each result, you have
an agent, and chapter 14 builds agents that hand work to other agents.

## The code

> **Key idea:** treat the orchestrator's plan as **data** to check, not as instructions to trust.

```python
# cafe/catering_quote.py
import json
from cafe.catering import catering_menu
from cafe.llm import complete

ORCHESTRATOR = ("You split a catering request for Corner Café into independent sub-tasks, "
                "one per part of the request that needs its own answer. Reply with only a "
                'JSON list like [{"task": "..."}], at most 4 items.')
WORKER = "You handle one part of a catering quote for Corner Café. Use only this menu: "


def plan_tasks(request: str) -> list[str]:
    reply = complete(request, system=ORCHESTRATOR)
    tasks = json.loads(reply)  # raises if the reply isn't JSON
    if not isinstance(tasks, list) or not 1 <= len(tasks) <= 4:
        raise ValueError(f"expected 1 to 4 tasks, got: {reply}")
    return [str(t["task"]) for t in tasks]

def quote(request: str) -> str:
    tasks = plan_tasks(request)                                           # orchestrator
    menu = catering_menu()
    results = [complete(t, system=WORKER + menu, effort="low") for t in tasks]  # workers
    parts = "\n\n".join(f"Task: {t}\nResult: {r}" for t, r in zip(tasks, results))
    return complete(f"Request: {request}\n\n{parts}\n\nWrite one short quote for the "
                    "customer from these results.", system=WORKER + menu)  # synthesis
```

Three details matter:

- **The plan is checked.** `json.loads` fails on a reply that isn't JSON, and the length check stops a
  plan with no tasks or with twenty. Lesson 7.1's structured outputs make the shape guaranteed; the
  limit on how many tasks stays your decision.
- **Workers get only what they need:** their own sub-task and the menu (`catering_menu()` from the
  café's catering data, lesson 12.1). A worker on "a birthday cake" doesn't need to know about the
  vegans.
- **Workers run at low effort.** Each sub-task is small, and the effort docs suggest `low` for
  "Simpler tasks that need the best speed and lowest costs, such as subagents". The workers run one
  after another here; `asyncio.gather` from lesson 13.3 would run them at the same time.

## Try it

```python
# try_catering_quote.py
from cafe.catering_quote import quote

print(quote("A birthday lunch for 25 on Friday: 6 vegan, 2 children, and a cake if you can."))
```

One run with the stand-in model, which was scripted to return three sub-tasks. This is the list of
requests the café's code sent, from the stand-in's log: each line shows the start of the system prompt,
the start of the message, and the effort:

```text
1 You split a catering request for Corner  | A birthday lunch for 25 on Friday: 6 vegan, 2 children, and  | {'effort': 'medium'}
2 You handle one part of a catering quote  | Vegan mains for 6 guests | {'effort': 'low'}
3 You handle one part of a catering quote  | Portions for 2 children | {'effort': 'low'}
4 You handle one part of a catering quote  | A birthday cake | {'effort': 'low'}
5 You handle one part of a catering quote  | Request: A birthday lunch for 25 on Friday: 6 vegan, 2 child | {'effort': 'medium'}
```

Five calls for one quote: the orchestrator, three workers, the final combination. Another request
gives another list, and that's the point of the pattern.

## When to use it

> **Key idea:** pay for an orchestrator only when the sub-tasks really **vary**.

| If the sub-tasks are… | Use |
|---|---|
| the same every time | sectioning (13.3) |
| different per request | orchestrator-workers |
| decided step by step | an agent (chapter 14) |

The guide's own examples are coding changes across many files and searches across many sources:
jobs where the number and kind of sub-tasks depends on what's asked. For the café's catering, the
variety of requests earns it. For the three fixed review checks, it would be an expensive way to write
a list you already know.

## Common mistakes

- **Trusting the orchestrator's list as it is.** Parse it, check its shape and cap its length before
  you spend a call per item.
- **Giving workers the whole request.** Each worker should see its own sub-task; extra context blurs
  its focus and costs tokens.
- **Using an orchestrator for fixed sub-tasks.** If the list never changes, write it in code.
- **Skipping the combination step.** Pasting worker results together gives the customer three answers
  instead of one quote.

## Recap

- Orchestrator-workers: one call splits the job, worker calls do the parts, one call combines.
- Unlike sectioning, the sub-tasks are decided per request by the orchestrator.
- Check the orchestrator's plan as data: valid JSON, a sensible number of tasks.
- Give each worker only its sub-task and what it needs; small sub-tasks can run at low effort.
- Choose it when sub-tasks vary between requests; use sectioning when they don't.

**You now know how to let a model plan the sub-tasks of a workflow.** Next, lesson 13.5 adds a checker
that sends work back until it's right: evaluator-optimizer.
