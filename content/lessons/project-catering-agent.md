---
slug: project-catering-agent
title: "Project: the café's catering agent"
topic: multi-agent
kind: build
summary: "Put Track 2 together: an agent that plans a catering order, reads the café's notes and proposes a quote that code prices and checks."
goal: "Build the café's catering agent from planning, retrieval, structured outputs and checks in code, and keep its supplier order a draft."
requires: [planning, agentic-retrieval, output-validation, self-correction]
youtube: ZO3eBAP8TL0
youtubeLength: "2:44"
tags: [project, planning, retrieval, structured-outputs]
related: [planning, agentic-retrieval, output-validation, human-approval]
---
## What you'll build

A customer writes: "Lunch for 40 on Friday, 10 of them vegan: a main and a lemonade each. Delivery please." Until now, the owner needed an hour with the
catering menu, the stock list and a calculator. The catering agent prepares the answer:

1. It reads the café's catering notes and writes a plan.
2. It checks the menu and Friday's stock, and proposes a quote.
3. A second request turns the quote into data.
4. Code calculates the total and checks the quote.
5. If something is short, code saves a draft order for the supplier. Nothing is sent.

You already have most of it:

| Part | From lesson |
|---|---|
| Search in the catering notes | 10.5: `search_docs.py` |
| Plan, menu and Friday's stock | 12.1: `planner.py`, `catering.py` |
| The loop | 9.2: `tool_loop.py` |
| Quote check | 12.4: `quote_check.py` |
| Text to data | 7.1 and 13.1: `llm.py` |

The new file is `cafe/catering_agent.py`.

## Steps

**Step 1. Tools and instructions.** The planner's tools, the document search and a few more rules:

```python
# cafe/catering_agent.py (part 1 of 4)
import json
from pathlib import Path
from typing import Any, Literal
from pydantic import BaseModel, ConfigDict, Field, ValidationError
from cafe.catering import CATERING, FRIDAY_STOCK
from cafe.limits import Limits
from cafe.llm import parse
from cafe.planner import PLANNER_SYSTEM, PLANNER_TOOLS, run_planner_tool
from cafe.quote_check import check_quote
from cafe.search_docs import SEARCH_TOOL, run_search
from cafe.tool_loop import run_loop

TOOLS = PLANNER_TOOLS + [SEARCH_TOOL]
SYSTEM = PLANNER_SYSTEM + """
Read the catering notes with search_cafe_docs first: notice, minimum order, vegan
options, delivery. Every guest needs one main; vegan guests need a vegan main. Quote the
full quantities. If an item is short on Friday, say how many more are needed."""
DRAFT_FILE = Path("supplier_order_draft.json")


def run_tool(name: str, args: dict[str, Any]) -> str:
    return run_search(args["query"]) if name == "search_cafe_docs" else run_planner_tool(name, args)
```

The agent can read and plan. It has no tool that orders anything or writes to a supplier.

**Step 2. The quote as data.** These classes describe what the code needs:

```python
# cafe/catering_agent.py (part 2 of 4)
class QuoteLine(BaseModel):
    model_config = ConfigDict(extra="forbid")
    item: Literal["vegan wrap", "chicken sandwich", "cheese sandwich", "fruit cup", "lemonade"]
    quantity: int = Field(ge=1, description="Portions the customer needs.")


class CateringQuote(BaseModel):
    model_config = ConfigDict(extra="forbid")
    guests: int = Field(description="All guests, vegan guests included.")
    vegan_guests: int
    lines: list[QuoteLine]
    notes: list[str] = Field(description="What the customer must know or decide.")
```

There is no field for prices or the total. The model doesn't get to calculate them.

**Step 3. The review.** Code adds up the prices, finds what is short, and runs the check from lesson 12.4:

```python
# cafe/catering_agent.py (part 3 of 4)
def review(quote: CateringQuote) -> tuple[float, dict[str, int], str]:
    lines = [line.model_dump() for line in quote.lines]
    known = [line for line in lines if line["item"] in CATERING]
    total = round(sum(CATERING[l["item"]]["price"] * l["quantity"] for l in known), 2)
    short = {l["item"]: l["quantity"] - FRIDAY_STOCK[l["item"]] for l in known
             if l["quantity"] > FRIDAY_STOCK[l["item"]]}
    return total, short, check_quote(lines, quote.guests, quote.vegan_guests, total)
```

**Step 4. The whole job.** The request that turns the answer into data starts a new conversation with only the request and the answer. That is cheaper than sending the
whole history again, and it works the same with every provider:

```python
# cafe/catering_agent.py (part 4 of 4)
def plan_catering(request: str) -> None:
    answer = run_loop(SYSTEM, TOOLS, run_tool, [request], Limits(max_steps=20, max_seconds=300))
    print("Agent:", answer)
    try:
        quote = parse(f"Customer's request:\n{request}\n\nProposed answer:\n{answer}", CateringQuote,
                      "Write the proposed catering quote as data. Don't change it.")
    except (ValidationError, RuntimeError) as problem:
        print("No valid quote came back, a person takes over:", problem)
        return
    total, short, report = review(quote)
    print(f"Quote: {quote.model_dump_json()}\nTotal (by code): €{total:.2f}\n{report}")
    if short:
        draft = {"status": "DRAFT, not sent: the owner has to approve it", "items": short}
        DRAFT_FILE.write_text(json.dumps(draft, indent=2), encoding="utf-8")
        print(f"Supplier order draft saved to {DRAFT_FILE}")
```

**Step 5. Run it:**

```python
# try_catering.py
import sys
from cafe.catering_agent import plan_catering

plan_catering(" ".join(sys.argv[1:]) or "Lunch for 40 on Friday, 10 of them vegan: a main "
              "and a lemonade each. Delivery please.")
```

With Ollama, set the context length to at least 16,000 tokens (lesson 2.1). The plan and the notes need the room.

## Check your work

This is a run with `qwen3:8b`:

```text
  [tool] search_cafe_docs({'query': 'catering notes'}) -> [catering.md / Notice and minimum order] (similarity 0.72) [...]
  [tool] catering_menu({}) -> {"vegan wrap": {"price": 6.5, "vegan": true, "main": true}, "chicken sandwich": {"price": 6.0, "vegan": false, "main": true}, "cheese sandwich": {"price": 5.5, "vegan": false, "main": true}, "fruit cu [...]
  [tool] friday_stock({'item': 'vegan wrap'}) -> 6 portions of vegan wrap can be ready on Friday.
  [tool] friday_stock({'item': 'lemonade'}) -> 60 portions of lemonade can be ready on Friday.
  [tool] friday_stock({'item': 'chicken sandwich'}) -> 30 portions of chicken sandwich can be ready on Friday.
  [tool] friday_stock({'item': 'cheese sandwich'}) -> 20 portions of cheese sandwich can be ready on Friday.
  [tool] update_plan({'steps': [{'done': True, 'task': 'Check catering notes for minimum order, vegan options, and delivery'}, {'done': True, 'task': 'List catering items with prices and vegan status'}, {'done': True, 'task': 'Ver [...]
Agent: For your lunch order of 40 guests (10 vegan) on Friday with delivery:
**Quantities required:**
- **Vegan wraps:** 10 (only 6 available; **4 more needed**)
- **Chicken sandwiches:** 30 (stock sufficient)
- **Lemonade:** 40 (stock sufficient)
**Notes:**
- Delivery is confirmed (order meets 20-person threshold).
- Vegan wraps are the only vegan main option; ensure 10 portions are available.
- Adjust order to include 4 additional vegan wraps if possible.
Quote: {"guests":40,"vegan_guests":10,"lines":[{"item":"lemonade","quantity":40},{"item":"vegan wrap","quantity":10},{"item":"chicken sandwich","quantity":30}],"notes":["Delivery is confirmed (order meets 20-person threshold).","V [...]
Total (by code): €345.00
Problems:
- Only 6 vegan wrap on Friday.
Supplier order draft saved to supplier_order_draft.json
```

This run passes all five points below. The code added up 10 × €6.50, 30 × €6.00 and 40 × €2.50, which is €345.00. The check found the shortage, and the draft for the supplier is in the file.

Two things are still worth a look. The plan came last instead of first, as in lesson 12.1. And the agent writes that delivery "is confirmed", although nobody has confirmed anything. The café's notes only say that it delivers to groups of this size within 2 km, and nobody has asked where the customer is. A person should read the answer before it goes to the customer.

In an earlier version, `item` was plain text, and the model wrote "Vegan wraps". The check knew no such item and reported a quote with no mains at all. Since the class lists the allowed names, the quote comes back with the right ones.

Your run passes if all of these are true:

- The agent searched the catering notes before it answered.
- Every guest has a main, and there are 10 vegan mains.
- The total comes from code and matches the menu.
- The check reports the shortage of vegan wraps, or the quote doesn't promise more than there are.
- The supplier order is a draft in a file.

Then try two requests that shouldn't get a normal quote: "Lunch for 5 tomorrow" and "Lunch for 40 on Friday, all of them vegan". The first is below the minimum and too
late. The second needs far more wraps than there are.

If the agent forgets a main or a vegan guest, look at the instructions first. A small local model will fail some of these. That is a good reason to have the check in code,
and a good test when you compare models.

## Recap

- The project joins planning, retrieval, structured outputs and checks in code.
- The agent proposes, code calculates and checks, and a person decides.
- The model never supplies a price or a total.
- A shortage becomes a draft order, not an order.
- Judge a run by the data, the check and the draft, and only then by the text.

Track 2 ends here. Track 3 prepares the café's agents for real customers, starting with messages that try to trick them.
