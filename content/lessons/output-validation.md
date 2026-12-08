---
slug: output-validation
title: "Output validation"
topic: structured-data
kind: task
summary: "Valid JSON can still be wrong: check values against the café's menu and stock, retry once with the problems spelled out, then hand over to a person."
goal: "Write checks a schema can't make, send the problems back to Claude for one retry, and hand the order to a person when it is still wrong."
requires: [structured-outputs]
api: ["parsed_output", "ValidationError"]
aliases: [parsing-and-validation]
tags: [structured-outputs, validation, pydantic, retries]
related: [structured-outputs, tool-results, self-correction, human-approval]
---
## Why you need it

> **Key idea:** a schema checks the **shape** of an order, not whether it makes sense.

Lesson 7.1 guarantees that every order the reader returns has a list of lines, each with a text
`item` and a whole-number `quantity` of 1 or more. All of these orders pass that test:

- `croisant`, spelled the way the customer typed it;
- `mocha`, which the café doesn't sell;
- 400 croissants, when the customer wrote "40";
- 40 croissants, when only 12 are left.

The till would take every one of them. Catching them needs checks that know about the café: its
menu, its stock, what's reasonable. That's ordinary code, and this lesson writes it.

## Checks a schema can't make

> **Key idea:** check the **values** against what your business knows.

Each kind of check has its own source of truth:

| Check | Source of truth |
|---|---|
| The item exists | the menu |
| Enough is left | today's stock |
| The order isn't empty | common sense |

The check returns a list of problems, each written as a sentence Claude could act on, the same idea
as the tool errors in lesson 6.2. An empty list means the order can go to the till:

```python
# cafe/checked_order.py (part 1 of 2)
from anthropic.types import MessageParam
from pydantic import ValidationError
from cafe import shop
from cafe.order_model import Order
from cafe.read_order import INSTRUCTIONS, client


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

The menu message lists the real items, so Claude can see that `croisant` should be `croissant`.

## One retry

> **Key idea:** send the problems **back** to Claude once; don't loop forever.

Some problems are reading mistakes Claude can fix if you tell it what's wrong: a misspelled item, a
"40" read as "400". So the reader shows Claude its own answer, then the problems, and asks it to
reread the message. That's one extra request. If the second answer still has problems, the order
goes to a person:

```python
# cafe/checked_order.py (part 2 of 2)
def read_checked_order(message: str) -> tuple[Order | None, list[str]]:
    messages: list[MessageParam] = [{"role": "user", "content": message}]
    problems: list[str] = []
    for _ in range(2):  # the first try and one retry
        try:
            response = client.messages.parse(
                model="claude-opus-5-5", max_tokens=16000, system=INSTRUCTIONS,
                messages=messages, output_format=Order)
        except ValidationError:
            problems = ["The reply wasn't a complete, valid order."]
            continue
        order = response.parsed_output
        problems = problems_in(order) if order else ["No order came back."]
        if not problems:
            return order, []
        messages.append({"role": "assistant", "content": response.content})
        messages.append({"role": "user", "content": "That order can't go to the till: "
                         + " ".join(problems) + " Reread my message and correct it."})
    return None, problems  # still wrong after one retry: a person takes over
```

Why only one retry? Each one costs a request and makes the customer wait, and a problem that
survives a clear explanation usually isn't a reading mistake. 40 croissants when 12 are left is
what the customer asked for; no rereading changes the stock. That decision belongs to a person.

When the reply itself is broken (cut off, or a refusal), `parse()` raises `ValidationError`
(lesson 7.1), and the loop simply tries again from the original message.

## Try it

Two messages, run against the stand-in model. Its replies play Claude's part: the first time with a
typo copied from the customer, the second time with "400" for "40". The checks and the retry
messages are the café's real code:

```python
# try_checked_order.py
from cafe.checked_order import read_checked_order

print(read_checked_order("Two flat whites and a croisant for Sam"))
print(read_checked_order("40 croissants for the office please"))
```

```text
(Order(customer_name='Sam', lines=[OrderLine(item='flat white', quantity=2), OrderLine(item='croissant', quantity=1)], pickup_time=None), [])
(None, ['40 croissant is more than the 12 left.'])
```

The first order needed a retry. The message the café's code sent back was:

```text
That order can't go to the till: 'croisant' is not on the menu (latte, flat white, tea, scone, croissant). Reread my message and correct it.
```

In the second, the retry fixed "400" to "40", but 40 is still more than the 12 left, so the order
went to a person with the reason attached. Four requests in all, two per order.

> **You might think:** "If Claude makes a mistake, ask it to check its own answer."
>
> **Actually:** the retry works because your code found the problem and said exactly what it was.
> A vague "are you sure?" gives the model nothing new to go on. Lesson 12.4 returns to this.

## A person in the loop

> **Key idea:** "I couldn't do it" with a **reason** is a good result.

A rejected order isn't a failure of the system; it's the system working. The person who picks it
up gets the customer's message and the list of problems, so they can phone the office and offer 12
croissants. Compare that with a till that silently accepted 400.

Where the order goes next depends on the café: a "needs attention" list on the counter screen, an
e-mail, or the chat itself ("A member of staff will confirm your order"). Chapter 16 builds proper
approval steps for agents.

## Common mistakes

- **Trusting valid JSON.** A schema checks types and fields, not whether `croisant` exists or 400 is
  sensible. Check values in code.
- **Vague feedback.** "That's wrong, try again" doesn't help. Say what's wrong and what's allowed.
- **Retrying until it passes.** Each retry costs a request and time. Allow one, then hand over.
- **Letting the model "fix" what the customer asked for.** Too few croissants left is a business
  decision. Don't let a retry quietly change the quantity to 12.
- **Dropping the reasons.** When a person takes over, pass on the problems you found.

## Recap

- Structured outputs guarantee the shape of an answer, not that its values are right.
- Check values against your own sources of truth: menu, stock, common sense.
- Write problems as sentences, send them back with Claude's answer, and retry once.
- Hand the rest to a person, with the reasons attached.
- Retries fix reading mistakes; they can't fix a request the business can't meet.

**You now know how to turn Claude's answers into data you can trust.** Next, chapter 8 looks at
the context window: everything Claude reads on each request, and what happens as it fills up.
