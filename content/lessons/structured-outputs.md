---
slug: structured-outputs
title: "Structured outputs"
topic: structured-data
kind: task
summary: "Get Claude's answer as JSON that always matches your schema: output_config.format, messages.parse with a Pydantic model, and what schemas can't say."
goal: "Turn a customer's message into a validated Order with messages.parse, handle replies that don't parse, and choose between structured outputs and strict tools."
requires: [tool-schemas, model-requests]
api: ["messages.parse", "output_config.format", "parsed_output"]
aliases: [why-structured-output, structured-outputs-api]
tags: [structured-outputs, json-schema, pydantic, python]
related: [output-validation, tool-schemas, tool-choice, citations]
---
## Why you need it

> **Key idea:** a till can't read a **friendly** sentence; it needs data in a fixed shape.

Orders also arrive by e-mail and through the website's free-text box: "Hi, Sam here. Two flat whites
and a croissant for 8:30, please!" The café wants each one turned into a record the till can take:
a name, a list of items with quantities, a pickup time.

You could ask Claude "reply in JSON". Usually that works. But the docs list what goes wrong without
help: "Parsing errors from invalid JSON syntax", "Missing required fields", "Inconsistent data types".
One bad order at lunchtime is one too many. **Structured outputs** remove those failures.

## Constrained output

> **Key idea:** with structured outputs, Claude **can only** write JSON that fits your schema.

> **Structured outputs:** a Messages API feature that makes Claude's reply follow a JSON schema
> you send in `output_config.format`.

This isn't a stronger instruction; it changes how the reply is produced. The docs describe it as
"constrained decoding": while Claude writes, it can only produce text that keeps the JSON valid
against your schema. The promised result: "Always valid: No JSON parsing errors", with the types and
required fields you asked for.

It's the same machinery as strict tool use from lesson 4.2, applied to a different place. The docs
put the difference in one line each:

| Feature | What it controls |
|---|---|
| Structured outputs | Claude's reply: "what Claude says" |
| Strict tool use | tool inputs: "how Claude calls your functions" |

The two work together in one request. The order assistant keeps strict tools for its actions; a
reader that only turns text into data uses structured outputs.

## The Order model

> **Key idea:** describe the shape **once**, as a Pydantic model.

**Pydantic** is a Python library for describing data as classes and checking values against them.
The SDK turns a Pydantic model into the JSON schema for you:

```python
# cafe/order_model.py
from pydantic import BaseModel, Field


class OrderLine(BaseModel):
    item: str = Field(description="A menu item name, such as 'flat white'.")
    quantity: int = Field(ge=1, description="How many of this item.")


class Order(BaseModel):
    customer_name: str | None = Field(description="The name for the order, if given.")
    lines: list[OrderLine]
    pickup_time: str | None = Field(description="Pickup time as HH:MM, if given.")
```

`str | None` means "text, or nothing". Every field is required, so Claude must say `null` when the
message has no name or time, rather than leave the field out or invent one. `ge=1` means "greater
than or equal to 1".

## Reading an order

> **Key idea:** `messages.parse` sends the schema, checks the reply and gives you the **object**.

```python
# cafe/read_order.py
import anthropic
from pydantic import ValidationError
from cafe.order_model import Order

client = anthropic.Anthropic()
INSTRUCTIONS = ("Turn the customer's message into an order for Corner Café's till. "
                "Use null for anything the message doesn't say.")


def read_order(message: str) -> Order | None:
    try:
        response = client.messages.parse(
            model="claude-opus-5-5", max_tokens=16000, system=INSTRUCTIONS,
            messages=[{"role": "user", "content": message}],
            output_format=Order,
        )
    except ValidationError:  # cut off, declined, or a broken rule such as quantity >= 1
        return None
    return response.parsed_output
```

The docs call `parse()` "the recommended method": the SDK "transforms the model's schema, sends it as
`output_config.format`, validates the response, and returns the parsed model in `parsed_output`."
In a run with the stand-in model, Sam's message gave this object (Claude's values are an example):

```text
Order(customer_name='Sam', lines=[OrderLine(item='flat white', quantity=2), OrderLine(item='croissant', quantity=1)], pickup_time='08:30')
```

## Try it

Call `read_order` on a few messages, including one with no name and one with no time. Then look at
what the SDK actually sent. This is the `quantity` field from that run's request:

```json
{"type": "integer", "title": "Quantity",
 "description": "How many of this item.\n\n{minimum: 1}"}
```

`ge=1` became `{minimum: 1}` *inside the description*. That's because, as of December 2026, the API
doesn't support number limits in schemas: the docs list "Numerical constraints (such as `minimum`,
`maximum`, `multipleOf`)" and "String constraints (`minLength`, `maxLength`)" as not supported. The
SDK moves them into the description for Claude to read, and checks them itself on the way back.

That check is real. When the stand-in replied with a quantity of `0`, `parse()` raised a Pydantic
`ValidationError` ("Input should be greater than or equal to 1"). It did the same for a reply cut
off at `max_tokens` and for a refusal: in SDK 2.18, both fail to parse and raise before your code
sees a `stop_reason`. That's why `read_order` catches `ValidationError` and returns `None`.

## Without the helper

> **Key idea:** `parse()` is a helper; underneath is a plain **request** setting.

You can send the schema yourself with `messages.create`. Pass it through `transform_schema()` first,
so unsupported limits move into descriptions, and validate the reply in your own code:

```python
# cafe/raw_schema.py
from anthropic import transform_schema
from cafe.order_model import Order
from cafe.read_order import INSTRUCTIONS, client

response = client.messages.create(
    model="claude-opus-5-5", max_tokens=16000, system=INSTRUCTIONS,
    messages=[{"role": "user", "content": "Two teas for Ana, please."}],
    output_config={"format": {"type": "json_schema", "schema": transform_schema(Order)}},
)
text = "".join(b.text for b in response.content if b.type == "text")
order = Order.model_validate_json(text)  # your code still validates
```

## What schemas can't say

> **Key idea:** a schema guarantees the **shape**, not that the values are right.

Besides number and length limits, the docs list other unsupported schema features, such as recursive
schemas, `oneOf` and `not`; using one returns a 400 error. Three more facts from the same page:

- **Enum capitals aren't guaranteed.** Claude might return a value "that differs from your schema
  only in capitalization". Compare enum values case-insensitively.
- **The first request with a new schema is slower**, while its grammar compiles; compiled grammars
  are cached for 24 hours.
- **Citations don't mix with it.** Turning on citations with `output_config.format` returns a 400.

And the biggest limit of all: a valid `Order` can still say `croisant`, or 400 croissants when the
customer wrote 40. Checking values against the café's menu and stock is lesson 7.2.

## Common mistakes

- **Asking for JSON in the prompt only.** Without `output_config.format`, the shape isn't
  guaranteed. Use structured outputs where code reads the reply.
- **Optional fields left out of the model.** Make them `X | None` and required, so Claude says `null`
  instead of guessing.
- **Using `minimum` or `maxLength` in a raw schema.** They aren't supported; use `transform_schema()`
  or `parse()`, which move them into descriptions and check them for you.
- **Ignoring failures.** A cut-off reply or a refusal doesn't parse; catch `ValidationError` and
  decide what happens next.

## Recap

- Structured outputs constrain Claude's reply to your JSON schema, sent in `output_config.format`.
- `messages.parse`, given `output_format=Order`, builds the schema from a Pydantic model and returns
  `parsed_output`.
- Number and length limits aren't supported by the API; the SDK puts them in descriptions and
  validates them itself.
- Cut-off replies, refusals and broken limits raise `ValidationError` in `parse()`; handle it.
- Strict tools shape tool inputs; structured outputs shape the reply. A schema can't check meaning.

**You now know how to get answers your code can read without guessing.** Next, lesson 7.2 checks
whether those answers are actually right.
