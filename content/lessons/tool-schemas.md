---
slug: tool-schemas
title: "Tool schemas"
topic: tools
kind: task
summary: "Describe tool inputs with JSON Schema, turn on strict tool use so inputs always match, and write cafe/tools.py with the café's three tools."
goal: "Write input schemas with types, required fields and descriptions, enable strict tool use, and dispatch tool calls to Python functions."
requires: [tool-use]
api: ["input_schema", "strict"]
aliases: [json-schema-fundamentals]
tags: [json-schema, strict, tool-use, tools]
related: [tool-use, tool-choice, tool-descriptions, the-agent-loop]
---
## Why you need it

> **Key idea:** a tool with inputs needs a **schema**, or your code gets whatever the model writes.

`get_menu` from lesson 4.1 took no inputs. The next two tools do. `check_stock` needs to know which
item, and `place_order` needs an item and a quantity. Your Python function expects
`quantity` to be a whole number like `2`. Without a precise description of the inputs, nothing
stops a call from arriving with `"two"` or `"2"` instead, and your function fails at lunchtime.

This lesson describes those inputs with JSON Schema, makes Claude stick to the description, and
writes `cafe/tools.py`: the file the agent loop in lesson 5.1 imports.

## JSON Schema

> **Key idea:** JSON Schema is a standard way to **describe** the shape of JSON data.

> **JSON Schema:** a standard format, itself written in JSON, that describes what a piece of JSON
> data must look like: its type, its fields and which of them are required.

A tool's `input_schema` is always an object schema. These are the keywords you'll use most:

| Keyword | What it says |
|---|---|
| `type` | `object`, `string`, `integer`, `number`, `boolean`, `array` |
| `properties` | the fields of an object, each with its own schema |
| `required` | the fields that must be present |
| `description` | what a field means, in words for Claude |
| `enum` | the only values allowed |

`place_order`'s input in these words: an object with an `item`, which is a string, and a
`quantity`, which is an integer, and both are required. Each field also gets a `description`.
Claude reads those descriptions when it fills in a call, so "A menu item, for example 'latte'"
does real work.

## Strict tool use

> **Key idea:** with `strict: true`, the inputs are **guaranteed** to match the schema.

Without it, Anthropic's documentation warns, "Claude might return incompatible types (`"2"` instead
of `2`) or omit required fields". With strict tool use, the API limits what the model can write
to inputs that are valid against your schema.

> **Strict tool use:** setting `strict: true` on a tool definition so that every call's input
> follows its `input_schema` exactly.

Two things change in the definition: the tool gets `"strict": True`, and every object schema gets
`"additionalProperties": False`, which strict mode requires. Strict mode also supports only part of
JSON Schema: as of December 2026, number limits such as `minimum` and string limits such as
`maxLength` aren't supported, and using one returns a 400 error. That's why `quantity`'s rule
"1 or more" sits in its description, and the code still checks it.

> **You might think:** "With strict mode, the inputs are correct."
>
> **Actually:** strict mode guarantees their *shape*, not their *sense*. `{"item": "lattes",
> "quantity": 400}` is valid against the schema. Your function still checks that the item exists
> and that the stock is there (lesson 7.2 goes further).

## Try it

Here is the café's tool file. Part 1 holds the three definitions:

```python
# cafe/tools.py (part 1 of 2)
import json
from anthropic.types import ToolParam
from cafe import shop

ITEM = {"type": "string", "description": "A menu item, for example 'latte'."}

TOOLS: list[ToolParam] = [
    {"name": "get_menu", "strict": True,
     "description": "List every item on today's menu with its price in euros.",
     "input_schema": {"type": "object", "properties": {},
                      "additionalProperties": False}},
    {"name": "check_stock", "strict": True,
     "description": "How many portions of one menu item are left today.",
     "input_schema": {"type": "object", "properties": {"item": ITEM},
                      "required": ["item"], "additionalProperties": False}},
    {"name": "place_order", "strict": True,
     "description": "Order a quantity of one menu item. Check stock first.",
     "input_schema": {"type": "object",
                      "properties": {"item": ITEM, "quantity": {
                          "type": "integer", "description": "How many, 1 or more."}},
                      "required": ["item", "quantity"],
                      "additionalProperties": False}},
]
```

`ITEM` is shared, so both tools describe an item the same way. `item` is a plain string rather
than an `enum` of today's menu, because the menu changes; `run_tool` checks it instead. Part 2
runs a call:

```python
# cafe/tools.py (part 2 of 2)
def run_tool(name: str, args: dict) -> str:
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

`run_tool` is a **dispatcher**: it picks the function by the tool's `name` and passes the input.
The SDK has already turned the input's JSON into a Python dictionary (`block.input`), so you read
values by key. Never search the raw JSON text for them: the same values can be written with
different spacing, key order or escaping, so only the parsed values are reliable.

Every answer is plain text that Claude can read, including the refusals: "not on the menu" and
"Only 12 croissant left." are results, not crashes, so Claude can tell the customer. Try it
without a model:

```python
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

To send the tools to Claude, pass `tools=TOOLS`. Lesson 5.1 does exactly that inside the loop.

## Common mistakes

- **Leaving out `required`.** Without it every field is optional, and a call can arrive without
  the quantity.
- **Forgetting `additionalProperties: False` in strict mode.** Strict mode requires it on every
  object.
- **Using `minimum` or `maxLength` with strict mode.** They aren't supported there; put the rule in
  the description and check it in code.
- **Trusting valid input.** A valid `place_order` can still name an item you don't sell or a
  quantity you can't make; the function must check.
- **Raising exceptions for normal problems.** "Not on the menu" is an answer Claude can use; a
  crash ends the conversation.

## Recap

- JSON Schema describes a tool's inputs: `type`, `properties`, `required`, `description`, `enum`.
- `strict: true`, with `additionalProperties: False`, guarantees inputs match the schema.
- Strict mode supports a subset of JSON Schema; numeric and length limits go in descriptions.
- A dispatcher such as `run_tool` maps a tool name to code and reads inputs by key.
- Valid shape isn't valid sense: functions still check items and stock.

**You now know how to define tools whose inputs your code can rely on.** Next, lesson 4.3 looks at
how much say you have over *whether* Claude calls a tool.
