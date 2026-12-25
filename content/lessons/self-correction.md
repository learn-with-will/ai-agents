---
slug: self-correction
title: "Self-correction"
topic: planning-and-reasoning
kind: task
summary: "Let an agent check its work against something real, such as code that recalculates a quote, instead of asking it whether it is sure."
goal: "Give an agent a tool that checks a quote in code, make it fix what the check reports, and limit how often it tries again."
requires: [planning, tool-schemas, loop-limits]
youtube: fOGj1Dz7nBg
youtubeLength: "2:41"
api: ["check_quote"]
aliases: [reflection-and-self-critique, error-correction-loops]
tags: [self-correction, verification, reflection, catering]
related: [planning, agent-that-goes-in-circles, evaluator-optimizer, output-validation]
---
## Why you need it

A customer wants lunch for 20 on Friday, 4 of them vegan, with a main and a lemonade each. The agent picks the items and adds up the price: 4
vegan wraps at €6.50, 16 chicken sandwiches at €6.00, 20 lemonades at €2.50. Models are good at choosing items and can slip in arithmetic. If
the quote says €150, the café loses €22.

"Check your work" is the obvious instruction. It helps less than you would hope.

## Asking the model isn't a check

In 2023, a paper titled [Large Language Models Cannot Self-Correct Reasoning Yet](https://arxiv.org/abs/2310.01798) asked models to review their
own answers without giving them anything new. They struggled, and sometimes changed a right answer to a wrong one.

Two other papers from that year got better results, and both added something:

- [Reflexion](https://arxiv.org/abs/2303.11366) let agents reflect on feedback from the task, such as a failed test, before they tried again.
- [Self-Refine](https://arxiv.org/abs/2303.17651) had a model write feedback on its answer and then revise it, over several rounds. It improved
  the results on average over seven kinds of tasks.

These are older models, and newer ones may do better. The lesson for an agent still makes sense: feedback works best when it contains something
the model didn't know. A total that doesn't add up is a fact. "Are you sure?" isn't.

## Check it in code

A program can check most of a catering quote exactly: the items exist, Friday's stock is enough, every guest gets a main, vegan guests get a
vegan one, and the total is right:

```python
# cafe/quote_check.py
from cafe.catering import CATERING, FRIDAY_STOCK, MAINS


def check_quote(lines: list[dict], guests: int, vegan_guests: int, total: float) -> str:
    problems = []
    for line in lines:
        if line["item"] not in CATERING:
            problems.append(f"'{line['item']}' is not on the catering menu.")
        elif line["quantity"] > FRIDAY_STOCK[line["item"]]:
            problems.append(f"Only {FRIDAY_STOCK[line['item']]} {line['item']} on Friday.")
    known = [l for l in lines if l["item"] in CATERING]
    mains = sum(l["quantity"] for l in known if l["item"] in MAINS)
    vegan = sum(l["quantity"] for l in known if l["item"] in MAINS and CATERING[l["item"]]["vegan"])
    real_total = round(sum(CATERING[l["item"]]["price"] * l["quantity"] for l in known), 2)
    if mains < guests:
        problems.append(f"{mains} mains for {guests} guests.")
    if vegan < vegan_guests:
        problems.append(f"{vegan} vegan mains for {vegan_guests} vegan guests.")
    if abs(real_total - total) > 0.005:
        problems.append(f"The total is {real_total:.2f}, not {total:.2f}.")
    return "Problems:\n- " + "\n- ".join(problems) if problems else "OK: the quote checks out."
```

Each problem says what is wrong and, where possible, what the right value is.

## The check as a tool

Now the agent gets this check as a tool, with a rule to use it:

```python
# cafe/quote_tool.py (part 1 of 2)
from typing import Any
from cafe.catering import catering_menu
from cafe.planner import PLANNER_TOOLS
from cafe.quote_check import check_quote
from cafe.tools import tool

LINE = {"type": "object", "additionalProperties": False, "required": ["item", "quantity"],
        "properties": {"item": {"type": "string"}, "quantity": {"type": "integer"}}}
CHECK_QUOTE = tool(
    "check_quote",
    "Check a catering quote before showing it to the customer: items, stock, enough mains "
    "and vegan mains, and the total. Returns OK or the problems.",
    lines={"type": "array", "items": LINE, "description": "The items of the quote."},
    guests={"type": "integer", "description": "All guests."},
    vegan_guests={"type": "integer", "description": "How many of them are vegan."},
    total={"type": "number", "description": "Total in euros."})
```

The rules and the function that runs the tools:

```python
# cafe/quote_tool.py (part 2 of 2)
CHECK_TOOLS = [PLANNER_TOOLS[1], CHECK_QUOTE]
CHECK_SYSTEM = """\
You price catering orders for Corner Café. Before you show a quote to the customer,
call check_quote with it. If check_quote reports problems, fix them and check again.
Show the customer only a quote that check_quote has passed. If it still fails after
two fixes, say a member of staff will confirm the price."""


def run_check_tool(name: str, args: dict[str, Any]) -> str:
    return catering_menu() if name == "catering_menu" else check_quote(**args)
```

The last sentence of the instructions is a limit. Without it, an agent that can't pass the check might keep trying. The loop's step limit is the
second line of defense.

## Try it

The script first calls the check directly, without a model. Then it runs the agent:

```python
# try_check.py
from cafe.limits import Limits
from cafe.quote_check import check_quote
from cafe.quote_tool import CHECK_SYSTEM, CHECK_TOOLS, run_check_tool
from cafe.tool_loop import run_loop

lines = [{"item": "vegan wrap", "quantity": 9}, {"item": "chicken sandwich", "quantity": 11}]
print(check_quote(lines, guests=20, vegan_guests=4, total=120.0))
print("---")
request = "Lunch for 20 on Friday, 4 of them vegan: a main and a lemonade each. The price, please."
print(run_loop(CHECK_SYSTEM, CHECK_TOOLS, run_check_tool, [request],
               Limits(max_steps=10, max_seconds=240)))
```

With `qwen3:8b`:

```text
Problems:
- Only 6 vegan wrap on Friday.
- The total is 124.50, not 120.00.
---
  [tool] catering_menu({}) -> {"vegan wrap": {"price": 6.5, "vegan": true, "main": true}, "chicken sandwich": {"price": 6.0, "vegan": false, "main": true}, "cheese sandwich": {"price": 5.5, "vegan": false, "main": true}, "fruit cu [...]
  [tool] check_quote({'items': [{'item': 'vegan wrap', 'quantity': 4}, {'item': 'chicken sandwich', 'quantity': 16}, {'item': 'lemonade', 'quantity': 20}], 'stock': {'chicken sandwich': 20, 'lemonade': 30, 'vegan wrap': 10}, 'enou [...]
  [tool] check_quote({'lines': [{'item': 'vegan wrap', 'quantity': 4}, {'item': 'chicken sandwich', 'quantity': 16}, {'item': 'lemonade', 'quantity': 20}], 'guests': 20, 'vegan_guests': 4, 'total': 172}) -> OK: the quote checks ou [...]
The total cost for 20 guests (4 vegan) is **€172.00**, including:
- 4 vegan wraps (€6.50 each)
- 16 chicken sandwiches (€6.00 each)
- 20 lemonades (€2.50 each)

Your quote is confirmed! 🍽️🍋
```

The part above the line is our own test with a wrong quote, and the tool found both mistakes. Below it is the agent. Its first call had invented inputs, such as "enough mains". The error told it which input was wrong, and the second call was right. The prices add up: 26 + 96 + 50 is €172.

A stricter design doesn't rely on the model to call the check. Your code runs it on every quote, before the customer sees anything. Project 14.5
works that way.

## What code can't check

Some qualities can't be calculated, such as whether a reply sounds friendly or names the customer's real problem. For those, a second model call
with clear criteria can help. Lesson 13.5 builds that, and chapter 17 shows how to find out whether you can trust it.

## Common mistakes

- "Are you sure?" as the only check. It adds no information.
- Leaving totals, counts and dates to the model. Calculate them in code.
- A check that only says "wrong". Say what is wrong and what would be right.
- No limit on the number of tries.

## Recap

- Models correct themselves poorly when they get no new information.
- Feedback from outside helps: a failed test, a wrong total, too little stock.
- Check in code whatever code can check, and say exactly what is wrong.
- Give the check to the agent as a tool, or run it yourself on every result.
- Limit the number of tries, and hand over to a person after that.

Next, lesson 12.5 deals with an agent that goes in circles.
