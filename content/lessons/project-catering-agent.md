---
slug: project-catering-agent
title: "Project: the café's catering agent"
topic: multi-agent
kind: build
summary: "Put Track 2 together: an agent that plans a catering order, reads the café's notes, checks stock, returns a validated quote, and drafts a supplier order."
goal: "Build the café's catering agent from planning, retrieval, structured output and code checks, and keep its supplier order a draft until a person approves it."
requires: [planning, agentic-retrieval, output-validation, self-correction]
tags: [project, planning, retrieval, structured-outputs]
related: [planning, agentic-retrieval, output-validation, human-approval]
---
## What you'll build

> **Key idea:** the agent **proposes**; code checks, prices and drafts; a person decides.

A customer writes: "Lunch for 40 on Friday, 10 of them vegan: a main and a lemonade each. Delivery
please." Until now this took the owner an hour with the catering menu, the stock sheet and a
calculator. The catering agent does the legwork:

1. reads the café's catering notes (notice, vegan options, delivery),
2. writes a plan and works through it, checking Friday's stock,
3. proposes a quote,
4. returns that quote as data your code can trust,
5. lets code compute the total and check the quote,
6. and saves a supplier order **draft** for anything that is short. Nothing is sent.

Every part comes from Track 2:

| Part | From lesson |
|---|---|
| Catering notes search | 10.5 `cafe/search_docs.py` |
| Plan, menu, Friday stock | 12.1 `cafe/planner.py` |
| The loop | 12.1 `cafe/tool_loop.py` |
| Quote check | 12.4 `cafe/quote_check.py` |
| Quote as data | 7.1 and 7.2: Pydantic and `parse` |

The new file is `cafe/catering_agent.py`. A run takes about eight requests: seven for the agent's
loop and one to turn its answer into data.

## Steps

**Step 1. Tools and instructions.** The planner's tools plus the document search, and the planner's
system prompt with three extra rules:

```python
# cafe/catering_agent.py (part 1 of 4)
import json
import pathlib
from anthropic.types import MessageParam
from pydantic import BaseModel, Field, ValidationError
from cafe.catering import CATERING, FRIDAY_STOCK
from cafe.limits import Limits
from cafe.planner import PLANNER_SYSTEM, PLANNER_TOOLS
from cafe.planner_run import run_planner_tool
from cafe.quote_check import check_quote
from cafe.search_docs import SEARCH_TOOL, run_search
from cafe.tool_loop import client, run_loop

TOOLS = PLANNER_TOOLS + [SEARCH_TOOL]
SYSTEM = PLANNER_SYSTEM + """
Start by reading the catering notes with search_cafe_docs: notice, minimum order, vegan
options, delivery. Quote the full quantities the customer needs. If an item is short on
Friday, say how many more are needed; never promise them."""
DRAFT_FILE = pathlib.Path("supplier_order_draft.json")


def run_tool(name: str, args: dict) -> str:
    if name == "search_cafe_docs":
        return run_search(args["query"])
    return run_planner_tool(name, args)
```

Notice what the agent *can't* do: it has no tool to place an order or contact a supplier. It can
only read and plan. That's least privilege, which chapter 16 covers properly.

**Step 2. The quote as data.** After the loop, one more request turns the agent's answer into a
`CateringQuote`, the way lesson 7.1 read orders:

```python
# cafe/catering_agent.py (part 2 of 4)
class QuoteLine(BaseModel):
    item: str = Field(description="A catering menu item, e.g. 'vegan wrap'.")
    quantity: int = Field(ge=1)


class CateringQuote(BaseModel):
    guests: int
    vegan_guests: int
    lines: list[QuoteLine]
    notes: list[str] = Field(description="What the customer must know or decide.")


def quote_as_data(messages: list[MessageParam]) -> CateringQuote | None:
    messages.append({"role": "user", "content": "Write the quote you proposed as data."})
    try:
        response = client.messages.parse(
            model="claude-opus-5-5", max_tokens=16000, messages=messages,
            tools=TOOLS, tool_choice={"type": "none"}, output_format=CateringQuote)
    except ValidationError:
        return None
    return response.parsed_output
```

The conversation still holds the agent's tool calls, so the request sends the same `tools` again,
with `tool_choice` set to `none`: this time Claude must answer, not call another tool. Note what the
model has **no** field for: prices and the total.

**Step 3. Checks by code.** Code computes the total from the catering menu, finds what is short,
and runs the quote check from lesson 12.4:

```python
# cafe/catering_agent.py (part 3 of 4)
def review(quote: CateringQuote) -> tuple[float, dict[str, int], str]:
    lines = [line.model_dump() for line in quote.lines]
    total = round(sum(CATERING[l["item"]]["price"] * l["quantity"]
                      for l in lines if l["item"] in CATERING), 2)
    short = {l["item"]: l["quantity"] - FRIDAY_STOCK[l["item"]] for l in lines
             if l["item"] in FRIDAY_STOCK and l["quantity"] > FRIDAY_STOCK[l["item"]]}
    return total, short, check_quote(lines, quote.guests, quote.vegan_guests, total)
```

**Step 4. The whole run.** The agent plans, the quote becomes data, code reviews it, and anything
short becomes a draft in a file, marked as not sent:

```python
# cafe/catering_agent.py (part 4 of 4)
def plan_catering(request: str) -> None:
    messages: list[MessageParam] = [{"role": "user", "content": request}]
    print("Agent:", run_loop(SYSTEM, TOOLS, run_tool, messages, Limits(max_steps=15)))
    quote = quote_as_data(messages)
    if quote is None:
        print("No valid quote came back: a person takes over.")
        return
    total, short, report = review(quote)
    print(f"Quote: {quote.model_dump_json()}\nTotal (by code): €{total:.2f}\n{report}")
    if short:
        draft = {"status": "DRAFT: not sent, needs the owner's approval",
                 "deliver_by": "Friday", "items": short}
        DRAFT_FILE.write_text(json.dumps(draft, indent=2), encoding="utf-8")
        print(f"Supplier order draft saved to {DRAFT_FILE}")
```

**Step 5. Run it** from the folder that holds `cafe/`, with the embedding model from lesson 10.2
installed:

```bash
python -c "from cafe.catering_agent import plan_catering; plan_catering('Lunch for 40 on Friday, 10 of them vegan: a main and a lemonade each. Delivery please.')"
```

## Check your work

> **Key idea:** check what the code **computed**, not what the agent said.

This run used the course's stand-in model, so the model's choices and words come from a script. The
search results, the plan file, the stock figures, the total, the check and the draft are real output
of the café's code. The tool trace is long; here is the end of it:

```text
Agent: Lunch for 40 on Friday: 10 vegan wraps, 20 chicken and 10 cheese sandwiches, and 40 lemonades, €255.00. Only 6 vegan wraps can be ready, so 4 more need ordering. We can deliver within 2 km.
Quote: {"guests":40,"vegan_guests":10,"lines":[{"item":"vegan wrap","quantity":10},{"item":"chicken sandwich","quantity":20},{"item":"cheese sandwich","quantity":10},{"item":"lemonade","quantity":40}],"notes":["Only 6 vegan wraps can be ready on Friday; 4 more must be ordered.","We deliver within 2 km for 20 people or more."]}
Total (by code): €340.00
Problems:
- Only 6 vegan wrap on Friday.
Supplier order draft saved to supplier_order_draft.json
```

The script was given a wrong total on purpose: "€255.00" in the agent's reply. Code computed
€340.00 from the catering menu (10 × 6.50 + 20 × 6.00 + 10 × 5.50 + 40 × 2.50). That's why the
`CateringQuote` has no price field: the customer sees the code's total, never the model's
arithmetic. The draft file holds exactly the shortfall:

```json
{
  "status": "DRAFT: not sent, needs the owner's approval",
  "deliver_by": "Friday",
  "items": {
    "vegan wrap": 4
  }
}
```

Your run passes if all of these hold, whatever Claude's wording:

- **The catering notes were searched first**, and the reply reflects them (delivery within 2 km for
  20 people or more).
- **`catering_plan.md` ends with every step ticked.**
- **Every guest has a main and 10 vegan mains are quoted**; the check reports only stock shortfalls.
- **The total comes from code**, and matches the catering menu prices.
- **The supplier order is a draft in a file**, and nothing was sent anywhere.

Try two more requests: "Lunch for 5 tomorrow" (below the minimum of 10 people, and less than 48
hours' notice) and "Lunch for 40, all vegan" (far beyond Friday's 6 wraps). In both, the agent
should say what can't be done instead of quoting it. If it doesn't, change the system prompt's rules,
then run all three again.

## Recap

- The catering agent combines planning, retrieval, structured output and code checks from Track 2.
- The agent reads and plans; it has no tool that orders or contacts anyone.
- The final quote comes back as validated data, with no price field for the model to get wrong.
- Code computes totals and shortfalls, and a shortfall becomes a supplier order draft, not an order.
- Judge a run by the plan file, the computed total, the check and the draft, not by the reply's wording.

**You now have a second, more capable agent: Track 2 is done.** Track 3 makes the café's agents safe
to run for real, starting with lesson 15.1 on prompt injection.
