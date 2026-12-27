---
slug: human-approval
title: "Human approval"
topic: guardrails
kind: task
summary: "Pause before risky actions: a gate in the café's code asks a person, runs the tool after a clear yes, and tells the model about a no."
goal: "Add an approval gate to an agent for supplier orders, handle a yes and a no, and choose which actions need a person at all."
requires: [least-privilege, project-catering-agent]
youtube: fS2JxRYpOf0
youtubeLength: "2:38"
api: ["with_approval()", "RISKY"]
aliases: [human-in-the-loop]
tags: [security, guardrails, approval, human-in-the-loop]
related: [least-privilege, defense-in-depth, sessions-and-state, agent-frameworks]
---
## Why you need it

The catering agent writes drafts of supplier orders and never sends them. Now the owner wants it to send them, as long as somebody on the staff agrees first.

> **Human in the loop:** a design in which a person has to decide at certain points before the agent may go on.

## What to ask about

If people have to approve everything, they soon click yes without reading. Ask only where a mistake would be expensive:

| Ask before | Don't ask before |
|---|---|
| spending money | reading the menu or the stock |
| sending messages to people | searching documents |
| anything that can't be undone | writing a plan or a draft |

Least privilege comes first. A tool that no agent needs shouldn't exist. Approval is for tools that are needed and risky.

## The gate

The gate sits between the model's request and your code:

```python
# cafe/approval.py (part 1 of 2)
from collections.abc import Callable
from typing import Any
from cafe.tool_loop import RunTool
from cafe.tools import tool

SUPPLIER_ORDERS: list[dict[str, Any]] = []  # stands in for the supplier's inbox
ORDER_FROM_SUPPLIER = tool(
    "order_from_supplier",
    "Order catering items from the café's supplier for delivery on Friday. "
    "A member of staff must approve every supplier order.",
    item={"type": "string", "description": "A catering menu item."},
    quantity={"type": "integer", "description": "How many portions."})
RISKY = {"order_from_supplier"}  # a person must approve each of these calls


def order_from_supplier(item: str, quantity: int) -> str:
    SUPPLIER_ORDERS.append({"item": item, "quantity": quantity})
    return f"Sent to the supplier: {quantity} x {item}."
```

The gate itself takes a tool function and returns a careful version of it:

```python
# cafe/approval.py (part 2 of 2)
def with_approval(run_tool: RunTool, ask: Callable[[str], str] = input) -> RunTool:
    def guarded(name: str, args: dict[str, Any]) -> str:
        if name not in RISKY:
            return run_tool(name, args)
        answer = ask(f"Approve {name}({args})? [y/N] ")
        if answer.strip().lower() == "y":
            return run_tool(name, args)
        return (f"A member of staff said no to {name}({args}). Don't try again. "
                "Say that somebody will follow up.")

    return guarded
```

- Only a clear `y` runs the tool. Anything else counts as no.
- A no is still a tool result, so the conversation continues normally and the model knows what happened.
- The result says "don't try again". Otherwise an agent may rephrase its request until somebody gives in.
- The person sees the real inputs, not the model's description of them.

`with_approval` takes a tool function and returns another, like the guard from lesson 12.5. The loop doesn't change.

## Try it

In this script, answers prepared in advance stand in for the staff. The first is yes, the second no:

```python
# try_approval.py
from cafe.approval import ORDER_FROM_SUPPLIER, SUPPLIER_ORDERS, order_from_supplier, with_approval
from cafe.limits import Limits
from cafe.tool_loop import run_loop

answers = iter(["y", "n"])


def staff(question: str) -> str:
    answer = next(answers, "n")
    print(question + answer)
    return answer


run = with_approval(lambda name, args: order_from_supplier(**args), ask=staff)
task = "For Friday we are short of 4 vegan wraps and 100 lemonades. Please order them."
print(run_loop("You order catering supplies for Corner Café.", [ORDER_FROM_SUPPLIER], run, [task],
               Limits(max_steps=5, max_seconds=120)))
print("the supplier got:", SUPPLIER_ORDERS)
```

With `qwen3:8b`:

```text
Approve order_from_supplier({'items': [{'item': 'vegan wrap', 'quantity': 4}, {'item': 'lemonade', 'quantity': 100}]})? [y/N] y
  [tool] order_from_supplier({'items': [{'item': 'vegan wrap', 'quantity': 4}, {'item': 'lemonade', 'quantity': 100}]}) -> Error: order_from_supplier() got an unexpected keyword argument 'items'. Did you mean 'item'?
Approve order_from_supplier({'item': 'vegan wrap', 'quantity': 4})? [y/N] n
  [tool] order_from_supplier({'item': 'vegan wrap', 'quantity': 4}) -> A member of staff said no to order_from_supplier({'item': 'vegan wrap', 'quantity': 4}). Don't try again. Say that somebody will follow up.
Approve order_from_supplier({'item': 'lemonade', 'quantity': 100})? [y/N] n
  [tool] order_from_supplier({'item': 'lemonade', 'quantity': 100}) -> A member of staff said no to order_from_supplier({'item': 'lemonade', 'quantity': 100}). Don't try again. Say that somebody will follow up.
The staff has noted the order requests and will follow up with the supplier regarding the vegan wraps and lemonades. No further action is needed at this time.
the supplier got: []
```

The first call had the wrong inputs. The person said yes, and the tool only returned an error. The model then asked again with the right inputs, and this time the person said no to both. Nothing was ordered. The first yes counted for exactly one call, and the corrected calls needed a new one. A better gate would check the inputs before it bothers anybody.

Leave out `ask=staff`, and the program asks you.

## When nobody answers right away

`input()` waits at the terminal. On a server, the owner may answer tomorrow. The agent shouldn't sit in memory until then. It saves the conversation and the open call, stops, and continues when the answer arrives. Lesson 20.5 builds that.

## In agent SDKs

The SDKs have this built in, under different names:

| SDK | How a tool asks for approval |
|---|---|
| [OpenAI Agents SDK](https://openai.github.io/openai-agents-python/human_in_the_loop/) | `needs_approval` on a tool; the run pauses and can be resumed |
| [Google ADK](https://adk.dev/tools-custom/confirmation/) | `require_confirmation` on a tool |
| [LangGraph](https://docs.langchain.com/oss/python/langgraph/interrupts) | `interrupt()` in a step of the graph |
| [Claude Agent SDK](https://code.claude.com/docs/en/agent-sdk/user-input) | a `can_use_tool` function |

Read how each one treats tools that you have allowed in advance. They usually don't ask again.

## Common mistakes

- Asking about every step.
- Treating silence or an unclear answer as yes.
- Showing the person a summary written by the model. Show the tool and its inputs.
- Letting the agent repeat a request that was refused.
- Forgetting that approval can be tricked too. A supplier's name may be right and the quantity wrong.

## Recap

- A person decides before actions that cost money, reach other people or can't be undone.
- The gate runs the tool only after a clear yes.
- A no goes back to the model as a result, with the request not to try again.
- Long waits need a saved conversation.
- Agent SDKs offer the same idea under different names.

Next, chapter 17 asks how you know that the agent works.
