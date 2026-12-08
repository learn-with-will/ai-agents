---
slug: tool-descriptions
title: "Tool descriptions"
topic: tool-design
kind: task
summary: "Write tool descriptions like docs for a new colleague, merge overlapping tools, name inputs clearly, and keep large tool sets manageable with tool search."
goal: "Rewrite the café's tools with three- to four-sentence descriptions and clear inputs, merge two tools into one, and know when tool search helps."
requires: [tool-schemas, project-order-assistant]
api: ["description", "defer_loading"]
aliases: [tool-description-engineering, input-schema-ergonomics]
tags: [tools, tool-design, descriptions, tool-search]
related: [tool-schemas, tool-results, system-prompts, mcp-servers]
---
## Why you need it

> **Key idea:** a tool's description is the **only** thing Claude knows about it.

Claude never sees your Python code. When it decides whether to call `check_stock`, and what to put
in its inputs, it has the tool's name, its description and its input schema, nothing more. The
café's tools from lesson 4.2 have one-line descriptions: "How many portions of one menu item are
left today." That's enough to work in the happy cases of project 5.5, but it leaves Claude to guess
the rest. Should it check stock before every order? Does `get_menu` know about allergens? Which name
does `item` expect?

Anthropic's documentation is blunt about where to spend effort: detailed descriptions are "by far
the most important factor in tool performance." This lesson rewrites the café's tools with that in
mind.

## Descriptions

> **Key idea:** describe a tool the way you'd explain it to a **new colleague**.

Anthropic's engineering post *Writing effective tools for agents* (September 2025) gives the test:
"think of how you would describe your tool to a new hire on your team." Spell out what you'd
otherwise take for granted. The tool-definition docs list what that covers:

- what the tool does;
- when it should be used, and when it shouldn't;
- what each parameter means and how it changes the result;
- caveats and limits, such as what the tool does *not* return.

They also give a length: "Aim for at least 3–4 sentences for each tool description, more if the tool
is complex." A one-line description is a name with a full stop.

## Fewer, clearer tools

> **Key idea:** **merge** tools that are always used together.

The café's assistant almost always calls `get_menu` and `check_stock` side by side: to find an
item, then to see if it's left. The docs advise: "Consolidate related operations into fewer tools."
The engineering post gives the reason: tools should "reduce the context that would have otherwise
been consumed by intermediate outputs", and "Too many tools or overlapping tools can also distract
agents."

So the café's first tool becomes one `search_menu`: give it part of a name, get back the matching
items with their prices and how many are left. Two calls become one, and Claude no longer reads the
whole menu to find one item.

## Inputs and names

> **Key idea:** an input name and its description should leave **no** room for guessing.

The engineering post's example: "instead of a parameter named `user`, try a parameter named
`user_id`." For the café, `query` says "part of a name" better than `item` would, and the
description gives examples. It also found that agents handle "natural language names, terms, or
identifiers significantly more successfully than they do with cryptic identifiers". The café's items
are already called `flat white`, not `SKU-0042`; keep it that way.

Here are the new definitions. Each description says what, when, when not, and what's missing:

```python
# cafe/tools_v2.py (part 1 of 2)
from anthropic.types import ToolParam

SEARCH_MENU: ToolParam = {
    "name": "search_menu",
    "strict": True,
    "description": (
        "Find menu items by name and see each one's price and how many are left "
        "today. Use it before you name an item, quote a price or promise stock. "
        "An empty query lists the whole menu. It does not know ingredients or "
        "allergens, and it never changes anything."),
    "input_schema": {
        "type": "object",
        "properties": {"query": {
            "type": "string",
            "description": "Part of an item name, such as 'latte' or 'crois'. "
                           "Use '' to list everything."}},
        "required": ["query"], "additionalProperties": False},
}
```

`place_order` gets the same treatment. Its description now says when to call it and what comes
back, and `item` says which name it wants:

```python
# cafe/tools_v2.py (part 2 of 2)
PLACE_ORDER: ToolParam = {
    "name": "place_order",
    "strict": True,
    "description": (
        "Order one menu item for the customer. Call it only after the customer "
        "has clearly asked for this item and quantity, and after search_menu "
        "shows enough stock. For several items, call it once per item. It "
        "returns the order number and total, or an error that says what to fix."),
    "input_schema": {
        "type": "object",
        "properties": {
            "item": {"type": "string",
                     "description": "The exact item name from search_menu, e.g. 'flat white'."},
            "quantity": {"type": "integer", "description": "How many, 1 or more."}},
        "required": ["item", "quantity"], "additionalProperties": False},
}

TOOLS_V2: list[ToolParam] = [SEARCH_MENU, PLACE_ORDER]
```

Notice the sentence "It does not know ingredients or allergens." The system prompt from lesson 3.1
already sends allergen questions to the staff; saying it in the tool too means Claude won't search
the menu hoping to find an answer there. Lesson 6.2 writes the code behind these two tools.

## Try it

Descriptions are text, but you can still check them with code. This small script flags short
descriptions and inputs with no description. It runs offline, so it costs nothing:

```python
# check_tools.py
import re
from anthropic.types import ToolParam


def check(tools: list[ToolParam]) -> None:
    for tool in tools:
        name, text = tool["name"], tool.get("description", "")
        sentences = len(re.findall(r"[.!?](\s|$)", text))
        if sentences < 3:
            print(f"{name}: description has {sentences} sentence(s); aim for 3-4")
        props = tool["input_schema"].get("properties") or {}
        assert isinstance(props, dict)
        for prop, schema in props.items():
            if not isinstance(schema, dict) or "description" not in schema:
                print(f"{name}.{prop}: no description")
    print(f"checked {len(tools)} tools")
```

Run it on the old tools from `cafe/tools.py` and the new ones from `cafe/tools_v2.py`:

```text
== before (lesson 4.2)
get_menu: description has 1 sentence(s); aim for 3-4
check_stock: description has 1 sentence(s); aim for 3-4
place_order: description has 2 sentence(s); aim for 3-4
checked 3 tools
== after
checked 2 tools
```

A script can count sentences, not judge them. The real test is behaviour: run the five orders from
project 5.5 with the new tools and compare. Project 17.5 makes that comparison automatic.

## Many tools

> **Key idea:** past a few dozen tools, load them **on demand** with tool search.

The café has two tools. An agent connected to many services (chapter 11) can have hundreds, and
every definition takes up room in each request. The tool search page names two problems: "Context
bloat", and selection accuracy: "Claude's ability to pick the right tool degrades once you exceed
30–50 available tools."

The fix is the **tool search tool**: you send all definitions, mark most with `defer_loading`, and
Claude searches them when it needs one. Only what it finds is loaded:

```python
# a large tool set, loaded on demand
tools = [
    {"type": "tool_search_tool_regex_20251119", "name": "tool_search_tool_regex"},
    {**SEARCH_MENU, "defer_loading": True},
    {**PLACE_ORDER, "defer_loading": True},
    # ... hundreds more, all with defer_loading
]
```

At least one tool, normally the search tool itself, must stay loaded. For two tools this is
overkill; it's shown so you recognise it when a tool list grows. Clear names matter even more here,
since names and descriptions are what the search looks at.

## Common mistakes

- **One-line descriptions.** The docs ask for at least three to four sentences: what, when, when
  not, and what's missing.
- **One tool per database call.** Merge tools that are always used together, as `search_menu` does.
- **Vague input names.** `item`, `query`, `user_id`: say exactly what goes in, with an example.
- **Cryptic IDs.** Give Claude names it can read and repeat, not internal codes.
- **Hiding limits.** If a tool can't answer something (allergens), say so in its description.

## Recap

- Claude sees only a tool's name, description and schema; the description matters most.
- Write it for a new colleague: what it does, when to use it and not, its inputs, its limits.
- Merge tools that are always used together; fewer tools mean less to choose between.
- Name inputs unambiguously and use readable names for things.
- With many tools, `defer_loading` plus the tool search tool loads only what's needed.

**You now know how to write tools Claude can use well.** Next, lesson 6.2 looks at the other half
of a tool: the results and errors it sends back.
