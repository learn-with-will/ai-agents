---
slug: structured-outputs
title: "Structured outputs"
topic: structured-data
kind: task
summary: "Get a model's answer as JSON that follows your schema, describe the shape once with Pydantic, and know what a schema can't promise."
goal: "Turn a customer's message into a validated Order object with structured outputs, and handle replies that don't fit."
requires: [tool-schemas, model-adapters]
youtube: gFJLT0OcfCY
youtubeLength: "2:36"
api: ["schema=", "model_json_schema()", "model_validate_json()"]
aliases: [why-structured-output, structured-outputs-api]
tags: [structured-outputs, json-schema, pydantic, python]
related: [output-validation, tool-schemas, tool-choice, citations]
---
## Why you need it

Orders also reach the café by email: "Hi, Sam here. Two flat whites and a croissant for 8:30, please!" The till
can't read that. It needs a name, a list of items with quantities, and a time, always in the same shape.

You could write "answer in JSON" in the prompt. That works most of the time. Then one day a reply starts with
"Sure! Here's the order:", or a field is missing, and your code fails in the middle of the lunch rush.

> **Structured outputs:** a setting that makes a model's answer follow a JSON Schema that you send with the
> request.

Gemini, Ollama, OpenAI and Claude all have it. In lesson 4.2 a schema described the inputs of a tool. Here it
describes the answer itself.

## Describe the shape once

[Pydantic](https://docs.pydantic.dev/) is a Python library that describes data as classes and checks values
against them. Install it with `pip install pydantic`. This is the café's order:

```python
# cafe/order_model.py
from pydantic import BaseModel, ConfigDict, Field


class OrderLine(BaseModel):
    model_config = ConfigDict(extra="forbid")
    item: str = Field(description="A menu item name, such as 'flat white'.")
    quantity: int = Field(ge=1, description="How many of this item.")


class Order(BaseModel):
    model_config = ConfigDict(extra="forbid")
    customer_name: str | None = Field(description="The name for the order, if given.")
    lines: list[OrderLine]
    pickup_time: str | None = Field(description="Pickup time as HH:MM, if given.")
```

`str | None` means "text, or nothing". The field is still required, so the model has to write `null` when the
message has no name. That is better than a field that is sometimes missing.

`extra="forbid"` adds `"additionalProperties": false` to the schema. OpenAI's strict format needs that, and it
also needs every field to be required, which they are here.

## Sending the schema

`Order.model_json_schema()` turns the class into a JSON Schema. The `schema` argument of `model.reply` has been
waiting for this since lesson 2.6:

```python
# cafe/read_order.py
from pydantic import ValidationError
from cafe.config import get_model
from cafe.order_model import Order

INSTRUCTIONS = ("Turn the customer's message into an order for Corner Café's till. "
                "Use null for anything the message doesn't say.")


def read_order(message: str) -> Order | None:
    reply = get_model().reply(INSTRUCTIONS, [message], [], schema=Order.model_json_schema())
    if reply.stop != "answer":  # cut off or refused
        return None
    try:
        return Order.model_validate_json(reply.text)
    except ValidationError as problem:
        print(f"  [invalid] {problem.error_count()} problem(s) in: {reply.text}")
        return None
```

The adapters put the schema where each provider expects it:

| Provider | Field |
|---|---|
| Gemini | `response_format` |
| OpenAI, Ollama | `text.format` |
| Claude | `output_config.format` |

After that, `model_validate_json` checks the answer again and turns it into an `Order` object. This second check
isn't optional, as the next section shows.

## What a schema can't promise

- **Not every rule is enforced by every provider.** Claude's API doesn't accept number limits such as
  `minimum`, so Anthropic's package moves them into the description, and the model can ignore them. OpenAI and
  Gemini accept more of JSON Schema, but each has limits of its own. Pydantic checks all your rules on your side.
- **A reply can end early.** If it is cut off or refused, the JSON is incomplete or missing. On Claude's newest
  models, an answer that never fits ends with the stop reason `schema_enforcement_failed`. `read_order` returns
  `None` in all these cases.
- **The right shape can hold wrong values.** `"quantity": 400` is valid. Lesson 7.2 deals with that.

> **You might think:** "With structured outputs, I don't need to check the answer."
>
> **Actually:** you need fewer checks. The brackets and field names will be right. Whether the order makes sense
> is still your question to answer.

## Try it

```python
# try_read_order.py
from cafe.read_order import read_order

for message in ["Hi, Sam here. Two flat whites and a croissant for 8:30, please!",
                "Two teas please",
                "Do you have oat milk?"]:
    print(read_order(message))
```

With `qwen3:8b` on Ollama:

```text
customer_name='Sam' lines=[OrderLine(item='flat white', quantity=2), OrderLine(item='croissant', quantity=1)] pickup_time='8:30'
customer_name=None lines=[OrderLine(item='tea', quantity=2)] pickup_time=None
customer_name=None lines=[OrderLine(item='oat milk', quantity=1)] pickup_time=None
```

The first two are right, except that the pickup time came back as "8:30", although the schema's description asks for "HH:MM". The third is wrong: a question became an order for one oat milk. The schema only allows orders, so the model wrote one. If messages can be something other than an order, sort them first (lesson 13.2) or give the schema a way to say "this isn't an order".

Remove `schema=...` from `read_order`, run it again, and look at what comes back without it.

## Structured outputs or a tool

| You want | Use |
|---|---|
| Data from a text, for your own code | structured outputs |
| The model to do something | a tool |

An agent often needs both. The order assistant acts through tools. A program that only reads emails into the
till needs no tools at all.

## Common mistakes

- Asking for JSON only in the prompt. Send the schema as well.
- Making fields optional to be safe. Use `X | None` and keep them required, so a missing value is visible.
- Skipping the check in your own code. Providers don't enforce every rule.
- Forgetting the cases without an answer. Decide what happens when a reply is cut off or refused.

## Recap

- Structured outputs make the answer follow your JSON Schema.
- Describe the shape once with Pydantic. It produces the schema and checks the answer.
- The field for the schema differs by provider, and the adapters handle that.
- Providers enforce the structure, but not every rule, so validate the answer yourself.
- A valid shape says nothing about whether the values are right.

Next, lesson 7.2 checks the values.

Sources, checked 22 December 2026: structured outputs at
[Google](https://ai.google.dev/gemini-api/docs/structured-output),
[Ollama](https://docs.ollama.com/capabilities/structured-outputs),
[OpenAI](https://developers.openai.com/api/docs/guides/structured-outputs) and
[Anthropic](https://platform.claude.com/docs/en/build-with-claude/structured-outputs).
