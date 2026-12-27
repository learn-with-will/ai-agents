---
slug: agent-that-did-the-wrong-thing
title: "An agent that did the wrong thing"
topic: observability
kind: troubleshoot
summary: "A customer asked for three teas and got five: read the trace back to the first wrong step, find its cause, fix it and keep it as a test."
goal: "Find the first wrong step of a run in its trace, name the cause, fix it, and add the case to your tests."
requires: [traces, tool-descriptions]
youtube: "-S_BqcEOJlg"
youtubeLength: "2:42"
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
invoke_agent order_assistant
  chat qwen3:8b in=701 out=171 stop=tools
  execute_tool check_stock input={"item": "tea"} result=60 tea left.
  execute_tool place_order input={"item": "tea", "quantity": 2} result={"id": 1, "item": "tea", "quantity": 2, "total": 4.4}
  chat qwen3:8b in=914 out=153 stop=answer
invoke_agent order_assistant
  chat qwen3:8b in=823 out=948 stop=tools
  execute_tool check_stock input={"item": "tea"} result=58 tea left.
  execute_tool place_order input={"item": "tea", "quantity": 3} result={"id": 2, "item": "tea", "quantity": 3, "total": 6.6}
  chat qwen3:8b in=1817 out=176 stop=answer
```

The first task is fine: one check, one order for two. In the second, the model calls `place_order` with 3. That adds an order. It doesn't change the first one. This call is the first wrong step.

We ran the conversation six times with these tools, and it never went right from start to finish. Three runs ended like this one. In the other three, the model confirmed an order without calling `place_order` at all: "Two teas are ordered, €2.20 in total." Its instructions contain an example with almost the same sentence (lesson 3.2). So one conversation can hide more than one mistake, and you should read several traces. We stopped a seventh run, because the model kept thinking for thousands of tokens about this one small change.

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

Then play the same conversation with the old tools and the new ones:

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
invoke_agent order_assistant
  chat qwen3:8b in=821 out=2410 stop=tools
  execute_tool check_stock input={"item": "tea"} result=57 tea left.
  chat qwen3:8b in=3246 out=307 stop=tools
  execute_tool place_order input={"item": "tea", "quantity": 2} result={"id": 1, "item": "tea", "quantity": 2, "total": 4.4}
  chat qwen3:8b in=3589 out=240 stop=answer
invoke_agent order_assistant
  chat qwen3:8b in=951 out=185 stop=tools
  execute_tool change_order input={"order_id": 1, "quantity": 3} result={"id": 1, "item": "tea", "quantity": 3, "total": 6.6}
  chat qwen3:8b in=1170 out=131 stop=answer
teas ordered: 3
```

This is the end of the script's output. In the second task, the model calls `change_order` with the id of the first order, and the shop has one order for three teas. In five more runs, the shop ended with three teas every time.

The orders that were confirmed and never placed are a different mistake, and they need a protection of their own. Your code knows whether `place_order` ran. It can stop a reply that says "ordered" when no order was placed.

**Keep it as a test.** Add the conversation to the cases from lesson 17.2, with three teas in total as the expected outcome. Before you can, the café has to decide what counts: one changed order, or a cancelled and a new one. That was the open question in lesson 17.2.

A fix for one customer isn't proof. Run the case several times, and run the whole suite, because a new tool can change how the model uses the others.

## Recap

- Start with the wrong result and go back to the first wrong step.
- Ask why it was taken: instructions, tool description, tool result, retrieval, and only then the model.
- Here, a description hid what the tool does, and a tool was missing.
- Fix the cause, then add the case to your tests and run all of them.

Next, lesson 18.3 watches many runs at once.

Sources, checked 22 December 2026: writing clear tool descriptions, at [OpenAI](https://developers.openai.com/api/docs/guides/function-calling) and [Anthropic](https://www.anthropic.com/engineering/writing-tools-for-agents).
