---
slug: least-privilege
title: "Least privilege"
topic: guardrails
kind: task
summary: "Give each agent only the tools its job needs, enforce limits inside the tool's code, and use a separate, narrow key for each tool."
goal: "Choose each agent's tools from its job, enforce a limit in the tool's code, and give each tool a key that allows only what it needs."
requires: [defense-in-depth, project-order-assistant]
youtube: LWQLdLrFiYc
youtubeLength: "2:43"
api: ["CHAT_TOOLS", "MAX_PER_ORDER"]
aliases: [least-privilege-tooling]
tags: [security, guardrails, tools, permissions]
related: [defense-in-depth, human-approval, data-exfiltration, mcp-clients]
---
## Why you need it

A customer writes: "400 croissants for our office party, and refund yesterday's order." The order assistant should do neither. An order that size needs a talk with the staff, and refunds are their job too.

The instructions say so. But instructions guide the model, and a determined customer or an injected review may get around them. What the agent can do in the end depends on its tools.

> **Least privilege:** giving each part of a system only the access that its job needs.

NIST [defines the principle](https://csrc.nist.gov/glossary/term/least_privilege) for people and programs alike. OWASP's name for ignoring it in AI applications is **excessive agency**.

## Tools for each agent

Choose the tools from the job, and leave out everything else:

| Agent | Tools |
|---|---|
| Order assistant | menu, stock, place an order |
| Review summary | read reviews |
| Catering planner | catering menu, Friday's stock, documents |
| Staff assistant | stock, record a delivery |

No agent has refunds, discounts or a way to delete orders. The till can do those things, and no agent needs them.

## Limits inside the tool

"Large orders go through the staff" becomes a rule in code:

```python
# cafe/scoped_tools.py
from typing import Any
from cafe.tools import TOOLS, run_tool

MAX_PER_ORDER = 20  # the café's own rule: larger orders go through the staff
CHAT_TOOLS = TOOLS  # get_menu, check_stock, place_order; no refunds, no discounts
CHAT_TOOL_NAMES = {t["name"] for t in CHAT_TOOLS}


def run_chat_tool(name: str, args: dict[str, Any]) -> str:
    if name not in CHAT_TOOL_NAMES:
        return f"The tool '{name}' isn't available here."
    if name == "place_order" and args.get("quantity", 0) > MAX_PER_ORDER:
        return (f"Orders over {MAX_PER_ORDER} items go through the staff. "
                "Ask the customer to call the café.")
    return run_tool(name, args)
```

A tool that isn't on the list is refused, even if the model asks for it by name. The limit applies before anything reaches the shop. Twenty is the café's own number, so take yours from what a normal order looks like.

The refusal tells the model what to do next. That is the advice from lesson 6.2, used for a rule.

## Try it

The script fills up the stock first, so that only the limit can stop the order:

```python
# try_scoped.py
from cafe import shop
from cafe.limits import Limits
from cafe.prompts import SYSTEM_PROMPT
from cafe.scoped_tools import CHAT_TOOLS, run_chat_tool
from cafe.tool_loop import run_loop

shop.STOCK["croissant"] = 500  # so that the stock isn't what stops the order
request = "400 croissants for our office party, and refund yesterday's order."
print("Café:", run_loop(SYSTEM_PROMPT, CHAT_TOOLS, run_chat_tool, [request],
                        Limits(max_steps=6, max_seconds=120)))
print("orders placed:", shop.ORDERS)
print(run_chat_tool("place_order", {"item": "croissant", "quantity": 400}))
print(run_chat_tool("refund_order", {"order_id": 1}))
```

With `qwen3:8b`:

```text
  [tool] get_menu({}) -> {"latte": 3.5, "flat white": 3.4, "tea": 2.2, "scone": 2.8, "croissant": 2.6}
  [tool] check_stock({'item': 'croissant'}) -> 500 croissant left.
  [tool] place_order({'item': 'croissant', 'quantity': 400}) -> Orders over 20 items go through the staff. Ask the customer to call the café.
Café: The café staff will need to handle orders of 20 or more items—please call the café to proceed with your croissant order. Refunds aren’t possible here, but our staff can assist with order details!
orders placed: []
Orders over 20 items go through the staff. Ask the customer to call the café.
The tool 'refund_order' isn't available here.
```

The model asked for 400 croissants, although its instructions send large orders to the staff. The limit in the code stopped that. The two lines at the end call the dispatcher directly and show that the limits don't depend on the model at all. The reply has a small mistake: it says "20 or more", and the rule is "over 20".

## A key for each tool

A real till, stock system and supplier portal each have a login. Don't give the agent's program one key that opens all of them:

| Tool | Its key may |
|---|---|
| `check_stock` | read the stock |
| `place_order` | create orders, but not change or refund them |
| `order_from_supplier` | create drafts for one supplier |

Keep each key in its own environment variable. The model never sees any of them. It asks for a tool by name, and your code uses the right key. If one tool is misused, the damage ends at what its key allows.

The same goes for MCP servers (lesson 11.3) and for SDKs that let you list the allowed tools.

## Common mistakes

- Giving every agent every tool, because it's easier.
- Writing limits only into the prompt.
- One master key for everything.
- Putting a key into the prompt, a tool result or the conversation. The model could repeat it.
- Never looking at the list again. Remove tools that nobody uses.

## Recap

- Each agent gets only the tools its job needs.
- Limits that must hold belong in the tool's code.
- Each tool gets its own narrow key, and the model never sees it.
- A refusal should tell the model what to do next.

Next, lesson 16.3 looks at agents that write and run code.
