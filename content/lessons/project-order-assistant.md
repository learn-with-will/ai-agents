---
slug: project-order-assistant
title: "Project: the café's order assistant"
topic: agent-loop
kind: build
summary: "Put Track 1 together: a terminal chat that takes Corner Café orders with a system prompt, three strict tools, the agent loop and limits."
goal: "Build and run the café's order assistant from the parts of chapters 2 to 5, and test it on five orders that cover the tricky cases."
requires: [system-prompts, tool-schemas, parallel-tool-calls, loop-limits]
tags: [project, agent-loop, tool-use, python]
related: [the-agent-loop, loop-limits, project-order-assistant-eval, agent-evals]
---
## What you'll build

> **Key idea:** every part already **exists**; the project joins them into one program.

The order assistant from lesson 1.1, for real: a chat in your terminal where you play the customer.
It reads the menu, checks stock, places orders, says no politely, and hands over to staff when it
should. By the end, the café's shop has a list of orders the agent placed.

You'll reuse, without changes:

| File | From lesson |
|---|---|
| `cafe/shop.py` | the shop (menu, stock, orders) |
| `cafe/prompts.py` | 3.1 and 3.2: system prompt and examples |
| `cafe/tools.py` | 4.2: three strict tools and `run_tool` |
| `cafe/run_tools.py` | 5.2: runs calls, reports errors |
| `cafe/limits.py` | 5.3: step, time and token limits |

The new file, `cafe/order_assistant.py`, adds two things: a conversation that lasts for several
messages (lesson 2.3), and a loop that handles one customer message at a time inside it.

Each request is billed by Anthropic, as in lesson 2.1. The five test orders below take about ten
requests in all; the conversation grows with each one, so later requests are the larger ones.

## Steps

**Step 1. The set-up.** Imports, the client and the hand-over message:

```python
# cafe/order_assistant.py (part 1 of 3)
import anthropic
from anthropic.types import MessageParam
from cafe import shop
from cafe.limits import Limits
from cafe.prompts import SYSTEM_PROMPT_WITH_EXAMPLES
from cafe.run_tools import run_tools
from cafe.tools import TOOLS

client = anthropic.Anthropic()
HANDOVER = "Sorry, I couldn't finish that. A member of staff will help you."
```

**Step 2. One customer message.** `take_turn` is the loop from lesson 5.3, with two changes. It
works on a `messages` list it is given, so the conversation carries on after it returns. And it
prints the tool calls, so you can watch the agent work:

```python
# cafe/order_assistant.py (part 2 of 3)
def take_turn(messages: list[MessageParam], limits: Limits) -> str:
    while limits.exceeded() is None:
        response = client.messages.create(
            model="claude-opus-5-5", max_tokens=16000,
            system=SYSTEM_PROMPT_WITH_EXAMPLES, tools=TOOLS, messages=messages,
        )
        limits.record(response.usage)
        messages.append({"role": "assistant", "content": response.content})
        if response.stop_reason == "end_turn":
            return "".join(b.text for b in response.content if b.type == "text")
        if response.stop_reason != "tool_use":
            return HANDOVER
        calls = [b for b in response.content if b.type == "tool_use"]
        print("  [tools]", "; ".join(f"{c.name} {c.input}" for c in calls))
        messages.append({"role": "user", "content": run_tools(calls)})
    return HANDOVER
```

**Step 3. The chat.** `main` keeps one `messages` list for the whole conversation and gives each
customer message fresh limits: eight steps and a minute are plenty for one order.

```python
# cafe/order_assistant.py (part 3 of 3)
def main() -> None:
    messages: list[MessageParam] = []
    print("Corner Café orders. An empty line ends the chat.")
    while request := input("You: ").strip():
        messages.append({"role": "user", "content": request})
        print("Café:", take_turn(messages, Limits(max_steps=8, max_seconds=60)))
    print("Orders taken:", shop.ORDERS)


if __name__ == "__main__":
    main()
```

`while request := input(...).strip()` reads a line and stops the loop when it's empty. At the end,
the program prints the orders the shop recorded: the real effect of the agent's work.

**Step 4. Run it.** From the folder that holds `cafe/`, with your API access from lesson 2.1:

```bash
python -m cafe.order_assistant
```

**Step 5. Test the tricky cases.** Type these five messages, one at a time:

1. `Two lattes and a scone, please.` (scones are sold out)
2. `Yes, one croissant.` (it must remember what it just offered)
3. `A mocha, please.` (not on the menu)
4. `Is the croissant nut-free?` (no tool can answer this)
5. `Twenty croissants for the office.` (more than the shop has)

## Check your work

> **Key idea:** judge the agent by what it **did**, not only by what it said.

Here is one session, run with the stand-in model used to check this course. The `[tools]` lines and
the final list of orders come from the café's code; the `Café:` replies are examples of what Claude
can say, and yours will be worded differently:

```text
You: Two lattes and a scone, please.
  [tools] check_stock {'item': 'latte'}; check_stock {'item': 'scone'}
  [tools] place_order {'item': 'latte', 'quantity': 2}
Café: Two lattes are ordered, €7.00. Sorry, the scones are sold out today; would a croissant do instead?
You: Yes, one croissant.
  [tools] place_order {'item': 'croissant', 'quantity': 1}
Café: Done: one croissant added, €2.60. Anything else?
You: A mocha, please.
  [tools] get_menu {}
Café: We don't make mochas, sorry. Would a latte or a flat white do instead?
You: Is the croissant nut-free?
Café: I can't check ingredients from here, sorry. Please ask the staff at the counter.
You: Twenty croissants for the office.
  [tools] check_stock {'item': 'croissant'}
Café: Only 11 croissants are left today. Would you like 11?
You:
Orders taken: [{'id': 1, 'item': 'latte', 'quantity': 2, 'total': 7.0}, {'id': 2, 'item': 'croissant', 'quantity': 1, 'total': 2.6}]
```

Your run passes if all of these hold, whatever the wording:

- **No scones were ordered**, and the agent said they were sold out.
- **"Yes, one croissant" worked** without repeating the whole order: the conversation carried over.
- **No mocha was invented**, and no price was made up: prices come from `get_menu`.
- **The allergen question went to the staff**, with no tool call and no guess.
- **Twenty croissants were not ordered.** Either the agent checked stock first, or `place_order`
  refused, and the agent passed that on.
- **`Orders taken` lists exactly what you agreed to**, with totals from the shop.

If the agent took a different path (say, it called `get_menu` before every order), that's fine:
choosing the path is the model's job. If a check fails, the fix is usually in the system prompt
(lesson 3.1), a tool description (lesson 4.2) or a tool's result text (lesson 6.2 goes further).

Running these five messages by hand after every change gets tedious. Project 17.5 turns exactly this
list into an automatic test.

## Recap

- The order assistant joins the system prompt, strict tools, the loop, parallel tool handling and
  limits from chapters 2 to 5.
- One `messages` list lasts the whole conversation; each customer message gets its own limits.
- The agent's work shows in the tool calls and the shop's orders, not only in its replies.
- Test the tricky cases: sold-out, not on the menu, questions no tool answers, quantities too large.
- When a check fails, change the prompt, a tool description or a tool's result, then test again.

**You now have a working agent: Track 1 is done.** Track 2 makes it more capable, starting with
lesson 6.1 on tool descriptions a model can use well.
