---
slug: orchestrator-workers
title: "Orchestrator-workers"
topic: workflows
kind: task
summary: "Let one model call split a request into tasks, give each task to a worker call, and combine the results into one answer."
goal: "Build an orchestrator that turns a catering request into tasks, run a worker for each task, and combine the results into one quote."
requires: [parallelization, task-decomposition]
youtube: JLtvUI17VEI
youtubeLength: "2:37"
api: ["parse()", "complete()"]
tags: [workflows, orchestrator-workers, catering, decomposition]
related: [parallelization, task-decomposition, subagents, project-catering-agent]
---
## Why you need it

In lesson 13.3, the café ran the same three checks on every review. Catering requests aren't like that. "Lunch for 40, 10 vegan" needs two kinds of
mains. "A birthday lunch for 25: 6 vegan, 2 children, and a cake if you can" also needs something for the children and an answer about the cake, which
isn't on the menu. You can't list the parts in advance, because each request brings its own.

A model can write that list.

> **Orchestrator-workers:** a workflow in which one model call splits a request into tasks, other calls do them, and a last call combines the results.

The name comes from Anthropic's [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents). OpenAI's
[guide to agents](https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf) describes a similar shape for agents
and calls it the manager pattern.

## The three stages

```sequence
@steps
actor code: Your code | the workflow @primary
actor orch: Orchestrator | plans, then combines @neutral
actor work: Workers | one call per task @amber
code -> orch: the catering request
= The orchestrator only plans. It returns a list of tasks.
orch --> code: 3 tasks
= Your code checks the list before using it.
code -> work: one call per task
= Each worker sees only its own task and the menu.
work --> code: 3 results
code -> orch: the request and all the results
= A last call writes one quote from the pieces.
orch --> code: the quote for the customer
```

It is still a workflow, because your code runs the three stages in a fixed order. Only the list in the middle comes from the model. If the model also
decided what to do after each result, it would be an agent.

## The code

```python
# cafe/catering_quote.py (part 1 of 2)
from pydantic import BaseModel, ConfigDict, Field
from cafe.catering import catering_menu
from cafe.llm import complete, parse

ORCHESTRATOR = ("You split a catering request for Corner Café into independent tasks for "
                "colleagues who won't see the request. Put every number they need into the "
                "task. Don't answer the tasks.")
WORKER = ("You do one task for a catering quote at Corner Café. Answer in one or two plain "
          "sentences, with items and quantities, no prices. Use only this menu: ")


class Plan(BaseModel):
    model_config = ConfigDict(extra="forbid")
    tasks: list[str] = Field(description="1 to 4 sub-tasks, each a complete sentence.")
```

The three stages run in order:

```python
# cafe/catering_quote.py (part 2 of 2)
def quote(request: str) -> str:
    tasks = parse(request, Plan, ORCHESTRATOR).tasks  # orchestrator
    if not 1 <= len(tasks) <= 4:
        raise ValueError(f"expected 1 to 4 tasks, got {len(tasks)}")
    system = WORKER + catering_menu()
    results = [complete(task, system, small=True) for task in tasks]  # workers
    for task, result in zip(tasks, results):
        print(f"* {task}\n  -> {result}")
    parts = "\n\n".join(f"Task: {t}\nResult: {r}" for t, r in zip(tasks, results))
    return complete(f"Request: {request}\n\n{parts}\n\nWrite one short quote for the customer "
                    "from these results.", system)  # synthesis
```

- The plan is checked. Structured outputs give it the right shape, and the program refuses a plan with no tasks or with twenty.
- Each worker gets its own task and the menu, and nothing else. It doesn't see the original request, so the task has to be complete.
- The workers use the smaller model. They run one after another here. With `ThreadPoolExecutor` they could run together.

## Try it

```python
# try_catering_quote.py
from cafe.catering_quote import quote

print(quote("A birthday lunch for 25 on Friday: 6 vegan, 2 children, and a cake if you can."))
```

With `qwen3:8b`:

```text
* Prepare 25 lunch meals for Friday, including 6 vegan options, 2 children's meals, and a cake if possible.
  -> 6 vegan wraps, 2 cheese sandwiches, 17 chicken sandwiches, and 1 cake (if possible).
* Ensure 6 vegan meals are prepared for Friday, with dietary restrictions clearly noted.
  -> 6 vegan wraps, 6 fruit cups, and 6 lemonades prepared for Friday, all marked as vegan per dietary restrictions.
* Prepare 2 children's meals for Friday, suitable for young guests.
  -> Two vegan wraps, two fruit cups, and two lemonades for two children's meals.
* Arrange for a cake to be made for Friday's event, if feasible.
  -> The menu does not include a cake option; available items are vegan wrap, chicken sandwich, cheese sandwich, fruit cup, and lemonade. No cake can be arranged based on the provided menu.
We'll prepare 6 vegan wraps, 2 cheese sandwiches, 17 chicken sandwiches, and a cake (not available per menu). Children's meals included as 2 vegan wraps with fruit cups and lemonades.
```

Look at the parts. The orchestrator made four tasks that overlap: the first already contains the vegan guests, the children and the cake. The first worker planned cheese sandwiches for the children, and the third planned vegan wraps. One worker listed a cake that isn't on the menu, and another said that there is none. The final text put all of it together without noticing.

This is the usual weakness of the pattern. The workers can't see each other, so the quality depends on how well the job is divided. A larger model may do better. Code can help too: check the final quote against the number of guests and the menu, as in lesson 12.4.

## When to use it

| The parts are… | Use |
|---|---|
| the same every time | sectioning (lesson 13.3) |
| different for each request | orchestrator-workers |
| decided step by step | an agent |

An orchestrator costs at least two calls more than the work itself. For three checks that never change, that would be an expensive way to write a list
you already have.

## Common mistakes

- Using the plan without checking it. Limit the number of tasks.
- Tasks that can't be understood on their own. The worker sees nothing else.
- Skipping the last call. Three separate answers aren't a quote.
- Trusting the combined text for prices. Calculate totals in code (lesson 12.4).

## Recap

- One call splits the job, workers do the parts, and a last call combines them.
- Use it when the parts differ from request to request.
- Check the plan before you spend calls on it.
- Give each worker a complete task and only what it needs.

Next, lesson 13.5 adds a second model call that checks the first.
