---
slug: resilience
title: "Resilience"
topic: deployment
kind: task
summary: "Keep an agent working in the lunch rush: time limits, a cap on requests, a tested backup model, and tools that are safe to run twice."
goal: "Set time limits, cap your own requests, add a backup model behind the same interface, and make the order tool safe to repeat."
requires: [a-request-that-fails, loop-limits, parallel-tool-calls]
youtube: JKwX0OA03NU
youtubeLength: "2:35"
api: ["ResilientModel", "run_once"]
aliases: [agent-resilience, concurrency-and-rate-limits]
tags: [deployment, errors, retries, fallback]
related: [a-request-that-fails, sessions-and-state, loop-limits, production-monitoring]
---
## Why you need it

Twelve customers order between 12:00 and 12:15. Each order sends several requests. In that rush, the provider answers "overloaded", the café reaches its own limit, and a lost connection makes the program repeat an order.

Lesson 2.5 showed what the errors mean and that the packages repeat some requests by themselves. This lesson is about what comes after that.

> **Resilience:** the ability to keep working, or to fail in a controlled way, when something around you breaks.

## Time limits and retries

The packages wait a long time before they give up, up to ten minutes in some cases. That suits long jobs. A customer won't wait that long for a latte. Set both values when you create the client. In the packages from OpenAI and Anthropic, for example:

```python
client = openai.OpenAI(timeout=30, max_retries=3)
```

Don't write a loop around it that tries again. The package already does, and two such loops multiply the attempts.

## Limit your own requests

If twelve agents start at the same moment, you may cause the "too many requests" error yourself. A **semaphore** lets a fixed number through and makes the others wait a moment. Choose the number from the limits of your account.

## Another model as a backup

> **Fallback:** a second choice that takes over when the first one fails.

Because all our models have the same `reply` method, a backup is just another model behind the same interface:

```python
# cafe/resilient.py (part 1 of 2)
import threading
from cafe.model import Message, Model, Reply, Schema, Tool


class ResilientModel:
    """Tries several models in turn, with a limit on requests at the same time."""

    def __init__(self, models: list[Model], at_once: int = 4):
        self.models, self.slots = models, threading.BoundedSemaphore(at_once)
```

Its `reply` method tries the models in turn:

```python
# cafe/resilient.py (part 2 of 2)
    def reply(self, system: str, messages: list[Message], tools: list[Tool],
              schema: Schema | None = None) -> Reply:
        started = any(isinstance(m, Reply) for m in messages)
        for model in self.models[:1] if started else self.models:
            try:
                with self.slots:  # the fifth request waits here for a free slot
                    reply = model.reply(system, messages, tools, schema)
            except Exception as error:
                status = getattr(error, "status_code", None)
                if status is not None and status < 500 and status != 429:
                    raise  # our own mistake, and it would fail everywhere
                print(f"  [gave up on {getattr(model, 'name', model)}] {type(error).__name__}")
                continue
            self.models = [model]  # stay with it for the rest of the conversation
            return reply
        raise RuntimeError("no model could answer")
```

- An error of our own, such as a bad request or a wrong key, is raised at once. Another provider wouldn't fix it.
- A limit, a server problem or a lost connection leads to the next model.
- Once a conversation has started, it stays with its model. The items in `raw` belong to one provider (lesson 2.6), so a conversation can't move halfway.

The backup should be a model that you have tested. Run the evals from chapter 17 on it, or your worst day becomes the first test. Some services can also switch models on their side. Read which models they choose, and whether you can tell from the reply.

If no model answers, the program raises an error. Catch it and tell the customer what to do: "Sorry, we can't take orders by chat right now. Please order at the counter."

## Orders that run twice

After a lost connection or a crash, a step may run again. For a stock check, that does no harm. For an order, the customer pays twice.

> **Idempotent:** safe to repeat. Doing it twice has the same effect as doing it once.

Every tool call has an id. If you remember the result for each id, a repeated call gets the old result and does nothing new:

```python
# cafe/once.py
import json
from pathlib import Path
from cafe.model import ToolCall
from cafe.tools import run_tool

DONE_FILE = Path("done_calls.json")  # call id -> result


def run_once(call: ToolCall) -> str:
    """Run a call, or return the saved result if it has run before."""
    done = json.loads(DONE_FILE.read_text(encoding="utf-8")) if DONE_FILE.exists() else {}
    if call.id not in done:
        done[call.id] = run_tool(call.name, call.args)
        if call.name == "place_order":  # reading twice does no harm
            DONE_FILE.write_text(json.dumps(done), encoding="utf-8")
    return done[call.id]
```

There is still a gap. If the program stops after the order and before the file is written, the order isn't remembered. In a real shop, save the order and the id together in one database transaction.

This protects against the same call running twice. If the model itself asks for a second order, that call has a new id. For that, you need the checks from lessons 16.2 and 18.2.

## Try it

The first model in this script doesn't exist, so the backup has to take over:

```python
# try_resilient.py
import openai
from cafe.config import get_model
from cafe.limits import Limits
from cafe.openai_model import OpenAIModel
from cafe.resilient import ResilientModel
from cafe.assistant import SYSTEM
from cafe.tool_loop import run_loop
from cafe.tools import TOOLS, run_tool

down = OpenAIModel("a model that is down", openai.OpenAI(
    base_url="http://localhost:9999/v1/", api_key="x", max_retries=2, timeout=20))
model = ResilientModel([down, get_model()])
print(run_loop(SYSTEM, TOOLS, run_tool, ["Two teas, please."], Limits(max_seconds=120), model))
```

With `qwen3:8b` as the backup:

```text
  [gave up on a model that is down] APIConnectionError
  [tool] check_stock({'item': 'tea'}) -> 60 tea left.
  [tool] place_order({'item': 'tea', 'quantity': 2}) -> {"id": 1, "item": "tea", "quantity": 2, "total": 4.4}
Your order of 2 teas has been confirmed. Total: 4.40€.
Remaining stock: 58 teas left.
```

The first model gave up after its own retries, and the backup took the order. The customer notices only the delay.

## Common mistakes

- A second loop of retries around the package's own, or a time limit of ten minutes in a chat.
- A backup model that nobody has tested.
- Switching the model in the middle of a conversation.
- Tools that act and aren't safe to repeat.
- No message for the customer when nothing works.

## Recap

- Set the time limit and the number of retries to suit the job.
- Limit how many requests you send at once.
- A backup model can take over at the start of a conversation, if you have tested it.
- Make tools that act safe to repeat, using the id of the call.
- When everything fails, tell the customer what to do.

Next, lesson 20.5 lets an agent continue after an interruption.

Sources, checked 22 December 2026: errors and limits at [Google](https://ai.google.dev/gemini-api/docs/api-errors), [OpenAI](https://developers.openai.com/api/docs/guides/error-codes) and [Anthropic](https://platform.claude.com/docs/en/api/errors).
