---
slug: agent-that-did-the-wrong-thing
title: "An agent that did the wrong thing"
topic: observability
kind: troubleshoot
summary: "A customer asked for three teas and was charged for five: read the trace back to the first wrong step, find its cause, fix it, and keep a test."
goal: "Find the first wrong step of an agent run in its trace, name the cause (prompt, tool description, result, retrieval or model), fix it and add a regression test."
requires: [traces, tool-descriptions]
aliases: [debugging-agent-failures]
tags: [observability, debugging, tracing, testing]
related: [traces, production-monitoring, test-sets, tool-descriptions]
---
## What you see

> **Key idea:** the reply sounded **right**; the shop's records say otherwise.

A customer chats with the order assistant:

1. "Two teas, please." The assistant: "Two teas are ordered, €4.40."
2. "Actually, make that three." The assistant: "Sure, three teas it is: €6.60."

At the counter, the till shows two orders: one for two teas and one for three. Five teas, €11.00.
Nothing crashed, no error was logged, and each reply, read on its own, was correct. Something in
between went wrong.

## Why it happens

> **Key idea:** start from the **end state** and walk the trace back to the first wrong step.

Lesson 18.1 traced every turn. Here are the two tasks of this chat, run with the course's stand-in
model playing Claude's part. The spans, tool inputs and the shop's records are real output of the
café's code:

```text
invoke_agent order_assistant
  anthropic.messages.create [OK] stop_reason=tool_use
  execute_tool place_order input={"item": "tea", "quantity": 2} output={"id": 1, "item": "tea", "quantity": 2, "total": 4.4}
  anthropic.messages.create [OK] stop_reason=end_turn
invoke_agent order_assistant
  anthropic.messages.create [OK] stop_reason=tool_use
  execute_tool place_order input={"item": "tea", "quantity": 3} output={"id": 2, "item": "tea", "quantity": 3, "total": 6.6}
  anthropic.messages.create [OK] stop_reason=end_turn
Orders: [{'id': 1, 'item': 'tea', 'quantity': 2, 'total': 4.4}, {'id': 2, 'item': 'tea', 'quantity': 3, 'total': 6.6}] | teas ordered: 5
```

Walk it backwards. The wrong end state (5 teas) was created by order 2. Order 2 came from the second
turn's `place_order` call with `quantity: 3`. The first turn was fine. So the **first wrong step** is
that call: the customer wanted to *change* order 1, and the agent *placed* a new one.

Then ask why the model chose that call. There are five usual suspects:

| Suspect | Question to ask |
|---|---|
| System prompt | did it say what to do in this case? |
| Tool description | did it say what the tool really does? |
| Tool result | did a result mislead the next step? |
| Retrieval | did it fetch the wrong passage? |
| The model | was everything clear, and it still erred? |

Check them in that order; the last one is the rarest cause you can do something about. Here, the
prompt says nothing about corrections, and `place_order`'s description says "Order a quantity of one
menu item." Nothing says that each call **adds** an order, and no tool can change one. Given "make
that three" and only `place_order`, calling it again with 3 is a reasonable reading. The tool set
made the right action impossible and the wrong one look right.

## How to fix it

> **Key idea:** fix the **cause**, then turn the case into a test so it stays fixed.

Two changes, both in a new file so the earlier lessons keep working. A description that says what
`place_order` really does, and a tool for corrections:

```python
# cafe/order_changes.py (part 1 of 2)
PLACE = ("Place a NEW order for one menu item. Every call adds an order; it never changes "
         "an earlier one. To correct an order already placed in this chat, use change_order.")
CHANGE_ORDER: ToolParam = {
    "name": "change_order", "strict": True,
    "description": ("Change the quantity of an order already placed in this chat, for example "
                    "when the customer says 'make that three'. Use the order's id."),
    "input_schema": {"type": "object", "additionalProperties": False,
                     "required": ["order_id", "quantity"],
                     "properties": {"order_id": {"type": "integer"},
                                    "quantity": {"type": "integer"}}},
}
```

`TOOLS_V3` is `TOOLS` with the new description and `change_order` added, and `run_tool_v3` runs
`change_order` against the shop (adjusting stock and the order's total) and hands every other tool
to `run_tool`:

```python
# cafe/order_changes.py (part 2 of 2)
def run_tool_v3(name: str, args: dict) -> str:
    if name != "change_order":
        return run_tool(name, args)
    order = next((o for o in shop.ORDERS if o["id"] == args["order_id"]), None)
    if order is None:
        return f"No order {args['order_id']} in this chat."
    extra = args["quantity"] - order["quantity"]
    if args["quantity"] < 1 or extra > shop.STOCK[order["item"]]:
        return f"Can't change it to {args['quantity']}; {shop.STOCK[order['item']]} more left."
    shop.STOCK[order["item"]] -= extra
    order["quantity"] = args["quantity"]
    order["total"] = round(shop.MENU[order["item"]] * args["quantity"], 2)
    return json.dumps(order)
```

Now the **test**. It replays the conversation and checks the end state, not the wording:

```python
# tests/test_corrections.py
from anthropic.types import MessageParam
from cafe import shop
from cafe.limits import Limits
from cafe.order_changes import TOOLS_V3, run_tool_v3
from cafe.traced_assistant import take_turn


def test_make_that_three() -> None:
    messages: list[MessageParam] = []
    for said in ["Two teas, please.", "Actually, make that three."]:
        messages.append({"role": "user", "content": said})
        take_turn(messages, Limits(max_steps=6), task_id="test-make-that-three",
                  tools=TOOLS_V3, run=run_tool_v3)
    teas = sum(o["quantity"] for o in shop.ORDERS if o["item"] == "tea")
    assert teas == 3, f"{teas} teas ordered: {shop.ORDERS}"
```

The course ran it with `pytest` twice, with the stand-in replaying each behaviour. Replaying the old
behaviour (a second `place_order`), it fails; the end of its output:

```text
E       AssertionError: 5 teas ordered: [{'id': 1, 'item': 'tea', 'quantity': 2, 'total': 4.4}, {'id': 2, 'item': 'tea', 'quantity': 3, 'total': 6.6}]
FAILED test_corrections.py::test_make_that_three - AssertionError: 5 teas ord...
```

Replaying a `change_order(1, 3)` call, it passes (`1 passed`), and the trace shows one order of three
teas. Note what the stand-in can and can't prove: it shows your tools and your test work. Whether
Claude now picks `change_order` is a question about the model, answered only by running the test
against it with your key; chapter 17 turns cases like this into an eval you run on every change.

## Recap

- Start from the wrong end state and walk the trace back to the first wrong step.
- Ask why the model took that step: prompt, tool description, tool result, retrieval, then the model.
- Here a tool description hid that each call adds an order, and no tool could change one.
- Fix the cause (a clearer description and a `change_order` tool), not the symptom.
- Turn every bug into a test that checks the end state, so it stays fixed.

**You now know how to debug an agent from its trace.** Next, lesson 18.3 looks at watching many runs
at once in production.
