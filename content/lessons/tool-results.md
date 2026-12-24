---
slug: tool-results
title: "Tool results"
topic: tool-design
kind: task
summary: "Return short, labelled results with a limit, and errors that tell the model what to do next instead of raw Python errors."
goal: "Write tool results that are short and readable, limit long ones, and turn failures into messages the model can act on."
requires: [tool-descriptions, parallel-tool-calls]
youtube: xwx5K_nHKN0
youtubeLength: "2:35"
api: ["ToolError", "ToolResult"]
aliases: [formatting-tool-results, actionable-tool-errors]
tags: [tools, tool-design, errors, context]
related: [tool-descriptions, parallel-tool-calls, context-window, agent-that-goes-in-circles]
---
## Why you need it

The model reads every tool result, on this step and on every later one. In lesson 5.2 a bad quantity came back
like this:

```text
TypeError: '<' not supported between instances of 'str' and 'int'
```

That is true and not much help. Which value was wrong? What should the model send instead? The opposite problem
is a result that says too much, such as a whole database record when the model asked about one croissant.

This lesson writes the code behind the two tools from lesson 6.1, so that both results and errors help the
model take the next step.

## Return what the next step needs

For the café, that is one short line per item: name, price and stock. The supplier's number and the time of the
last update stay out, because they cost tokens on every later step and can confuse the model.
[Anthropic's article on tools](https://www.anthropic.com/engineering/writing-tools-for-agents) gives the same
advice: return information that matters for the task, and leave out technical identifiers.

A result that could get long needs a limit. When you cut it, say so, and say how to get the rest:

```python
# cafe/results.py (part 1 of 2)
import difflib
from cafe import shop

MAX_LINES = 5


class ToolError(Exception):
    """A problem the model can fix: the message says what to do instead."""


def search_menu(query: str) -> str:
    found = [name for name in shop.MENU if query.lower() in name]
    if not found:
        close = difflib.get_close_matches(query.lower(), list(shop.MENU), n=3)
        hint = f" Similar names: {', '.join(close)}." if close else ""
        return f"No menu item matches '{query}'.{hint} Use '' to list the whole menu."
    lines = [f"{name}: €{shop.MENU[name]:.2f}, {shop.STOCK[name]} left"
             for name in found[:MAX_LINES]]
    if len(found) > MAX_LINES:
        lines.append(f"(showing {MAX_LINES} of {len(found)}; use a longer query)")
    return "\n".join(lines)
```

`difflib` comes with Python and finds names that look similar. So the search for "croissants" now returns a hint
instead of a dead end. Finding nothing isn't an error. It's an answer.

## Errors the model can use

There are two kinds of failure. The model can fix the first kind, such as a misspelled item or a missing
quantity. Those raise a `ToolError`, whose message says what went wrong and what to do instead:

```python
# cafe/results.py (part 2 of 2)
def place_order(item: str, quantity: int) -> str:
    if item not in shop.MENU:
        close = difflib.get_close_matches(item.lower(), list(shop.MENU), n=1)
        hint = f" Did you mean '{close[0]}'?" if close else ""
        raise ToolError(f"'{item}' is not on the menu.{hint} Check with search_menu.")
    if not isinstance(quantity, int) or quantity < 1:
        raise ToolError(f"quantity must be a whole number of 1 or more, not {quantity!r}.")
    if quantity > shop.STOCK[item]:
        raise ToolError(f"Only {shop.STOCK[item]} {item} left. Ask the customer "
                        f"whether {shop.STOCK[item]} will do.")
    order = shop.place(item, quantity)
    return f"Order {order['id']}: {quantity} x {item}, total €{order['total']:.2f}."


def run_tool(name: str, args: dict) -> str:
    if name == "search_menu":
        return search_menu(args.get("query", ""))
    if name == "place_order":
        return place_order(args.get("item", ""), args.get("quantity", 0))
    raise ToolError(f"There is no tool called {name}.")
```

The model can't fix the second kind: a bug in your code, or a stock system that is down. It needs to know that
trying again won't help. The details belong in your log:

```python
# cafe/run_tools_v2.py
from cafe.model import ToolCall, ToolResult
from cafe.results import ToolError, run_tool

BROKEN = ("The tool failed inside the café's system. Don't retry it. "
          "Tell the customer a member of staff will help.")


def run_one(call: ToolCall) -> ToolResult:
    try:
        return ToolResult(call, run_tool(call.name, call.args))
    except ToolError as problem:  # the model can fix this
        return ToolResult(call, f"Error: {problem}", failed=True)
    except Exception as error:  # a bug or an outage: the details go to your log
        print(f"  [log] {call.name}: {type(error).__name__}: {error}")
        return ToolResult(call, f"Error: {BROKEN}", failed=True)
```

Both kinds start with "Error:" in the text itself. Some providers also have a field for failed results, and our
adapters set it, but not every provider does (lesson 5.2).

## Try it

Call the tools directly, without a model:

```python
# try_results.py
from cafe import shop
from cafe.model import ToolCall
from cafe.run_tools_v2 import run_one

for name, args in [("search_menu", {"query": "crois"}),
                   ("search_menu", {"query": "croissants"}),
                   ("place_order", {"item": "flat whte", "quantity": 2}),
                   ("place_order", {"item": "latte", "quantity": "two"}),
                   ("place_order", {"item": "croissant", "quantity": 40}),
                   ("place_order", {"item": "latte", "quantity": 2})]:
    print(run_one(ToolCall("call_1", name, args)).output)

shop.STOCK.clear()  # as if the stock system had gone down
print(run_one(ToolCall("call_2", "place_order", {"item": "tea", "quantity": 1})).output)
```

```text
croissant: €2.60, 12 left
No menu item matches 'croissants'. Similar names: croissant. Use '' to list the whole menu.
Error: 'flat whte' is not on the menu. Did you mean 'flat white'? Check with search_menu.
Error: quantity must be a whole number of 1 or more, not 'two'.
Error: Only 12 croissant left. Ask the customer whether 12 will do.
Order 1: 2 x latte, total €7.00.
  [log] place_order: KeyError: 'tea'
Error: The tool failed inside the café's system. Don't retry it. Tell the customer a member of staff will help.
```

Compare the fourth line with the `TypeError` at the start. It is the same bad value, and now the model knows what
a good one looks like. In the last two lines the stock is gone. The log has the technical reason, and the model
gets an instruction.

> **You might think:** "The model is smart enough to work out what an error means."
>
> **Actually:** sometimes it is. But a guess costs another request, and it may be wrong. You know the cause when
> you write the tool, so say it.

## Common mistakes

- Returning whole records. Send the fields the next step needs.
- Cutting a result without saying so. The model will treat the part it sees as everything.
- Passing Python errors to the model. Translate the ones you expect, and log the rest.
- Treating "nothing found" as a failure. It is a valid answer, and a hint makes it more useful.
- Inviting a retry that can't work. If the system is down, say so.

## Recap

- The model reads tool results on every later step, so keep them short and clearly labelled.
- Limit results that could grow, and say when you cut them.
- An error should say what went wrong and what to do.
- Separate problems the model can fix from problems it can't, and keep technical details in your log.

Next, lesson 7.1 gets answers from the model as data your code can read.

Sources, checked 22 December 2026: tool results at
[OpenAI](https://developers.openai.com/api/docs/guides/function-calling) and
[Anthropic](https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls).
