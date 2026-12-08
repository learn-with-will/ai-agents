---
slug: planning
title: "Planning"
topic: planning-and-reasoning
kind: task
summary: "Plan first, then act: the catering agent writes a to-do list with a tool, ticks it off step by step, and keeps it in a file."
goal: "Give an agent a plan tool, make it write the plan before acting and tick it off as it goes, and keep the plan where it won't get lost."
requires: [the-agent-loop, tool-schemas, loop-limits]
api: ["update_plan", "run_loop"]
aliases: [plan-and-solve, task-state-tracking]
tags: [planning, agent-loop, tools, catering]
related: [task-decomposition, self-correction, agent-that-goes-in-circles, project-catering-agent]
---
## Why you need it

> **Key idea:** a long job goes wrong when steps get **forgotten**, not only when they go wrong.

The order assistant handles one order at a time, in two or three steps. Catering is different. A
customer writes: "Lunch for 40 on Friday, 10 of them vegan: a main and a lemonade each." Answering
means reading the catering menu, checking Friday's stock of every item, noticing what runs short,
and only then pricing it. Skip one check and the café promises food it can't make.

An agent can keep all of that in its head, until it can't. As tool results pile up, an early
intention ("still need to check lemonade") gets buried. The fix is simple and old: write the plan
down, then follow it.

## Plan first, then act

> **Key idea:** a written plan turns "remember everything" into "do the next **unticked** step".

The idea has a name in research. *Plan-and-Solve Prompting* (Wang et al., 2023) studied models
that skip steps, which the authors call "missing-step errors". Their fix has two parts: "first,
devising a plan to divide the entire task into smaller subtasks, and then carrying out the subtasks
according to the plan." They tested it on maths and reasoning questions with GPT-3, not on agents;
agents use the same idea with one difference: the plan is written with a tool, so your code can see
it, save it and show it.

For the café, that means a tool called `update_plan`. The agent calls it first with every step
unticked, and again after each step to tick it off or change it.

## The plan tool

> **Key idea:** the plan is just **data** the model sends you: a list of steps, each done or not.

```python
# cafe/planner.py (the plan tool)
STEP = {"type": "object", "additionalProperties": False, "required": ["task", "done"],
        "properties": {"task": {"type": "string"}, "done": {"type": "boolean"}}}

{"name": "update_plan", "strict": True,
 "description": "Save the whole plan as a list of steps. Call it first, and again "
                "after each step to tick it off or change the plan.",
 "input_schema": {"type": "object", "additionalProperties": False, "required": ["steps"],
                  "properties": {"steps": {"type": "array", "items": STEP}}}},
```

The agent always sends the *whole* plan, not just a change. That keeps the tool simple and means
the latest call is always the full, current plan. `PLANNER_TOOLS` in the same file also holds two
catering tools: `catering_menu` (prices, vegan or not) and `friday_stock` (portions for Friday).

Running `update_plan` saves the plan to a file and sends it back, ticked boxes and all:

```python
# cafe/planner_run.py
def save_plan(steps: list[dict]) -> str:
    lines = [f"- [{'x' if s['done'] else ' '}] {s['task']}" for s in steps]
    PLAN_FILE.write_text("\n".join(lines) + "\n", encoding="utf-8")
    left = sum(not s["done"] for s in steps)
    return f"Plan saved, {left} of {len(steps)} steps left:\n" + "\n".join(lines)
```

## Where the plan lives

> **Key idea:** keep the plan in the **context** for the model and in a **file** for everyone else.

Every `update_plan` result lands in the conversation, so the model always has its latest plan in
front of it. That's the first copy. The file `catering_plan.md` is the second, and it matters
outside the model:

| Copy | Useful for |
|---|---|
| In the context | the model's next decision |
| In a file | staff, a crash, the next day |

If the program stops halfway, the file shows how far it got. Staff can read it while the agent
works. Lesson 20.5 uses the same idea to resume an agent after a long wait.

## The prompt and the loop

> **Key idea:** the system prompt makes planning a **rule**, not a suggestion.

```python
# cafe/planner.py (the system prompt)
PLANNER_SYSTEM = """\
You plan catering orders for Corner Café. Before any other tool, write a plan with
update_plan: the steps you will take, all unticked. Work through it one step at a
time, and call update_plan after each step to tick it off. If a step turns up a
problem (an item runs short), change the plan instead of carrying on. Give the
customer your answer only when every step is ticked."""
```

The loop is the one from lesson 5.3, moved into `cafe/tool_loop.py` as `run_loop(system, tools,
run_tool, messages, limits)` so that any agent can pass in its own tools. It prints each tool call
and its result, which is how you watch a plan being followed.

## Try it

```python
# try_planner.py
from anthropic.types import MessageParam
from cafe.limits import Limits
from cafe.planner import PLANNER_SYSTEM, PLANNER_TOOLS
from cafe.planner_run import run_planner_tool
from cafe.tool_loop import run_loop

request = "Lunch for 40 on Friday, 10 of them vegan: a main and a lemonade each."
messages: list[MessageParam] = [{"role": "user", "content": request}]
print(run_loop(PLANNER_SYSTEM, PLANNER_TOOLS, run_planner_tool, messages, Limits(max_steps=12)))
```

Here is the start of one run, made with the stand-in model that plays Claude's part from a script.
Which steps Claude writes is its choice and varies between runs; the plan text and the file are
produced by the café's code. Long lines are shortened with `...`:

```text
  [tool] update_plan {'steps': [{'task': 'Read the catering menu', 'done': False}, ...]}
         -> Plan saved, 5 of 5 steps left:
- [ ] Read the catering menu
- [ ] Check Friday stock of vegan mains
- [ ] Check Friday stock of the other mains
- [ ] Check Friday stock of lemonade
- [ ] Draft the quote
  [tool] catering_menu {}
         -> {"vegan wrap": {"price": 6.5, "vegan": true, "main": true}, ...}
  [tool] update_plan {'steps': [{'task': 'Read the catering menu', 'done': True}, ...]}
         -> Plan saved, 4 of 5 steps left:
- [x] Read the catering menu
```

The run goes on to check stock, finds only 6 vegan wraps for 10 vegan guests, and changes the plan;
lesson 12.2 follows that part. Open `catering_plan.md` while it runs, and the ticks appear one by one.

## Common mistakes

- **A plan only in the model's head.** Without a tool, you can't see the plan, save it or check it
  was followed.
- **Plans that are never updated.** Ask for an update after every step, or the first plan quietly
  goes stale.
- **Sending only changes.** Have the agent send the whole plan each time; one call then tells you
  everything.
- **A plan with no step limit.** Planning adds tool calls. Raise the limit a little (12 here, not
  8), but keep one.

## Recap

- Long jobs fail when steps are forgotten; a written plan fixes that.
- Plan-and-Solve: first divide the task into subtasks, then carry them out in order.
- An `update_plan` tool makes the plan data: your code saves it, shows it and sends it back.
- Keep the plan in the context for the model and in a file for staff and for recovery.
- The system prompt makes planning a rule: plan first, tick off each step, answer when all are done.

**You now know how to make an agent plan before it acts.** Next, lesson 12.2 looks at how to break a
job into good steps, and what to do when a step changes the plan.
