---
slug: agent-that-did-the-wrong-thing
title: "An agent that did the wrong thing"
topic: observability
kind: troubleshoot
summary: "A customer asked for three teas and got five: read the trace back to the first wrong step, find its cause, fix it and keep it as a test."
goal: "Find the first wrong step of a run in its trace, name the cause, fix it, and add the case to your tests."
requires: [traces, tool-descriptions]
aliases: [debugging-agent-failures]
tags: [observability, debugging, tracing, testing]
related: [traces, production-monitoring, test-sets, tool-descriptions]
api: ["change_order"]
---
## What you see

A customer chats with the order assistant:

1. "Two teas, please."
2. "Actually, make that three."

The replies sound right. At the counter, the till shows two orders: one for two teas and one for three. That makes five teas. Nothing crashed, and no error was logged.

## Why it happens

Start from the wrong result and go back through the trace until you find the first wrong step. This is the conversation with `qwen3:8b` and the tools from lesson 4.2:

```text
@@teas_before@@
```

@@teas_note@@

Now ask why the model made that call. Check these causes in order:

| Cause | Question |
|---|---|
| Instructions | did they say what to do in this case? |
| Tool description | did it say what the tool really does? |
| Tool result | did an earlier result mislead the model? |
| Retrieval | did a search return the wrong passage? |
| Model | was everything clear, and it still went wrong? |

Here, the instructions say nothing about corrections. The description of `place_order` says "Order a quantity of one menu item." It doesn't say that every call adds a new order. And there is no tool to change one. The model had no way to do the right thing.

The last cause is tempting, because it means that the fault lies elsewhere. Check the first four before you blame the model.

## How to fix it

**Fix the cause.** The description now says that each call adds an order, and a second tool makes corrections possible:

```python
# cafe/order_changes.py (part 1 of 2)
import json
from typing import Any
from cafe import shop
from cafe.tools import TOOLS, run_tool, tool

PLACE = {**TOOLS[2], "description": (
    "Place a NEW order for one menu item. Every call adds an order and never changes an "
    "earlier one. To correct an order already placed in this chat, use change_order.")}
CHANGE_ORDER = tool(
    "change_order",
    "Set a new quantity for an order already placed in this chat, for example when the "
    "customer says 'make that three'. Never place a second order for a correction.",
    order_id={"type": "integer", "description": "The id that place_order returned."},
    quantity={"type": "integer", "description": "The new total quantity, 1 or more."})
TOOLS_V3 = [TOOLS[0], TOOLS[1], PLACE, CHANGE_ORDER]
```

The new tool changes the order, the stock and the total:

```python
# cafe/order_changes.py (part 2 of 2)
def run_tool_v3(name: str, args: dict[str, Any]) -> str:
    if name != "change_order":
        return run_tool(name, args)
    order = next((o for o in shop.ORDERS if o["id"] == args["order_id"]), None)
    if order is None:
        return f"There is no order {args['order_id']} in this chat."
    extra = args["quantity"] - order["quantity"]
    if args["quantity"] < 1 or extra > shop.STOCK[order["item"]]:
        return f"Can't change it to {args['quantity']}. {shop.STOCK[order['item']]} more left."
    shop.STOCK[order["item"]] -= extra
    order["quantity"] = args["quantity"]
    order["total"] = round(shop.MENU[order["item"]] * args["quantity"], 2)
    return json.dumps(order)
```

Then play the same conversation again:

```python
# try_corrections.py
from cafe import shop
from cafe.model import Message
from cafe.order_changes import TOOLS_V3, run_tool_v3
from cafe.tools import TOOLS, run_tool
from cafe.trace_tree import print_tree
from cafe.traced_assistant import take_turn
from cafe.tracing import SPANS

for title, tools, run in [("before", TOOLS, run_tool), ("after", TOOLS_V3, run_tool_v3)]:
    shop.ORDERS.clear()
    SPANS.clear()
    messages: list[Message] = []
    print(f"=== {title}")
    for said in ["Two teas, please.", "Actually, make that three."]:
        messages.append(said)
        print(f"You: {said}\nCafé: {take_turn(messages, 'teas', tools, run)}")
    print_tree(SPANS.get_finished_spans())
    print("teas ordered:", sum(o["quantity"] for o in shop.ORDERS if o["item"] == "tea"))
```

```text
@@teas_after@@
```

@@teas_after_note@@

**Keep it as a test.** Add the conversation to the cases from lesson 17.2, with three teas in total as the expected outcome. Before you can, the café has to decide what counts: one changed order, or a cancelled and a new one. That was the open question in lesson 17.2.

A fix for one customer isn't proof. Run the case several times, and run the whole suite, because a new tool can change how the model uses the others.

## Recap

- Start with the wrong result and go back to the first wrong step.
- Ask why it was taken: instructions, tool description, tool result, retrieval, and only then the model.
- Here, a description hid what the tool does, and a tool was missing.
- Fix the cause, then add the case to your tests and run all of them.

Next, lesson 18.3 watches many runs at once.

Sources, checked 22 December 2026: writing clear tool descriptions, at [OpenAI](https://developers.openai.com/api/docs/guides/function-calling) and [Anthropic](https://www.anthropic.com/engineering/writing-tools-for-agents).
