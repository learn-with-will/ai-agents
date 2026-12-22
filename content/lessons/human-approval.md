---
slug: human-approval
title: "Human approval"
topic: guardrails
kind: task
summary: "Pause before risky actions: an approval gate in the café's loop asks a person, then runs or declines; plus the Agent SDK's permission modes and canUseTool."
goal: "Add an approval gate to the café's agent loop for supplier orders, handle a yes and a no, and know where the Tool Runner and the Agent SDK fit."
requires: [least-privilege, project-catering-agent]
api: ["with_approval()", "can_use_tool", "permission_mode"]
aliases: [human-in-the-loop]
tags: [security, guardrails, approval, agent-sdk]
related: [least-privilege, defense-in-depth, sessions-and-state, agent-frameworks]
---
## Why you need it

> **Key idea:** some actions are worth a **pause**, because they cost money or can't be undone.

The catering agent from project 14.5 drafts supplier orders but never sends them. That was the right
start. Now the owner wants the next step: let the agent place the supplier order, as long as someone
on the staff says yes first. That's **human approval**, or human-in-the-loop: the agent proposes, a
person decides, the code acts.

Anthropic's *Building effective agents* describes agents that "pause for human feedback at checkpoints
or when encountering blockers". This lesson builds that checkpoint for the café.

## What to approve

> **Key idea:** approve **actions**, not every step, or people stop reading.

Asking about everything trains staff to click yes without looking. Ask only where a mistake is costly:

| Ask before | Don't ask before |
|---|---|
| orders to suppliers (money) | reading the menu or stock |
| messages to customers or suppliers | searching the café's documents |
| anything that can't be undone | writing a plan or a draft |

Least privilege (lesson 16.2) and approval work together. Tools that only read need neither; tools that
act get a narrow scope **and**, when the stakes are high, a person.

## The approval gate

> **Key idea:** the gate sits **between** the model's tool call and your code running it.

The supplier tool is an ordinary tool. Its description says a person approves every order, so Claude
can tell the customer that:

```python
# cafe/approval.py
import json
from collections.abc import Callable
from anthropic.types import ToolParam

RunTool = Callable[[str, dict], str]
Ask = Callable[[str], str]
SUPPLIER_ORDERS: list[dict] = []  # stands in for the supplier's inbox

ORDER_FROM_SUPPLIER: ToolParam = {
    "name": "order_from_supplier", "strict": True,
    "description": ("Order catering items from the café's supplier for delivery on Friday. "
                    "A member of staff must approve every supplier order."),
    "input_schema": {"type": "object", "additionalProperties": False,
                     "required": ["item", "quantity"],
                     "properties": {"item": {"type": "string"}, "quantity": {"type": "integer"}}},
}


def order_from_supplier(item: str, quantity: int) -> str:
    SUPPLIER_ORDERS.append({"item": item, "quantity": quantity})
    return json.dumps({"sent": True, "item": item, "quantity": quantity})
```

The gate wraps any `run_tool` function, the same shape `run_loop` already takes. Risky tools wait for a
yes; everything else runs as before:

```python
# cafe/approval_gate.py
from cafe.approval import Ask, RunTool

RISKY = {"order_from_supplier"}  # tools a person must approve, call by call


def with_approval(run_tool: RunTool, ask: Ask = input) -> RunTool:
    def guarded(name: str, args: dict) -> str:
        if name not in RISKY:
            return run_tool(name, args)
        answer = ask(f"Approve {name} {args}? [y/N] ")
        if answer.strip().lower() == "y":
            return run_tool(name, args)
        return (f"Declined by staff: {name} {args}. Don't retry; tell the customer "
                "a member of staff will follow up.")
    return guarded
```

Three details matter. The default is **no**: only an explicit `y` runs the tool. A refusal is still a
tool result, so the loop stays valid (lesson 5.1) and Claude learns what happened. And the message
says "don't retry", because an agent that rephrases the same order until someone says yes defeats the
point.

## Try it

The `ask` argument lets a test answer instead of a person. Here the stand-in model's script asks for two
supplier orders, and the "staff" answer yes, then no:

```python
# try_approval.py
from anthropic.types import MessageParam
from cafe.approval import ORDER_FROM_SUPPLIER, SUPPLIER_ORDERS, order_from_supplier
from cafe.approval_gate import with_approval
from cafe.limits import Limits
from cafe.tool_loop import run_loop

answers = iter(["y", "n"])
def staff(question: str) -> str:
    print(question + (answer := next(answers)))
    return answer

def run(name: str, args: dict) -> str:
    return order_from_supplier(args["item"], args["quantity"])

task: list[MessageParam] = [{"role": "user", "content": "Order what Friday is short of."}]
run_loop("You order catering supplies for Corner Café.", [ORDER_FROM_SUPPLIER],
         with_approval(run, ask=staff), task, Limits(max_steps=5))
print("supplier received:", SUPPLIER_ORDERS)
```

```text
Approve order_from_supplier {'item': 'vegan wrap', 'quantity': 4}? [y/N] y
  [tool] order_from_supplier {'item': 'vegan wrap', 'quantity': 4}
         -> {"sent": true, "item": "vegan wrap", "quantity": 4}
Approve order_from_supplier {'item': 'lemonade', 'quantity': 100}? [y/N] n
  [tool] order_from_supplier {'item': 'lemonade', 'quantity': 100}
         -> Declined by staff: order_from_supplier {'item': 'lemonade', 'quantity': 100}. Don't retry; tell the customer a member of staff will follow up.
supplier received: [{'item': 'vegan wrap', 'quantity': 4}]
```

The supplier's inbox holds only the approved order. Without `ask=staff`, the gate uses `input()` and
waits for a real person at the terminal.

## Waiting

> **Key idea:** a person may take **hours** to answer; the agent shouldn't sit in memory that long.

`input()` blocks until someone types. That's fine in a terminal, not on a server where the owner
answers tomorrow. Then the agent saves its conversation and the pending call, stops, and resumes when
the answer arrives. Lesson 20.5 builds that. The Agent SDK's docs give the same advice for long waits:
use a `PreToolUse` hook that returns a "defer" decision "so the process can exit and resume later from
the persisted session".

## The Tool Runner and the Agent SDK

> **Key idea:** helpers that run the loop for you need their **own** approval mechanism.

The Tool Runner's docs are direct: "When you need human-in-the-loop approval, custom logging, or
conditional execution, use the manual loop instead." That's why the café's projects keep their own loop.

The Claude Agent SDK has approvals built in. A **permission mode** sets the default behaviour, and a
`can_use_tool` callback asks a person when no rule has decided:

| Permission mode | Behaviour (Agent SDK docs) |
|---|---|
| `default` | calls that need approval go to your callback |
| `dontAsk` | anything that would prompt is denied |
| `acceptEdits` | file edits in your folders are approved |
| `bypassPermissions` | calls are approved, with a few exceptions |

```python
# cafe/sdk_approval.py
from claude_agent_sdk import ClaudeAgentOptions
from claude_agent_sdk.types import (PermissionResultAllow, PermissionResultDeny,
                                    ToolPermissionContext)


async def can_use_tool(tool_name: str, input_data: dict, context: ToolPermissionContext,
                       ) -> PermissionResultAllow | PermissionResultDeny:
    answer = input(f"Allow {tool_name} {input_data}? [y/N] ")
    if answer.strip().lower() == "y":
        return PermissionResultAllow(updated_input=input_data)
    return PermissionResultDeny(message="A member of staff said no.")


OPTIONS = ClaudeAgentOptions(
    allowed_tools=["Read", "Grep"],  # these run without asking
    can_use_tool=can_use_tool,       # everything else waits for a person
)
```

This type-checks against `claude-agent-sdk` 0.2.190 but wasn't run: the Agent SDK needs an account.
In Python, the docs' full example also sends the prompt as a stream and adds a small hook to keep the
stream open; lesson 20.2 covers the SDK itself. One warning from the docs: "Auto-approved tools never
reach `canUseTool`", so tools in `allowed_tools`, or any mode that approves calls, skip your callback.

## Common mistakes

- **Approving every step.** People stop reading; ask only before costly or irreversible actions.
- **Defaulting to yes.** Treat anything but an explicit yes as no.
- **Letting the agent retry a declined action.** Say so in the refusal, and count retries in your
  limits.
- **Pre-approving the tool you meant to gate.** In the Agent SDK, a tool in `allowed_tools` never
  reaches `can_use_tool`.

## Recap

- Human approval puts a person between a risky tool call and its effect.
- Gate actions that cost money, send messages or can't be undone, not every step.
- `with_approval` wraps `run_tool`: only an explicit yes runs the call; a no becomes a tool result.
- Long waits need saved state and a resume (lesson 20.5), not a blocked process.
- The Tool Runner's docs send approvals to your own loop; the Agent SDK has permission modes and
  `can_use_tool`.

**You now have the full set of guardrails.** Next, chapter 17 asks how you know the agent works at
all, starting with lesson 17.1 on testing agents.
