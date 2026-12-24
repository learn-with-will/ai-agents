---
slug: tool-schemas
title: "Tool schemas"
topic: tools
kind: task
summary: "Describe tool inputs with JSON Schema, see how providers enforce it with strict mode, and write cafe/tools.py with the café's three tools."
goal: "Write tool schemas with types, required fields and descriptions, explain what strict mode does, and send tool calls to the right Python function."
requires: [tool-use]
youtube: 4cYBxF4K2bA
youtubeLength: "2:26"
api: ["parameters", "strict"]
aliases: [json-schema-fundamentals]
tags: [json-schema, strict, tool-use, tools]
related: [tool-use, tool-choice, tool-descriptions, the-agent-loop]
---
## Why you need it

`get_menu` from lesson 4.1 took no inputs. The next two tools do. `check_stock` needs an item, and
`place_order` needs an item and a quantity. Your Python function expects the quantity to be a whole number,
such as `2`. Unless you describe the inputs precisely, a call may arrive with `"two"`, or with no quantity
at all.

This lesson describes the inputs with JSON Schema and writes `cafe/tools.py`, the file the agent loop uses
in lesson 5.1.

## JSON Schema

> **JSON Schema:** a [standard format](https://json-schema.org/) for describing what JSON data must look like,
> itself written in JSON.

The `parameters` of a tool are always an object. These are the keywords you'll need most:

| Keyword | What it says |
|---|---|
| `type` | `object`, `string`, `integer`, `number`, `boolean`, `array` |
| `properties` | the fields of an object, each with its own schema |
| `required` | the fields that must be present |
| `description` | what a field means, in words for the model |
| `enum` | the only values allowed |

`place_order` takes an object with an `item`, which is a string, and a `quantity`, which is an integer. Both
are required. The model reads the descriptions when it fills in a call, so "A menu item, for example
'latte'" helps it choose a good value.

## Strict mode

A schema alone is a strong hint, and a model can still get it wrong. Some providers can enforce it while
the model writes the call.

> **Strict mode:** a setting that makes a provider hold tool calls to the tool's schema.

Providers offer it in different ways:

- Gemini has it as a tool choice, `validated`.
- OpenAI has `"strict": true` on each tool. Every field must be required, and every object needs
  `"additionalProperties": false`.
- Claude also has `"strict": true`. On models newer than 5.5, a call that can't be made to fit ends the
  reply with the stop reason `schema_enforcement_failed`, and you must not run its calls. Our adapter
  reports that as `"other"`, so the loop stops.
- Ollama's docs describe no strict mode for tools.

The course's adapters turn `strict` on for OpenAI and Claude. That is why every schema below lists all its
fields as required and sets `additionalProperties` to `False`.

> **You might think:** "With strict mode, the inputs are correct."
>
> **Actually:** they have the right shape. `{"item": "lattes", "quantity": 400}` fits the schema, and the café
> has no "lattes" and no 400 of anything. Your function still has to check.

## The café's tools

The small helper `tool` builds a definition, so the parts that never change are written once:

```python
# cafe/tools.py (part 1 of 2)
import json
from typing import Any
from cafe import shop
from cafe.model import Tool

ITEM = {"type": "string", "description": "A menu item, for example 'latte'."}


def tool(name: str, description: str, **inputs: Any) -> Tool:
    return {"name": name, "description": description, "parameters": {
        "type": "object", "properties": inputs, "required": list(inputs),
        "additionalProperties": False}}


TOOLS = [
    tool("get_menu", "List every item on today's menu with its price in euros."),
    tool("check_stock", "How many portions of one menu item are left today.", item=ITEM),
    tool("place_order", "Order a quantity of one menu item. Check stock first.", item=ITEM,
         quantity={"type": "integer", "description": "How many, 1 or more."}),
]
```

`item` is a plain string and not an `enum` of today's items, because the menu changes. `run_tool` checks it
instead:

```python
# cafe/tools.py (part 2 of 2)
def run_tool(name: str, args: dict[str, Any]) -> str:
    if name == "get_menu":
        return json.dumps(shop.MENU)
    item = args.get("item", "").lower()
    if item not in shop.MENU:
        return f"'{item}' is not on the menu."
    if name == "check_stock":
        return f"{shop.STOCK[item]} {item} left."
    if name == "place_order":
        if args["quantity"] < 1:
            return "The quantity must be 1 or more."
        if args["quantity"] > shop.STOCK[item]:
            return f"Only {shop.STOCK[item]} {item} left."
        return json.dumps(shop.place(item, args["quantity"]))
    return f"Unknown tool {name}."
```

> **Dispatcher:** a function that picks the code to run from a tool call's name.

Every answer is text the model can read, and that includes the refusals. "Only 12 croissant left." is a
result, so the model can pass it on to the customer.

## Try it

You can test the tools without a model:

```python
# try_tools.py
from cafe.tools import run_tool

print(run_tool("check_stock", {"item": "Croissant"}))
print(run_tool("check_stock", {"item": "mocha"}))
print(run_tool("place_order", {"item": "croissant", "quantity": 20}))
print(run_tool("place_order", {"item": "croissant", "quantity": 2}))
```

```text
12 croissant left.
'mocha' is not on the menu.
Only 12 croissant left.
{"id": 1, "item": "croissant", "quantity": 2, "total": 5.2}
```

The first call works although the item has a capital letter, because `run_tool` lowercases it. The last one
places a real order in `cafe/shop.py`.

## Common mistakes

- Leaving out `required`. Every field is then optional, and an order can arrive without a quantity.
- Trusting input because it fits the schema. Check that the item exists and that there is enough of it.
- Writing a rule only in the schema. Limits such as `minimum` aren't supported by every provider's strict
  mode. Put the rule in the description and check it in code.
- Raising an exception for a normal situation. "Not on the menu" is an answer the model can use.

## Recap

- JSON Schema describes a tool's inputs: types, fields, which ones are required, and what they mean.
- Strict mode holds a call to its schema. Providers differ in how they offer it, and not all do.
- The right shape can still hold wrong values, so your function checks them.
- A dispatcher picks the function by the tool's name and returns text.

Next, lesson 4.3 looks at how much say you have over whether the model calls a tool.

Sources, checked 22 December 2026: function calling at
[Google](https://ai.google.dev/gemini-api/docs/interactions/function-calling) and
[OpenAI](https://developers.openai.com/api/docs/guides/function-calling),
[strict tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/strict-tool-use) at
Anthropic, tool calling at [Ollama](https://docs.ollama.com/capabilities/tool-calling).
