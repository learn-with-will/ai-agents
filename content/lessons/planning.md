---
slug: planning
title: "Planning"
topic: planning-and-reasoning
kind: task
summary: "Have an agent write a plan with a tool, tick off the steps as it works, and keep the plan where you and your staff can see it."
goal: "Give an agent a plan tool, make it plan before it acts and update the plan as it goes, and decide which jobs need a plan at all."
requires: [the-agent-loop, tool-schemas, loop-limits]
youtube: EU99CofezHE
youtubeLength: "2:30"
api: ["update_plan"]
aliases: [plan-and-solve, task-state-tracking]
tags: [planning, agent-loop, tools, catering]
related: [task-decomposition, self-correction, agent-that-goes-in-circles, project-catering-agent]
---
## Why you need it

The order assistant handles one order in two or three steps. Catering takes longer. "Lunch for 40 on Friday, 10 of them
vegan: a main and a lemonade each" means reading the catering menu, checking Friday's stock of each item, noticing what runs
short, and only then answering. Miss one check, and the café promises food it can't make.

As tool results pile up, an early intention such as "still check the lemonade" gets lost. People write a list for that. An
agent can too.

## Plan first, then act

A 2023 paper on [plan-and-solve prompting](https://arxiv.org/abs/2305.04091) looked at models that skip steps in longer
problems. Its remedy was to have the model first divide the task into smaller ones and then work through them in order. The
authors tested it on reasoning problems with GPT-3.

An agent can do the same with one difference. It writes the plan with a tool, so your code can see it, save it and show it to
someone.

## The plan tool

```python
# cafe/planner.py (part 1 of 2)
from pathlib import Path
from typing import Any
from cafe.catering import catering_menu, friday_stock
from cafe.tools import tool

PLAN_FILE = Path("catering_plan.md")
STEP = {"type": "object", "additionalProperties": False, "required": ["task", "done"],
        "properties": {"task": {"type": "string"}, "done": {"type": "boolean"}}}
PLANNER_TOOLS = [
    tool("update_plan", "Save the whole plan as a list of steps. Call it first, and again "
         "after each step to tick it off or change the plan.",
         steps={"type": "array", "items": STEP, "description": "Every step, done or not."}),
    tool("catering_menu", "List catering items with price per portion, vegan or not, main or not."),
    tool("friday_stock", "How many portions of one catering item can be ready on Friday.",
         item={"type": "string", "description": "A catering menu item, e.g. 'vegan wrap'."}),
]
PLANNER_SYSTEM = """\
You plan catering orders for Corner Café. Before any other tool, write a plan with
update_plan: the steps you will take, none of them done. Work through it one step at a
time, and call update_plan after each step to tick it off. If a step turns up a
problem (an item runs short), change the plan instead of carrying on. Give the
customer your answer only when every step is done."""
```

The instructions make planning a rule: write the plan before any other tool, tick off each step, and change the plan when
something turns up. The café's catering data is in a small file of its own:

```python
# cafe/catering.py
"""The café's catering menu: price per portion, whether it's vegan, portions for Friday."""
import json

CATERING = {
    "vegan wrap": {"price": 6.50, "vegan": True},
    "chicken sandwich": {"price": 6.00, "vegan": False},
    "cheese sandwich": {"price": 5.50, "vegan": False},
    "fruit cup": {"price": 3.00, "vegan": True},
    "lemonade": {"price": 2.50, "vegan": True},
}
MAINS = {"vegan wrap", "chicken sandwich", "cheese sandwich"}
FRIDAY_STOCK = {"vegan wrap": 6, "chicken sandwich": 30, "cheese sandwich": 20,
                "fruit cup": 50, "lemonade": 60}


def catering_menu() -> str:
    return json.dumps({name: {**info, "main": name in MAINS} for name, info in CATERING.items()})


def friday_stock(item: str) -> str:
    if item not in CATERING:
        return f"'{item}' is not on the catering menu. Items: {', '.join(CATERING)}."
    return f"{FRIDAY_STOCK[item]} portions of {item} can be ready on Friday."
```

The other half of `planner.py` saves the plan and runs the tools:

```python
# cafe/planner.py (part 2 of 2)
def save_plan(steps: list[dict[str, Any]]) -> str:
    lines = [f"- [{'x' if s['done'] else ' '}] {s['task']}" for s in steps]
    PLAN_FILE.write_text("\n".join(lines) + "\n", encoding="utf-8")
    left = sum(not s["done"] for s in steps)
    return f"Plan saved, {left} of {len(steps)} steps left:\n" + "\n".join(lines)


def run_planner_tool(name: str, args: dict[str, Any]) -> str:
    if name == "update_plan":
        return save_plan(args["steps"])
    if name == "catering_menu":
        return catering_menu()
    return friday_stock(args["item"])
```

The agent sends the whole plan each time, not only what changed. So the latest call always holds the complete, current plan.

There are now two copies. The one in the conversation helps the model decide what to do next. The one in
`catering_plan.md` is for everyone else: the staff can follow the work, and if the program stops, the file shows how far it
got.

## Try it

```python
# try_planner.py
from cafe.limits import Limits
from cafe.planner import PLAN_FILE, PLANNER_SYSTEM, PLANNER_TOOLS, run_planner_tool
from cafe.tool_loop import run_loop

request = "Lunch for 40 on Friday, 10 of them vegan: a main and a lemonade each."
print(run_loop(PLANNER_SYSTEM, PLANNER_TOOLS, run_planner_tool, [request],
               Limits(max_steps=20, max_seconds=240)))
print(f"\n{PLAN_FILE}:\n{PLAN_FILE.read_text(encoding='utf-8')}")
```

Planning adds tool calls, so the step limit is higher than for a simple order. This is a run with `qwen3:8b`. The log shows only
the first line of each result:

```text
  [tool] catering_menu({}) -> {"vegan wrap": {"price": 6.5, "vegan": true, "main": true}, "chicken sandwich": {"price": 6.0, "vegan": false, "main": true}, "cheese sandwich": {"price": 5.5, "vegan": false, "main": true}, "fruit cu [...]
  [tool] friday_stock({'item': 'vegan wrap'}) -> 6 portions of vegan wrap can be ready on Friday.
  [tool] update_plan({'steps': [{'done': True, 'task': 'Check stock for vegan wrap'}, {'done': False, 'task': 'Check stock for lemonade'}, {'done': False, 'task': 'Check stock for chicken sandwich'}]}) -> Plan saved, 2 of 3 steps [...]
  [tool] friday_stock({'item': 'lemonade'}) -> 60 portions of lemonade can be ready on Friday.
  [tool] update_plan({'steps': [{'done': True, 'task': 'Check stock for vegan wrap'}, {'done': True, 'task': 'Check stock for lemonade'}, {'done': False, 'task': 'Check stock for chicken sandwich'}]}) -> Plan saved, 1 of 3 steps l [...]
The vegan wrap stock is only 6 portions, which is insufficient for the 10 required vegan meals. The lemonade stock (60 portions) is sufficient for all 40 meals. For the non-vegan mains (30 meals), chicken sandwiches are available, [...]

Final answer:
**Vegan wrap stock shortage**: Only 6 portions available vs. required 10. Lemonade (60 portions) and chicken sandwiches (stock not checked) are sufficient. Adjust order or confirm alternative vegan mains.

catering_plan.md:
- [x] Check stock for vegan wrap
- [x] Check stock for lemonade
- [ ] Check stock for chicken sandwich
```

The agent did some of this well. It found out that there are only 6 vegan wraps for 10 vegan guests and said so.

It also ignored two instructions. It should have written the plan first, and it should have answered only when every step was done. The plan makes the second one easy to see: chicken sandwiches are still open, and the answer admits that their stock wasn't checked. Your code can use that. It can read the plan when the agent answers and send it back to work if a step is still open.

## When a plan helps

A plan costs a tool call for every update. For two lattes, it would be the longest part of the job. It pays off when:

- the job has many steps, and forgetting one matters;
- a person wants to see the progress;
- the work may be interrupted and continued later (lesson 20.5).

Some models plan well on their own when their reasoning effort is higher. Try the job without a plan first, and add one if steps go
missing.

## Common mistakes

- Leaving the plan in the model's reasoning, where you can't see or check it.
- Never updating the plan. Ask for an update after each step.
- Trusting a ticked box. The model ticks it, and it may tick a step it never did. Compare the plan with the tool calls, or check the
  result in code (lesson 12.4).
- Planning tiny jobs.

## Recap

- Long jobs go wrong when steps are forgotten, and a written plan helps against that.
- A plan tool turns the plan into data that your code can save and show.
- The agent sends the whole plan each time and ticks off steps as it goes.
- A plan costs extra calls, so use it for jobs with many steps.
- A ticked step is a claim by the model. Check the results that matter.

Next, lesson 12.2 looks at what makes a good step.
