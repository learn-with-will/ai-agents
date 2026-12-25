---
slug: output-validation
title: "Output validation"
topic: structured-data
kind: task
summary: "Valid JSON can still be wrong: check values against the café's menu and stock, retry once with the problems named, then ask a person."
goal: "Write checks a schema can't make, send the problems back to the model for one retry, and hand over to a person when it is still wrong."
requires: [structured-outputs]
youtube: 2GnVgAazYMA
youtubeLength: "2:41"
api: ["model_validate_json()", "ValidationError"]
aliases: [parsing-and-validation]
tags: [structured-outputs, validation, pydantic, retries]
related: [structured-outputs, tool-results, self-correction, human-approval]
---
## Why you need it

Lesson 7.1 returns orders in the right shape. All of these have the right shape:

- one `croisant`, spelled the way the customer typed it;
- one `mocha`, which the café doesn't sell;
- 400 croissants, when the customer wrote 40;
- 40 croissants, when 12 are left.

The till would accept every one of them. To catch them, you need checks that know the café: its menu, its stock
and what is reasonable. That is ordinary code.

## Checks a schema can't make

| Check | Where the truth is |
|---|---|
| The item exists | the menu |
| Enough is left | today's stock |
| There is something in the order | common sense |

`problems_in` returns a list of problems, each written as a sentence the model can use. An empty list means the
order can go to the till:

```python
# cafe/checked_order.py (part 1 of 2)
from pydantic import ValidationError
from cafe import shop
from cafe.config import get_model
from cafe.model import Message
from cafe.order_model import Order
from cafe.read_order import INSTRUCTIONS


def problems_in(order: Order) -> list[str]:
    if not order.lines:
        return ["The order has no items."]
    problems = []
    for line in order.lines:
        item = line.item.lower()
        if item not in shop.MENU:
            problems.append(f"'{line.item}' is not on the menu ({', '.join(shop.MENU)}).")
        elif line.quantity > shop.STOCK[item]:
            problems.append(f"{line.quantity} {item} is more than the {shop.STOCK[item]} left.")
    return problems
```

The message about the menu lists the real items, so the model can see that `croisant` should be `croissant`.

## One retry

Some problems are reading mistakes, and the model can fix them if you say what is wrong. So the program shows it
the problems and asks once more. If the second answer has problems too, a person takes over:

```python
# cafe/checked_order.py (part 2 of 2)
def read_checked_order(message: str) -> tuple[Order | None, list[str]]:
    model, messages = get_model(), list[Message]([message])
    problems: list[str] = []
    for _ in range(2):  # the first try and one retry
        reply = model.reply(INSTRUCTIONS, messages, [], schema=Order.model_json_schema())
        try:
            order = Order.model_validate_json(reply.text)
            problems = problems_in(order)
        except ValidationError:
            order, problems = None, ["The reply wasn't a complete, valid order."]
        if order and not problems:
            return order, []
        print("  [problems]", *problems)
        messages += [reply, "That order can't go to the till: " + " ".join(problems)
                     + " Reread my first message and correct the order."]
    return None, problems  # still wrong after one retry: a person takes over
```

Why only once? Each retry costs a request and time. A problem that survives a clear explanation usually isn't a
reading mistake. Forty croissants is what the customer asked for, and no second look changes the stock.

## Try it

```python
# try_checked_order.py
from cafe.checked_order import read_checked_order

print(read_checked_order("Two flat whites and a croisant for Sam"))
print(read_checked_order("40 croissants for the office please"))
```

With `qwen3:8b`, the lines that start with `[problems]` show what the first answer got wrong:

```text
  [problems] 'croisant' is not on the menu (latte, flat white, tea, scone, croissant).
(Order(customer_name='Sam', lines=[OrderLine(item='flat white', quantity=2), OrderLine(item='croissant', quantity=1)], pickup_time=None), [])
  [problems] 'croissants' is not on the menu (latte, flat white, tea, scone, croissant).
  [problems] 40 croissant is more than the 12 left.
(None, ['40 croissant is more than the 12 left.'])
```

The model copied "croisant" from the message. After the check named the problem and listed the menu, the second answer was right. The big order also had a wrong name at first, "croissants". With the name fixed, only the stock was still a problem, and no better answer can solve that. So the code gives back `None` and the reason, for a member of staff.

> **You might think:** "I can ask the model to check its own answer."
>
> **Actually:** the retry works because your code found the problem and named it. "Are you sure?" gives the model
> nothing new. Lesson 12.4 returns to this.

## Handing over to a person

An order that the program rejects isn't a failure of the program. The person who picks it up gets the customer's
message and the list of problems, and can call the office and offer 12 croissants. A till that quietly accepted
400 would be much worse.

Where such orders go depends on the café: a list on the counter screen, an email, or a message to the customer
that somebody will confirm the order. Chapter 16 builds approval steps for agents.

## Common mistakes

- Trusting valid JSON. Check the values against what your business knows.
- Vague feedback. Say what is wrong and what is allowed.
- Retrying until it passes. Allow one retry, then hand over.
- Letting the model change what the customer wanted. If there are too few croissants, it may lower the quantity
  just to pass the check. Compare the corrected order with the message, or ask the customer.
- Losing the reasons. Give the person the problems you found.

## Recap

- A schema checks the shape. Your code checks the values.
- Compare them with your own sources of truth, such as the menu and the stock.
- Describe each problem in a sentence, send them back once, and then hand over to a person.
- A retry can fix a reading mistake, but not a request the café can't meet.

Next, chapter 8 looks at everything the model reads on each request, and what happens when it gets too much.

Sources, checked 22 December 2026: [Pydantic models](https://docs.pydantic.dev/latest/concepts/models/); what
structured outputs guarantee, at
[OpenAI](https://developers.openai.com/api/docs/guides/structured-outputs) and
[Google](https://ai.google.dev/gemini-api/docs/structured-output).
