---
slug: context-management
title: "Context management"
topic: context
kind: task
summary: "Shorten a long conversation safely: why cutting messages breaks it on newer models, and how to start fresh with recent turns or a summary."
goal: "Explain why editing old messages can fail, start a new conversation from recent exchanges or a summary, and choose between the two."
requires: [long-contexts, parallel-tool-calls]
api: ["last_exchanges", "summarized"]
aliases: [context-management-tactics, memory-compaction]
tags: [context, compaction, summary, python]
related: [long-contexts, context-window, long-term-memory, prompt-caching]
---
## Why you need it

The tablet at the counter runs the order assistant all day. By the evening, every request carries stock checks and
menus from the morning. That is slow, it costs money with a hosted model, and it may lower the quality (lesson 8.2).

Something has to go. The question is how to remove it without breaking the conversation.

## Why you can't just delete messages

It looks easy: `messages[-6:]` keeps the last six entries. Two things can go wrong.

The first is a tool call without its result, or a result without its call. A cut between the two leaves half of the
pair, and the provider rejects the request.

The second is newer and less obvious. The reasoning items in earlier replies belong to the exact conversation that
came before them. If you change that earlier part, the items no longer match:

| Provider | What its docs say |
|---|---|
| [Gemini](https://ai.google.dev/gemini-api/docs/thinking) | don't remove or change thought blocks |
| [OpenAI](https://developers.openai.com/api/docs/guides/keep-prefix-unchanged) | newer models drop reasoning items after a changed part |
| [Claude](https://platform.claude.com/docs/en/build-with-claude/preserved-thinking) | on newer models, the request can fail with a 400 error |

So treat a conversation as something you only add to. When it gets too long, start a new one.

## Start fresh with a short version

A new conversation can open with a short version of the old one, as plain text. There are no old reasoning items in
it and no half pairs, so it works with every provider:

```python
# cafe/fresh_start.py (part 1 of 2)
from cafe.model import Message, Model, Reply

SUMMARY = ("Summarize this conversation between a customer and Corner Café's assistant so "
           "that a colleague can take over. Keep orders with their numbers, items and "
           "totals, open questions and what the customer prefers. Leave out small talk.")


def as_text(messages: list[Message]) -> str:
    """The conversation as plain text, without the provider's own items."""
    lines: list[str] = []
    for m in messages:
        if isinstance(m, str):
            lines.append(f"Customer: {m}")
        elif isinstance(m, Reply):
            lines += [f"Assistant: {m.text}"] if m.text else []
        else:
            lines += [f"({r.call.name} {r.call.args} returned: {r.output})" for r in m]
    return "\n".join(lines)
```

That text can become the first message of a new conversation, whole or as a summary:

```python
# cafe/fresh_start.py (part 2 of 2)
def last_exchanges(messages: list[Message], keep: int) -> list[Message]:
    """A new conversation that starts with the last few exchanges as text."""
    starts = [i for i, m in enumerate(messages) if isinstance(m, str)]
    recent = messages[starts[-keep]:] if len(starts) > keep else messages
    return ["The conversation so far:\n" + as_text(recent)]


def summarized(model: Model, messages: list[Message]) -> list[Message]:
    """A new conversation that starts with a summary of the old one."""
    reply = model.reply(SUMMARY, [as_text(messages)], [])
    return ["Summary of the conversation so far:\n" + reply.text]
```

`last_exchanges` keeps the last few exchanges word for word and forgets the rest. It's quick and free.
`summarized` asks the model for a summary, which costs one more request and can keep facts from the whole
conversation.

> **Compaction:** replacing the older part of a conversation with a summary, so that the agent can continue with a
> smaller context.

Do this between two customer messages. In the middle of a turn, the agent may still need the results it just got.

## Try it

This script plays the five orders from project 5.5, shortens the conversation in both ways, and then asks the
assistant what was ordered:

```python
# try_context.py
from cafe.config import get_model
from cafe.fresh_start import last_exchanges, summarized
from cafe.limits import Limits
from cafe.model import Message, Reply
from cafe.order_assistant import take_turn

ORDERS = ["Two lattes and a scone, please.", "Yes, one croissant.", "A mocha, please.",
          "Is the croissant nut-free?", "Twenty croissants for the office."]
model, messages = get_model(), list[Message]()
for order in ORDERS:
    messages.append(order)
    take_turn(model, messages, Limits(max_seconds=120))
replies = [m for m in messages if isinstance(m, Reply)]
print("tokens read per request:", [r.input_tokens for r in replies])
for name, short in [("last 2", last_exchanges(messages, 2)), ("summary", summarized(model, messages))]:
    print(f"\n--- {name}\n{short[0]}")
    short.append("What did I order, and what did it cost?")
    print("Café:", take_turn(model, short, Limits(max_seconds=120)))
```

With `qwen3:8b`, the summary was written by the same model:

```text
  [tool] get_menu({}) -> {"latte": 3.5, "flat white": 3.4, "tea": 2.2, "scone": 2.8, "croissant": 2.6}
  [tool] check_stock({'item': 'latte'}) -> 40 latte left.
  [tool] check_stock({'item': 'scone'}) -> 0 scone left.
  [tool] check_stock({'item': 'croissant'}) -> 12 croissant left.
  [tool] place_order({'item': 'latte', 'quantity': 2}) -> {"id": 1, "item": "latte", "quantity": 2, "total": 7.0}
  [tool] place_order({'quantity': 1, 'item': 'croissant'}) -> {"id": 2, "item": "croissant", "quantity": 1, "total": 2.6}
  [tool] get_menu({}) -> {"latte": 3.5, "flat white": 3.4, "tea": 2.2, "scone": 2.8, "croissant": 2.6}
  [tool] check_stock({'item': 'croissant'}) -> 11 croissant left.
tokens read per request: [707, 961, 1133, 1293, 908, 1651, 1881, 2162, 1111, 1282, 1220, 1263, 1540]

--- last 2
The conversation so far:
Customer: Is the croissant nut-free?
Assistant: I can't check ingredients from here, sorry. Please ask the staff at the counter for information about allergens or ingredients.
Customer: Twenty croissants for the office.
(check_stock {'item': 'croissant'} returned: 11 croissant left.)
Assistant: I can only provide 11 croissants at the moment. Would you like to proceed with that quantity, or would you like to adjust your order?
  [tool] get_menu({}) -> {"latte": 3.5, "flat white": 3.4, "tea": 2.2, "scone": 2.8, "croissant": 2.6}
Café: I can only confirm the cost for the available 11 croissants at this moment. Each croissant is €2.60, so 11 would be €28.60. Would you like to proceed with that quantity, or adjust your order?

--- summary
Summary of the conversation so far:
**Summary for Colleague:**
**Existing Orders:**
- **Order 1:** 2 lattes (€7.00)
- **Order 2:** 1 croissant (€2.60)
**Total:** €9.60

**Pending Orders:**
- Customer requested **20 croissants** for the office, but only **11 available**. Assistant asked if they want to proceed with 11 or adjust.

**Open Questions:**
1. **Croissant Nut-Free Inquiry:** Customer asked if the croissant is nut-free. Assistant cannot confirm and directed them to ask staff.
2. **Mocha Substitution:** Customer asked for a mocha, which is unavailable. Assistant offered latte or flat white instead.

**Customer Preferences:**
- Substituted scone with croissant.
- No preference for additional items beyond the initial order.

**Stock Status:**
- Croissants: 11 remaining (after fulfilling pending order).
Café: Your orders are:
- 2 lattes (€7.00)
- 1 croissant (€2.60)
Total: €9.60. See you soon! ☕🥐
```

With only the last two exchanges, the assistant had no trace of the earlier orders. It didn't say so. It talked about 11 croissants that nobody had ordered. With the summary, it named both orders and the right total. Summaries aren't perfect either. This one says that the 11 croissants are what remains "after fulfilling pending order", but the 20 croissants were never ordered.

## Compaction by the provider

OpenAI and Anthropic can do this for you. You set a threshold or ask for it, and the provider writes the summary and
keeps its own reasoning items valid:

- [OpenAI compaction](https://developers.openai.com/api/docs/guides/compaction): set `compact_threshold` in
  `context_management`.
- [Claude compaction](https://platform.claude.com/docs/en/build-with-claude/compaction): on demand or at a threshold,
  both in beta in December 2026.

Claude's API can also remove
[old tool results](https://platform.claude.com/docs/en/build-with-claude/context-editing) by rules you set. These
features save you work, but they tie the conversation to one provider. Our version works with all four.

## Which one to use

| Situation | What to do |
|---|---|
| A new customer | start an empty conversation |
| A long chat where only the last part matters | keep the last exchanges |
| A long task where early facts matter | write a summary |
| Facts that must never be lost | store them outside (chapter 9) |

For the counter tablet, the first row solves most of the problem. Nobody needs the morning's orders in the afternoon,
because `shop.ORDERS` has them.

## Common mistakes

- Cutting the list at a fixed position. You may separate a tool call from its result.
- Editing old messages and leaving the replies after them in place. Newer models drop the reasoning or reject the
  request.
- Trusting a summary with exact numbers. Read totals and order numbers from your database.
- Summarizing after every message. Each summary costs a request and loses a little. Do it when a limit is near.

## Recap

- Don't delete or edit parts of a running conversation. Add to it, or start a new one.
- A new conversation can open with the last exchanges as text, or with a summary.
- Compaction means replacing older turns with a summary. Some providers offer it as a feature.
- Do it between turns, and keep exact facts in your own storage.

Next, chapter 9 looks at what an agent should remember between conversations.
