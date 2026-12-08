---
slug: tool-use
title: "Tool use"
topic: tools
kind: task
summary: "Give Claude its first tool, get_menu, and run one round trip by hand: the request, the tool_use block, your function, the tool_result and the answer."
goal: "Define a tool with a name, description and input schema, read Claude's tool_use block, run the function and send back a tool_result."
requires: [messages-api, conversations]
api: ["tools", "tool_use", "tool_result"]
aliases: [defining-tools, the-tool-round-trip]
tags: [tool-use, function-calling, tools, round-trip]
related: [tool-schemas, tool-choice, server-tools, the-agent-loop]
---
## Why you need it

> **Key idea:** a tool lets Claude **ask** your program for facts it can't know.

A customer asks the order assistant: "What can I get for under €3?" Claude knows what cafés
usually sell, but not what Corner Café sells today or at what price. A system prompt can't fix
that, because the menu changes. The café's program has the answer: `shop.MENU`. What's missing is
a way for Claude to say "please look at the menu", and for the program to hand back what it finds.

That is **tool use**, also called function calling. Anthropic's documentation sums up who decides:
"Claude determines when to call a tool based on the user's request and the tool's description."
This lesson runs one tool call from start to finish, by hand, so you see every piece. Lesson 5.1
then puts the same steps in a loop.

## A tool definition

> **Key idea:** a tool definition has three parts: a **name**, a **description** and an input schema.

> **Tool definition:** the description of one tool that you send in the `tools` list of a request:
> its name, what it does, and the inputs it takes.

The café's first tool needs no inputs, just "give me the menu":

```python
GET_MENU: ToolParam = {
    "name": "get_menu",
    "description": "List every item on today's menu with its price in euros.",
    "input_schema": {"type": "object", "properties": {}},
}
```

| Field | What it's for |
|---|---|
| `name` | how Claude refers to the tool; letters, digits, `_` and `-` only |
| `description` | what the tool does and when to use it |
| `input_schema` | the inputs, as a JSON Schema object (lesson 4.2) |

Claude never sees your Python function, only this definition. Anthropic's tool documentation calls
the description "by far the most important factor in tool performance". This one is a single
sentence; chapter 6 makes descriptions much better.

## The round trip

> **Key idea:** one tool call takes **two** requests.

Here is the whole exchange for "What can I get for under €3?":

```sequence
@steps
actor app: Your code | first_tool.py @primary
actor model: Claude | the model @neutral
app -> model: the question and the get_menu definition
= Request 1 carries the tool list next to the messages.
model --> app: tool_use: get_menu
= stop_reason is "tool_use": Claude asks for the menu instead of answering.
note app: runs shop.MENU itself | your function @amber
= Claude can't run code. Your program does the work.
app -> model: tool_result with the menu
= Request 2 repeats the conversation and adds the result.
model --> app: the answer
= stop_reason is "end_turn": the answer is ready.
```

The two new kinds of block:

> **tool_use block:** a block in Claude's reply that asks your code to run one tool. It holds an
> `id`, the tool's `name` and its `input`.

> **tool_result block:** a block in the next user message that answers one `tool_use`, linked to
> it by `tool_use_id`, with the tool's output as `content`.

## Try it

You need the API access from lesson 2.1. First, the café's shop: the menu, today's stock and the
orders taken so far, all kept in memory so that no database is needed. Every tool in this course
works on it. Save it as `cafe/shop.py`, next to an empty `cafe/__init__.py`:

```python
# cafe/shop.py
"""The café's shop: menu, today's stock and the orders taken so far."""

MENU = {
    "latte": 3.50,
    "flat white": 3.40,
    "tea": 2.20,
    "scone": 2.80,
    "croissant": 2.60,
}
STOCK = {"latte": 40, "flat white": 40, "tea": 60, "scone": 0, "croissant": 12}
ORDERS: list[dict] = []


def place(item: str, quantity: int) -> dict:
    STOCK[item] -= quantity
    order = {"id": len(ORDERS) + 1, "item": item, "quantity": quantity,
             "total": round(MENU[item] * quantity, 2)}
    ORDERS.append(order)
    return order
```

`place` takes the items out of stock and records the order with its total. Now the script that
asks the question, runs the tool, and asks again:

```python
# cafe/first_tool.py (part 1 of 2)
import json
import anthropic
from anthropic.types import MessageParam, ToolParam, ToolResultBlockParam
from cafe import shop

client = anthropic.Anthropic()
GET_MENU: ToolParam = {
    "name": "get_menu",
    "description": "List every item on today's menu with its price in euros.",
    "input_schema": {"type": "object", "properties": {}},
}
question: MessageParam = {"role": "user", "content": "What can I get for under €3?"}

first = client.messages.create(
    model="claude-opus-5-5", max_tokens=16000,
    tools=[GET_MENU], messages=[question],
)
print("stop_reason:", first.stop_reason)
call = next(b for b in first.content if b.type == "tool_use")
print("Claude asks for:", call.name, call.input)
```

The first request sends the question with `tools=[GET_MENU]`. If Claude decides it needs the menu,
the reply's `stop_reason` is `"tool_use"`, and one of its content blocks is the `tool_use` block.
`next(...)` finds it. Now run the tool and answer:

```python
# cafe/first_tool.py (part 2 of 2)
result: ToolResultBlockParam = {
    "type": "tool_result", "tool_use_id": call.id, "content": json.dumps(shop.MENU),
}
second = client.messages.create(
    model="claude-opus-5-5", max_tokens=16000, tools=[GET_MENU],
    messages=[question,
              {"role": "assistant", "content": first.content},
              {"role": "user", "content": [result]}],
)
print("stop_reason:", second.stop_reason)
print("".join(b.text for b in second.content if b.type == "text"))
```

The second request sends three messages: the question, Claude's whole first reply (with its
`tool_use` block), and a user message with the `tool_result`. The `tool_use_id` is what ties the
result to the call. The tools go along again, because the model keeps nothing between requests.

Run it with `python -m cafe.first_tool` from the folder that holds `cafe/`. One run printed:

```text
stop_reason: tool_use
Claude asks for: get_menu {}
stop_reason: end_turn
For under €3 you can have a tea (€2.20), a croissant (€2.60) or a scone (€2.80).
```

The first three lines come from your code. The last is Claude's reply, and its wording will differ
on another run. Then ask "What's your cheapest drink?" and "Hello!". A greeting may need no tool at all. Then the
first `stop_reason` is `end_turn`, and the script stops with an error at `next(...)`: there's no
`tool_use` block to find. Lesson 5.1 handles both cases with a loop.

## Common mistakes

- **Expecting Claude to run the function.** It only sends a `tool_use` block. If your code doesn't
  run the tool and send a `tool_result`, nothing happens.
- **Sending only the result.** The second request needs the question, Claude's whole first reply
  and the result, in that order.
- **Losing the `tool_use_id`.** Every `tool_result` must name the `id` of the call it answers.
- **Assuming a tool is always called.** Claude decides; a greeting gets a plain answer. Check
  `stop_reason` before you look for a `tool_use` block.

## Recap

- A tool definition is a name, a description and an input schema, sent in `tools`.
- When Claude wants a tool, the reply's `stop_reason` is `"tool_use"` and it holds a `tool_use`
  block with an `id`, a `name` and an `input`.
- Your code runs the function and sends a `tool_result` with the same `tool_use_id`.
- A tool call takes two requests; the second repeats the conversation and adds the result.

**You now know how a single tool call works from start to finish.** Next, lesson 4.2 gives the
assistant tools that take inputs, and makes sure those inputs are always valid.
