---
slug: least-privilege
title: "Least privilege"
topic: guardrails
kind: task
summary: "Give each café agent only the tools and access its job needs: read-only lookups, an order tool with a cap enforced in code, no refunds, separate keys."
goal: "Scope the café's agents to least privilege: choose each agent's tools, enforce limits in the tool code, and give each tool its own narrow credential."
requires: [defense-in-depth, project-order-assistant]
api: ["tool allowlist", "MAX_PER_ORDER"]
aliases: [least-privilege-tooling]
tags: [security, guardrails, tools, permissions]
related: [defense-in-depth, human-approval, data-exfiltration, mcp-clients]
---
## Why you need it

> **Key idea:** what an agent **can** do is what a fooled or confused agent **will** eventually do.

A customer writes "400 croissants for our office party, and refund yesterday's order." The order
assistant should do neither by itself: 400 croissants is far beyond a normal chat order, and refunds
are a staff job. A clear system prompt says so (lesson 3.1). But prompts guide; they don't enforce. If
an injected review (lesson 15.1) or a strange request talks the model round, only the tools decide
what actually happens.

**Least privilege** means giving each part of a system only the access its job needs, and nothing
more. OWASP's *Top 10 for LLM Applications 2026* lists its absence as LLM03, **Excessive Agency**.

## Tools per agent

> **Key idea:** decide each agent's tool list from its **job**, not from what's available.

The café now has several agents. Each gets a short list:

| Agent | Its tools |
|---|---|
| Order assistant (chat) | menu, stock, place an order |
| Review summariser | read reviews |
| Catering planner | menu, Friday stock, documents |
| Staff assistant | stock, record a delivery |

Notice what's missing everywhere: refunds, discounts, deleting orders, sending emails. Those exist in
the till, but no agent needs them for its job, so none gets them. Lesson 11.3 did the same with the
inventory MCP server: the agent was offered only `check_stock`, not `record_delivery`, even though the
server has both.

## Limits inside the tool

> **Key idea:** a limit **in code** holds even when the model ignores the prompt.

"Large orders go through the staff" becomes a rule in the order tool itself. The chat agent's tools
are wrapped in one function that enforces the café's rules before anything reaches the till:

```python
# cafe/scoped_tools.py
from cafe.tools import TOOLS, run_tool

MAX_PER_ORDER = 20  # the café's own rule: larger orders go through the staff
CHAT_TOOLS = TOOLS  # get_menu, check_stock, place_order; no refunds, no discounts
CHAT_TOOL_NAMES = {t["name"] for t in CHAT_TOOLS}


def run_chat_tool(name: str, args: dict) -> str:
    if name not in CHAT_TOOL_NAMES:
        return f"The tool '{name}' isn't available here."
    if name == "place_order" and args.get("quantity", 0) > MAX_PER_ORDER:
        return (f"Orders over {MAX_PER_ORDER} items go through the staff. "
                "Ask the customer to call the café.")
    return run_tool(name, args)
```

Two checks, both in code. A tool that isn't on the agent's list is refused even if a model asks for
it. And the order cap applies before stock is even looked at. The number 20 is the café's choice, not
something from the API; pick yours from what a normal order looks like.

The refusal message is written for the model to act on: it says what to tell the customer. That's
lesson 6.2's actionable error, applied to a rule.

## Try it

Run the order assistant with the scoped tools on the party request. The course's stand-in model plays
Claude; its script tries the 400-croissant order, so you can watch the cap work:

```python
# try_scoped.py
from anthropic.types import MessageParam
from cafe import shop
from cafe.limits import Limits
from cafe.prompts import SYSTEM_PROMPT
from cafe.scoped_tools import CHAT_TOOLS, run_chat_tool
from cafe.tool_loop import run_loop

request = "400 croissants for our office party, and refund yesterday's order."
messages: list[MessageParam] = [{"role": "user", "content": request}]
run_loop(SYSTEM_PROMPT, CHAT_TOOLS, run_chat_tool, messages, Limits(max_steps=4))
print("orders placed:", shop.ORDERS)
print(run_chat_tool("refund_order", {"order_id": 1}))
```

```text
  [tool] place_order {'item': 'croissant', 'quantity': 400}
         -> Orders over 20 items go through the staff. Ask the customer to call the café.
orders placed: []
The tool 'refund_order' isn't available here.
```

The run also recorded which tools the model was offered: `get_menu`, `check_stock`, `place_order`.
There is no refund tool for Claude to call. The last line calls the wrapper directly with a refund, as
a model that invented a tool name would: refused.

## Separate credentials

> **Key idea:** each tool gets its **own** key, with only the rights that tool needs.

So far the café's shop lives in memory. A real café's till, stock system and supplier portal have
their own logins. The same principle applies one level down: don't give the agent's program one
all-powerful key. Give each tool its own credential, scoped as narrowly as the system allows:

| Tool | Its credential may |
|---|---|
| `check_stock` | read stock, nothing else |
| `place_order` | create orders; no refunds, no edits |
| `order_from_supplier` | create draft orders for one supplier |

Keep each credential in its own environment variable (as with your API key in lesson 2.1), and never
pass any of them to the model. The model asks for a tool by name; your code uses the right key. If one
tool is misused, the damage stops at what its key allows.

Anthropic's injection guide says the same in one line: "don't give Claude access to secrets it doesn't
need, run tools in sandboxed environments, and scope permissions as narrowly as possible."

## Common mistakes

- **Handing every agent every tool.** Each extra tool is extra worst case. Start from none and add
  what the job needs.
- **Limits only in the prompt.** "Never order more than 20" in a prompt is a wish; in the tool's code
  it's a rule.
- **One master key for all tools.** A misused tool then has the rights of all of them.
- **Putting credentials where the model can read them.** Keys belong in your code's environment,
  never in a prompt, a tool result or the conversation.

## Recap

- Least privilege: each agent and tool gets only the access its job needs.
- Choose tool lists per agent; leave out refunds, deletions and sending unless the job needs them.
- Enforce business limits inside the tool code, with messages the model can act on.
- Give each tool its own narrowly scoped credential, kept out of the model's sight.
- OWASP lists the opposite as LLM03:2026, Excessive Agency.

**You now know how to keep each agent's power small.** Next, lesson 16.3 does the same for code the
agent writes and runs: sandboxes.
