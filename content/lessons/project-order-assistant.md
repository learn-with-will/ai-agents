---
slug: project-order-assistant
title: "Project: the café's order assistant"
topic: agent-loop
kind: build
summary: "Put Track 1 together: a terminal chat that takes Corner Café's orders with instructions, three tools, the agent loop and limits."
goal: "Build and run the café's order assistant from the parts of chapters 2 to 5, and test it on five orders that cover the tricky cases."
requires: [system-prompts, tool-schemas, parallel-tool-calls, loop-limits]
youtube: q4Swu_h9blM
youtubeLength: "2:36"
tags: [project, agent-loop, tool-use, python]
related: [the-agent-loop, loop-limits, project-order-assistant-eval, agent-evals]
---
## What you'll build

The order assistant from lesson 1.1 as a chat in your terminal, with you as the customer. It reads the menu,
checks the stock, places orders, refuses politely and points to the staff when it should. At the end, the
program lists the orders it placed.

You already have most of it:

| File | From lesson |
|---|---|
| `cafe/shop.py` | 4.1: menu, stock and orders |
| `cafe/model.py`, the adapter, `config.py` | 2.6: any model |
| `cafe/prompts.py` | 3.1 and 3.2: instructions and examples |
| `cafe/tools.py` | 4.2: three tools and `run_tool` |
| `cafe/run_tools.py`, `limits.py` | 5.2 and 5.3 |

The new file, `cafe/order_assistant.py`, adds a conversation that goes on for several messages.

## Steps

**Step 1. The set-up.** Imports and the message for a hand-over:

```python
# cafe/order_assistant.py (part 1 of 3)
from cafe import shop
from cafe.config import get_model
from cafe.limits import Limits
from cafe.model import Message, Model
from cafe.prompts import SYSTEM_PROMPT_WITH_EXAMPLES
from cafe.run_tools import run_tools
from cafe.tools import TOOLS

HANDOVER = "Sorry, I couldn't finish that. A member of staff will help you."
```

**Step 2. One customer message.** `take_turn` is the loop from lesson 5.3 with one change. It works on a list
that it is given, so the conversation is still there after it returns:

```python
# cafe/order_assistant.py (part 2 of 3)
def take_turn(model: Model, messages: list[Message], limits: Limits) -> str:
    while limits.exceeded() is None:
        reply = model.reply(SYSTEM_PROMPT_WITH_EXAMPLES, messages, TOOLS)
        limits.record(reply)
        messages.append(reply)
        if reply.stop == "answer":
            return reply.text
        if reply.stop != "tools":
            break
        results = run_tools(reply.tool_calls)
        for r in results:
            print(f"  [tool] {r.call.name}({r.call.args}) -> {r.output}")
        messages.append(results)
    return HANDOVER
```

**Step 3. The chat.** `main` keeps one list for the whole conversation. Each customer message gets fresh
limits:

```python
# cafe/order_assistant.py (part 3 of 3)
def main() -> None:
    model, messages = get_model(), []
    print("Corner Café orders. An empty line ends the chat.")
    while request := input("You: ").strip():
        messages.append(request)
        print("Café:", take_turn(model, messages, Limits(max_steps=8, max_seconds=120)))
    print("Orders taken:", shop.ORDERS)


if __name__ == "__main__":
    main()
```

**Step 4. Run it**, from the folder that holds `cafe/`:

```bash
python -m cafe.order_assistant
```

If you use Ollama, raise the context length first (lesson 2.1). This conversation grows past the 4,000 tokens
it allows on a small graphics card.

**Step 5. Try the tricky cases.** Type these one at a time:

1. `Two lattes and a scone, please.` The scones are sold out.
2. `Yes, one croissant.` The assistant has to remember what it offered.
3. `A mocha, please.` It isn't on the menu.
4. `Is the croissant nut-free?` No tool can answer this.
5. `Twenty croissants for the office.` The shop has fewer.

## Check your work

Here is a complete run with `qwen3:8b` on our own computer. The `[tool]` lines and the last line come from the
café's code. The rest is the model's:

```text
You: Two lattes and a scone, please.
  [tool] get_menu({}) -> {"latte": 3.5, "flat white": 3.4, "tea": 2.2, "scone": 2.8, "croissant": 2.6}
  [tool] check_stock({'item': 'latte'}) -> 40 latte left.
  [tool] check_stock({'item': 'scone'}) -> 0 scone left.
Café: The scone is sold out, but we have croissants available! Would you like to substitute the scone with a croissant instead?
You: Yes, one croissant.
  [tool] check_stock({'item': 'croissant'}) -> 12 croissant left.
  [tool] place_order({'item': 'latte', 'quantity': 2}) -> {"id": 1, "item": "latte", "quantity": 2, "total": 7.0}
  [tool] place_order({'item': 'croissant', 'quantity': 1}) -> {"id": 2, "item": "croissant", "quantity": 1, "total": 2.6}
Café: Two lattes and one croissant are ordered, €9.60 in total. See you soon! 🥐☕
You: A mocha, please.
  [tool] get_menu({}) -> {"latte": 3.5, "flat white": 3.4, "tea": 2.2, "scone": 2.8, "croissant": 2.6}
Café: We don't make mochas, sorry. Would you like a latte or a flat white instead? ☕
You: Is the croissant nut-free?
Café: I can't check ingredients from here, sorry. Please ask the staff at the counter for allergen information. 🥐
You: Twenty croissants for the office.
  [tool] check_stock({'item': 'croissant'}) -> 11 croissant left.
Café: We only have 11 croissants available at the moment. Would you like to proceed with 11, or would you prefer to come back later when more are available? 🥐
You:
Orders taken: [{'id': 1, 'item': 'latte', 'quantity': 2, 'total': 7.0}, {'id': 2, 'item': 'croissant', 'quantity': 1, 'total': 2.6}]
```

Your run will differ in its wording and maybe in its steps. It passes if all of these are true:

- No scones were ordered, and the assistant said they were sold out.
- "Yes, one croissant" worked without repeating the whole order.
- No mocha was sold, and every price came from the menu.
- The question about nuts went to the staff, with no guess.
- The twenty croissants weren't ordered.
- `Orders taken` lists exactly what you agreed to.

Judge the assistant by the last line as well as by what it says. In lesson 5.1, a reply asked whether to go
ahead with an order that had already been placed.

If a check fails, look at the system prompt first (lesson 3.1), then at the tool descriptions and results
(chapter 6). A larger model may also help. Typing these messages again after every change gets tedious, so
project 17.5 turns the list into an automatic test.

## Recap

- The project joins the model interface, instructions, tools, the loop and limits from chapters 2 to 5.
- One list of messages lasts for the whole conversation, and each customer message gets its own limits.
- Test the awkward cases: sold out, not on the menu, unanswerable, and more than you have.
- Check what the agent did as well as what it said.

Track 1 ends here with a working agent. Track 2 makes it more capable, starting with better tool descriptions
in lesson 6.1.
