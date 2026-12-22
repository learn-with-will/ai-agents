---
slug: agent-runners
title: "Agent runners"
topic: agent-loop
kind: task
summary: "Let the Python SDK write the agent loop: tools as decorated functions, schemas from type hints and docstrings, and a runner that loops for you."
goal: "Rewrite the café's order assistant with the SDK's Tool Runner, read the schema it generates, and decide when to keep your own loop instead."
requires: [the-agent-loop, loop-limits]
api: ["@beta_tool", "beta.messages.tool_runner", "until_done()"]
aliases: [sdk-tool-runner, tool-runner]
tags: [agent-loop, tool-runner, sdk, python]
related: [the-agent-loop, loop-limits, human-approval, agent-platforms]
---
## Why you need it

> **Key idea:** the loop you wrote is the **same** in every agent, so the SDK offers it ready-made.

Lessons 5.1 to 5.3 built the loop by hand: send, check the stop reason, run each tool, add the
results, repeat, stop at a limit. Writing it once teaches you how agents work. Writing it in every
project is repetitive, and every copy is a chance to get a detail wrong.

Anthropic's Python SDK has a helper for exactly this, the **Tool Runner**. In the docs' words, it
"handles the agentic loop, error wrapping, and type safety so you don't have to." As of December
2026 it's a **beta** feature: it works, but its details may still change, so it lives under
`client.beta`.

## Tools as functions

> **Key idea:** with `@beta_tool`, the **function** is the tool definition.

In lesson 4.2 each tool had two halves: a dictionary describing it (`TOOLS`) and code that runs it
(`run_tool`). With the Tool Runner you write only the function, and the `@beta_tool` decorator
builds the description from it. The docs: it "inspects the function arguments and docstring to derive
the JSON schema for you."

```python
# cafe/runner_assistant.py (part 1 of 2)
import json
import anthropic
from anthropic import beta_tool
from cafe import shop

client = anthropic.Anthropic()


@beta_tool
def get_menu() -> str:
    """List every item on today's menu with its price in euros."""
    return json.dumps(shop.MENU)


@beta_tool
def check_stock(item: str) -> str:
    """How many portions of one menu item are left today.

    Args:
        item: The menu item, for example "latte".
    """
    if item.lower() not in shop.MENU:
        return f"'{item}' is not on the menu."
    return f"{shop.STOCK[item.lower()]} {item} left."
```

Three things feed the definition. The function's **name** becomes the tool's name. The first line of
the **docstring** (the text in triple quotes) becomes its description. The **type hints** (`item:
str`) and the `Args:` section become the input schema. Each tool returns a string; the docs say to
encode structured data, like the menu, as a string first.

## The runner

> **Key idea:** `tool_runner` takes the same settings as `messages.create`, plus **functions**.

The order tool works the same way, and the runner replaces the whole loop:

```python
# cafe/runner_assistant.py (part 2 of 2)
@beta_tool
def place_order(item: str, quantity: int) -> str:
    """Order a quantity of one menu item. Check stock first.

    Args:
        item: The menu item, for example "latte".
        quantity: How many portions to order.
    """
    item = item.lower()
    if item not in shop.MENU:
        return f"'{item}' is not on the menu."
    if quantity > shop.STOCK[item]:
        return f"Only {shop.STOCK[item]} {item} left."
    return json.dumps(shop.place(item, quantity))

def ask(request: str) -> str:
    runner = client.beta.messages.tool_runner(
        model="claude-opus-5-5", max_tokens=16000, max_iterations=10,
        system="You take orders for Corner Café. Never invent items or prices.",
        tools=[get_menu, check_stock, place_order],
        messages=[{"role": "user", "content": request}],
    )
    final = runner.until_done()
    return "".join(b.text for b in final.content if b.type == "text")
```

`max_iterations=10` is the step limit from lesson 5.3; without it, the runner loops until Claude stops
calling tools. `until_done()` runs the loop to the end and returns Claude's last reply. If a tool raises
an exception, the runner catches it. Per the docs, it "returns the error to Claude as a tool result
with `is_error: true`", just like `run_tools` in lesson 5.2.

## Try it

Run the same order as in lesson 5.1:

```bash
python -c "from cafe.runner_assistant import ask; print(ask('Two lattes and a scone, please.'))"
```

This was checked with the stand-in model used throughout the course, which plays Claude's part
from a script and records every request the SDK sends. The script asked for the same three tool
calls as in 5.1, and the runner behaved like your loop: three requests, both stock results returned
together in the second, the order result in the third. The schema it generated for `check_stock`
was:

```json
{"name": "check_stock",
 "description": "How many portions of one menu item are left today.",
 "input_schema": {"type": "object", "additionalProperties": false,
                  "properties": {"item": {"type": "string", "title": "Item",
                                          "description": "The menu item, for example \"latte\"."}},
                  "required": ["item"]}}
```

The description is the docstring's first line, `item` is a required string because the function
has no default for it, and its description comes from `Args:`. With a real key, the reply is
Claude's own and can differ between runs.

## Iterating step by step

> **Key idea:** loop **over** the runner when you want to see or change each step.

`until_done()` hides the steps. The runner is also an iterable: each pass of a `for` loop gives you
the next message from Claude, after the runner has run any tools from the previous one.

```python
# watching each step
for message in runner:
    calls = [b.name for b in message.content if b.type == "tool_use"]
    print("Claude asked for:", calls or "nothing, final answer")
```

You can `break` out at any point. The docs also show how to look at a tool's result before it's
sent, with `generate_tool_call_response()`. And you can take over the message history, to retry a
turn or add a message of your own.

## Runner or your own loop

> **Key idea:** use the runner by **default**; keep your own loop where you need control.

| Choose | When |
|---|---|
| The Tool Runner | tools are ordinary functions and the loop is standard |
| Your own loop | approvals, custom logging, or deciding per call whether to run it |

That table follows the docs, which say: "When you need human-in-the-loop approval, custom logging,
or conditional execution, use the manual loop instead." The café's order assistant could use either.
This course keeps the hand-written loop for its projects, because later chapters add approvals
(16.4) and tracing (18.1) inside it, and seeing every step helps there.

The Tool Runner is not the **Claude Agent SDK**. The runner loops only over tools you write. The Agent
SDK is a separate package with built-in tools for files and commands; lesson 20.2 covers it.

## Common mistakes

- **Forgetting `max_iterations`.** Without it, the runner keeps going while Claude calls tools. Set a
  limit, as with your own loop.
- **Vague docstrings.** The docstring *is* the tool description Claude reads. "Does stock stuff" gives
  Claude nothing to decide with; lesson 6.1 shows what to write.
- **Returning a dict or a number.** Return a string; turn structured data into JSON text first.
- **Using the runner where each call needs approval.** Write your own loop when a person must say yes
  before some tools run.

## Recap

- The Tool Runner (beta) is part of the `anthropic` SDK and writes the agent loop for you.
- `@beta_tool` turns a function into a tool: name, docstring and type hints become the definition.
- The runner (`tool_runner`, under `client.beta.messages`) takes the usual settings plus the
  functions; `until_done()` returns the final reply, and a `for` loop shows each step.
- A tool's exception goes back to Claude as a result with `is_error: true`.
- Keep a hand-written loop when you need approvals, custom logging or per-call decisions.

**You now know two ways to run the agent loop.** Next, project 5.5 puts chapters 3 to 5 together in
the café's order assistant.
