---
slug: tool-descriptions
title: "Tool descriptions"
topic: tool-design
kind: task
summary: "Write tool descriptions for a new colleague, merge tools that belong together, name inputs clearly, and see how it changes a real model's choices."
goal: "Rewrite the café's tools with clear descriptions and inputs, merge two tools into one, and test the result with a real model."
requires: [tool-schemas, project-order-assistant]
youtube: ao-3IN7be6E
youtubeLength: "2:37"
api: ["description"]
aliases: [tool-description-engineering, input-schema-ergonomics]
tags: [tools, tool-design, descriptions, tool-search]
related: [tool-schemas, tool-results, system-prompts, mcp-servers]
---
## Why you need it

In lesson 5.1, a customer asked for fifty croissants. The model looked up `croissants`, the café's menu only
knows `croissant`, and the customer was told the café doesn't sell them. The code did what it was written to
do. The tool gave the model too little to work with.

The model never sees your Python code. It knows a tool by its name, its description and its inputs. If those
leave something open, the model has to guess.

## Describe it for a new colleague

Three providers give nearly the same advice:

| Source | Advice |
|---|---|
| [OpenAI](https://developers.openai.com/api/docs/guides/function-calling) | could an intern use the function with only this information? |
| [Google](https://ai.google.dev/gemini-api/docs/interactions/function-calling) | be clear and specific about the function and each input |
| [Anthropic](https://www.anthropic.com/engineering/writing-tools-for-agents) | describe the tool as you would to a new hire |

For most tools, that means a few sentences that answer these questions:

- What does it do, and what does it return?
- When should it be used, and when not?
- What does each input mean, with an example?
- What can't it do?

"How many portions of one menu item are left today" answers only the first.

## Fewer tools

The assistant nearly always calls `get_menu` and `check_stock` one after the other: find the item, then see
whether it's left. OpenAI's and Anthropic's guides both suggest combining functions that are always used
together. So the café's two tools become one, `search_menu`. You give it part of a name and get back the
matching items with their prices and stock.

There is a second reason to keep the list short. Every definition is sent with every request, and a long list
makes it harder for the model to pick the right tool. Google advises 10 to 20 active tools at most, and OpenAI
fewer than 20 at the start of a turn.

## The new definitions

```python
# cafe/tools_v2.py
from cafe.tools import tool

SEARCH_MENU = tool(
    "search_menu",
    "Find menu items by name and see each one's price and how many are left today. "
    "Use it before you name an item, quote a price or promise stock. An empty query "
    "lists the whole menu. It does not know ingredients or allergens.",
    query={"type": "string", "description": "Part of an item name, such as 'latte' or "
                                            "'crois'. Use '' to list everything."})

PLACE_ORDER = tool(
    "place_order",
    "Order one menu item for the customer. Call it only after the customer has clearly "
    "asked for this item and quantity. For several items, call it once per item. It "
    "returns the order number and total, or an error that says what to fix.",
    item={"type": "string", "description": "The exact name from search_menu, e.g. 'flat white'."},
    quantity={"type": "integer", "description": "How many, 1 or more."})

TOOLS_V2 = [SEARCH_MENU, PLACE_ORDER]
```

The input is called `query`, which fits "part of a name" better than `item` would. Its description gives two
examples and says what an empty text does. `place_order` now says when to call it and what comes back.

"It does not know ingredients or allergens" looks unnecessary, since the system prompt covers that. But
without it, the model may search the menu for nuts and read something into the result.

## Try it

A script can't judge a description, but it can find the ones that are too short:

```python
# check_tools.py
import re
from cafe.model import Tool
from cafe.tools import TOOLS
from cafe.tools_v2 import TOOLS_V2


def check(tools: list[Tool]) -> None:
    for t in tools:
        sentences = len(re.findall(r"[.!?](\s|$)", t["description"]))
        if sentences < 3:
            print(f"{t['name']}: only {sentences} sentence(s)")
        for name, schema in t["parameters"]["properties"].items():
            if "description" not in schema:
                print(f"{t['name']}.{name}: no description")
    print(f"checked {len(tools)} tools")


check(TOOLS)
check(TOOLS_V2)
```

```text
get_menu: only 1 sentence(s)
check_stock: only 1 sentence(s)
place_order: only 2 sentence(s)
checked 3 tools
checked 2 tools
```

Three sentences is our own minimum here. A very simple tool may need less.

The real test is how the model behaves. Lesson 6.2 writes the code behind the new tools. With both parts in
place, we sent "Fifty croissants." to `qwen3:8b` again:

```text
  [tool] search_menu({'query': 'crois'}) -> croissant: €2.60, 12 left
We only have 12 croissants available today. Would you like to order the full 12, or adjust the quantity? The price is €2.60 each.
```

This time the model searched for part of the name, as the description's example shows, and found the item.

## Large tool sets

An agent that is connected to many services can end up with hundreds of tools (chapter 11). Gemini, OpenAI and
Claude all offer **tool search** for that. You mark most tools as deferred, and the model searches for the ones
it needs. Only those definitions are loaded in full.

| Provider | Documentation |
|---|---|
| Gemini | [tool retrieval](https://aistudio.google.com/docs/tool-retrieval), a preview in December 2026 |
| OpenAI | [tool search](https://developers.openai.com/api/docs/guides/tools-tool-search) |
| Claude | [tool search tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool) |

The search looks at names and descriptions, so good ones matter even more there. The café has two tools and
doesn't need it.

## Common mistakes

- One-line descriptions. Say when to use the tool, when not to, and what it can't do.
- One tool for every database query. Combine what is always used together.
- Vague input names. `query` with an example is clearer than `text`.
- Codes that mean nothing to the model. `flat white` is easier to use correctly than `SKU-0042`.

## Recap

- The model knows only a tool's name, description and inputs.
- Write the description for a new colleague: what, when, when not, and limits.
- Combine tools that are always used together, and keep the list short.
- Test a description by watching what the model does with it.
- For very large sets, tool search loads only the tools that are needed.

Next, lesson 6.2 looks at what a tool sends back.
