---
slug: tool-results
title: "Tool results"
topic: tool-design
kind: task
summary: "Send Claude short, labelled, capped results and errors that say what to do next, instead of whole database rows and tracebacks."
goal: "Write the café's tool results so they are short and readable, cap long ones, and turn failures into is_error results Claude can act on."
requires: [tool-descriptions, parallel-tool-calls]
api: ["tool_result", "is_error"]
aliases: [formatting-tool-results, actionable-tool-errors]
tags: [tools, tool-design, errors, context]
related: [tool-descriptions, parallel-tool-calls, context-window, agent-that-goes-in-circles]
---
## Why you need it

> **Key idea:** a tool's result is **read** by the model, so write it for a reader.

Every tool result goes into the conversation, and Claude reads all of it on every later step. In
lesson 5.2, a bad quantity came back as this:

```text
TypeError: '>' not supported between instances of 'str' and 'int'
```

It's true, but Claude can't do much with it. Which value was wrong? What should it send instead?
The opposite problem is a result that says too much: the whole menu, with every internal field,
when Claude asked about one croissant. This lesson writes the code behind the two tools from lesson
6.1 so that both their results and their errors help Claude take the next step.

## What to return

> **Key idea:** return what the model needs for its **next** step, and nothing else.

Anthropic's engineering post *Writing effective tools for agents* says tools "should take care to
return only high signal information back to agents". It warns against "low-level technical
identifiers" such as `uuid` or `mime_type`, and the tool-definition docs add: "Bloated responses
waste context and make it harder for Claude to extract what matters."

For the café, that means one short line per item, with the name, the price and the stock, labelled
so it reads like a sentence. Not a database row, not the supplier's ID.

## Capped results

> **Key idea:** a result that **could** be long needs a limit, and a note when it's cut.

The menu has five items today, but a search could match many items one day. The post suggests
"some combination of pagination, range selection, filtering, and/or truncation with sensible default
parameter values". When you cut a result, say so, and say how to get the rest: "be sure to steer
agents with helpful instructions."

Here is the café's search, with a cap of five lines and a note when there are more:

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

`difflib.get_close_matches` from Python's standard library finds names that look similar, so a
typo like "flat whte" gets a useful hint. Finding nothing isn't an error here: it's an answer.

## Errors Claude can act on

> **Key idea:** an error should say what **went wrong** and what to **try** instead.

The post asks you to "prompt-engineer your error responses to clearly communicate specific and
actionable improvements, rather than opaque error codes or tracebacks." In the café's code, a
problem Claude can fix raises `ToolError` with a message written for Claude:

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
        return search_menu(args["query"])
    if name == "place_order":
        return place_order(args["item"], args["quantity"])
    raise ToolError(f"There is no tool called {name}.")
```

Then the runner from lesson 5.2 tells the two kinds of failure apart. A `ToolError` goes to Claude
as it is. Anything else is a bug or an outage: Claude gets a plain instruction, and the details stay
in your own logs.

```python
# cafe/run_tools_v2.py
from anthropic.types import ToolResultBlockParam, ToolUseBlock
from cafe.results import ToolError, run_tool

BROKEN = ("The tool failed inside the café's system. Don't retry it; "
          "tell the customer a member of staff will help.")


def run_one(call: ToolUseBlock) -> ToolResultBlockParam:
    try:
        text = run_tool(call.name, call.input)
    except ToolError as problem:  # the model can fix this
        text, failed = str(problem), True
    except Exception:  # a bug or an outage: details go to your logs, not to Claude
        text, failed = BROKEN, True
    else:
        failed = False
    return {"type": "tool_result", "tool_use_id": call.id,
            "content": text, "is_error": failed}
```

Both failures are marked `is_error`, as the docs ask for a tool that "failed or the call was
invalid". The difference is in the words: one says how to fix the call, the other says to stop.

## Try it

Call the tools directly (no API, no cost) with good and bad inputs:

```python
# try_results.py
from anthropic.types import ToolUseBlock
from cafe.results import run_tool
from cafe.run_tools_v2 import run_one

print(run_tool("search_menu", {"query": "crois"}))
print(run_tool("search_menu", {"query": "flat whte"}))
for args in [{"item": "flat whte", "quantity": 2}, {"item": "latte", "quantity": "two"},
             {"item": "croissant", "quantity": 40}, {"item": "latte", "quantity": 2}]:
    call = ToolUseBlock(type="tool_use", id="toolu_x", name="place_order", input=args)
    print(run_one(call).get("content"))
```

```text
croissant: €2.60, 12 left
No menu item matches 'flat whte'. Similar names: flat white, latte. Use '' to list the whole menu.
'flat whte' is not on the menu. Did you mean 'flat white'? Check with search_menu.
quantity must be a whole number of 1 or more, not 'two'.
Only 12 croissant left. Ask the customer whether 12 will do.
Order 1: 2 x latte, total €7.00.
```

Compare the second error with the `TypeError` at the start of the lesson. Both are about the same
bad value; only one tells Claude what a good value looks like. With `strict: true` (lesson 4.2),
`"two"` won't reach the tool from Claude at all, but `0` can, and so can a typo.

## Common mistakes

- **Returning whole records.** Internal IDs, timestamps and unused fields cost tokens on every later
  step. Return the fields the next step needs.
- **Cutting results silently.** If you cap a result, say so and say how to see more.
- **Passing tracebacks to Claude.** Turn known problems into instructions; keep stack traces in your
  logs.
- **Treating "nothing found" as a failure.** It's a valid answer; give a hint instead of `is_error`.
- **Inviting retries that can't work.** When the system itself is broken, say so, so Claude stops
  instead of calling again.

## Recap

- Tool results are read by Claude on every later step: keep them short, labelled and readable.
- Cap results that could grow, and say when and how they were cut.
- Errors should say what went wrong and what to try; mark them with `is_error: true`.
- Separate problems Claude can fix (bad input) from ones it can't (a broken system).
- Hints like "Did you mean 'flat white'?" turn a failed call into a quick second try.

**You now know how to write tool results and errors that help the agent.** Next, lesson 7.1 makes
Claude's own answers machine-readable with structured outputs.
