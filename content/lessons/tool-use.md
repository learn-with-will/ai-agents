---
slug: tool-use
title: "Tool use"
topic: tools
kind: task
summary: "Give the model its first tool, get_menu, and run one round trip by hand: the request, the tool call, your function, the result and the answer."
goal: "Define a tool with a name, a description and its inputs, read the model's tool call, run the function and send back the result."
requires: [model-adapters, conversations]
youtube: hXzA3PtE_L8
youtubeLength: "2:24"
api: ["reply.tool_calls", "ToolResult"]
aliases: [defining-tools, the-tool-round-trip]
tags: [tool-use, function-calling, tools, round-trip]
related: [tool-schemas, tool-choice, built-in-tools, the-agent-loop]
---
## Why you need it

A customer asks the order assistant: "What can I get for under €3?" The model knows what cafés
usually sell, but it has never seen Corner Café's menu or prices. You could paste the menu
into the instructions, but the menu changes. The café's program already has it, in `shop.MENU`. The
model needs a way to ask for it.

That is **tool use**. OpenAI and Google call it function calling, and "tool calling" means the same
thing. This lesson runs one tool call by hand so you can see every piece. Lesson 5.1 puts the same
steps in a loop.

## A tool definition

> **Tool definition:** the description of one tool that you send with a request: its name, what it
> does, and the inputs it takes.

The café's first tool needs no inputs:

```python
GET_MENU: Tool = {
    "name": "get_menu",
    "description": "List every item on today's menu with its price in euros.",
    "parameters": {"type": "object", "properties": {}, "required": [],
                   "additionalProperties": False},
}
```

The model never sees your Python function. It sees this definition, so the description is what it uses
to decide whether the tool fits. Chapter 6 is about writing good ones.

`parameters` describes the inputs in a format called JSON Schema. Here it says "an object with nothing
in it". Lesson 4.2 adds real inputs.

## The round trip

> **Key idea:** one tool call takes **two** requests.

> **Tool call:** the model's request to run one tool, with the tool's name, the inputs and an id.

> **Tool result:** what your function returned, sent back with the id of the call it answers.

```sequence
@steps
actor app: Your code | first_tool.py @primary
actor model: Model | decides what it needs @neutral
app -> model: the question and the get_menu definition
= Request 1 carries the tool definition next to the message.
model --> app: tool call: get_menu
= The model asks for the menu instead of answering.
note app: reads shop.MENU | your function @amber
= Your program does the work.
app -> model: tool result: the menu
= Request 2 repeats the conversation and adds the result.
model --> app: the answer
= The model has what it needs and replies to the customer.
```

## Try it

First, the café's shop. It keeps the menu, today's stock and the orders in memory, so you don't need a
database. Save it as `cafe/shop.py`, next to the files from lesson 2.6:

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

`place` takes the items out of stock and records the order with its total. Now the script:

```python
# cafe/first_tool.py (part 1 of 2)
import json
from cafe import shop
from cafe.config import get_model
from cafe.model import Message, Tool, ToolResult

GET_MENU: Tool = {
    "name": "get_menu",
    "description": "List every item on today's menu with its price in euros.",
    "parameters": {"type": "object", "properties": {}, "required": [],
                   "additionalProperties": False},
}
SYSTEM = "You answer customers of Corner Café."
model = get_model()
messages: list[Message] = ["What can I get for under €3?"]

first = model.reply(SYSTEM, messages, [GET_MENU])
print("stop:", first.stop)
call = first.tool_calls[0]
print("the model asks for:", call.name, call.args)
```

`get_model()` and `model.reply` are the course's own code from lesson 2.6, so this script runs on the
provider you picked. The first reply holds the tool call. Now run the tool and send the result:

```python
# cafe/first_tool.py (part 2 of 2)
menu = json.dumps(shop.MENU)  # your code does the work
messages += [first, [ToolResult(call, menu)]]
second = model.reply(SYSTEM, messages, [GET_MENU])
print("stop:", second.stop)
print(second.text)
```

The second request sends the question, the model's whole first reply and the result. The definition
goes along again too, because the model keeps nothing between requests.

Run it with `python -m cafe.first_tool`.

This is a real run with `qwen3:8b` on Ollama:

```text
stop: tools
the model asks for: get_menu {}
stop: answer
Here are the items available for under €3:

- **Tea**: €2.20
- **Scone**: €2.80
- **Croissant**: €2.60

Let me know if you'd like more details! 😊
```

The prices are right because they came from your menu. The wording changes from run to run. The answer
also offers scones, which are sold out: the menu doesn't say so, and the model can't know. Lesson 4.2
adds a tool for the stock.

Then change the question to "Hello!". A greeting may need no tool. In that case `first.tool_calls` is
empty and `first.tool_calls[0]` fails with an `IndexError`. The loop in lesson 5.1 handles both cases.

## Provider names

The adapters from lesson 2.6 translate between the course's names and each provider's. You'll meet
these in the providers' own docs:

- Gemini calls the tool call a `function_call` and the result a `function_result`.
- OpenAI and Ollama use `function_call` and `function_call_output`. The id is in `call_id`.
- Claude uses `tool_use` and `tool_result`, and names the inputs `input_schema` where the others say
  `parameters`.

## Common mistakes

- Waiting for the model to run the function. It sends a tool call and stops there. Your code has to
  run the tool and send the result.
- Sending only the result. The second request also needs the question and the model's whole first
  reply.
- Losing the id. It ties each result to its call, which matters once a reply holds several calls.
- Assuming a tool is always called. The model decides, so check before you read the first call.

## Recap

- A tool definition holds a name, a description and the inputs.
- When the model wants a tool, its reply holds a tool call with an id, a name and the inputs.
- Your code runs the function and sends the result back with the same id.
- That takes two requests, and the second repeats the conversation.

Next, lesson 4.2 gives the assistant tools that take inputs.

Sources, checked 22 December 2026: function calling at
[Google](https://ai.google.dev/gemini-api/docs/interactions/function-calling) and
[OpenAI](https://developers.openai.com/api/docs/guides/function-calling), tool use at
[Anthropic](https://platform.claude.com/docs/en/agents-and-tools/tool-use/how-tool-use-works), tool
calling at [Ollama](https://docs.ollama.com/capabilities/tool-calling).
