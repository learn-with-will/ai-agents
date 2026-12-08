---
slug: resilience
title: "Resilience"
topic: deployment
kind: task
summary: "Keep the café's agent working at lunchtime: timeouts, the SDK's retries, limits on requests at once, refusals with fallback, and tools safe to run twice."
goal: "Set timeouts and retries, cap the café's own concurrent requests, hand over when the API stays busy, handle refusals, and make the order tool safe to repeat."
requires: [a-request-that-fails, loop-limits, parallel-tool-calls]
api: ["max_retries", "fallbacks", "tool_use id"]
aliases: [agent-resilience, concurrency-and-rate-limits]
tags: [deployment, errors, retries, rate-limits]
related: [a-request-that-fails, sessions-and-state, loop-limits, production-monitoring]
---
## Why you need it

> **Key idea:** at **lunchtime**, everything that can go wrong goes wrong at once.

Twelve customers order by chat between 12:00 and 12:15. Each order runs the agent loop, several
requests each. Somewhere in that rush, the API answers "overloaded"; the café hits its own
rate limit; one request comes back as a refusal; and a network hiccup makes the code send a
`place_order` call twice.

Lesson 2.5 showed what each error means and that the SDK already retries some of them. This lesson
goes further: what an agent does when the retries run out, how to avoid causing rate limits
yourself, what to do with a refusal, and how to make sure a repeated step doesn't order twice.

## Timeouts and retries

> **Key idea:** tune the SDK's **own** retries and timeout; don't write another retry loop around them.

The errors page sums up the SDK's behaviour: "By default, the SDK retries a failed request up to two
times (three attempts in all)." It retries "connection errors, timeouts, and the statuses 408, 409,
429, and 500 and above", waiting as long as a `retry-after` header says, or otherwise backing off
"from 0.5 to 8 seconds".

The **timeout** is how long the SDK waits for one answer before giving up. In `anthropic` 2.18 the
default is 600 seconds, ten minutes, sized for long requests. A customer won't wait ten minutes for
a latte, so the café's chat client sets both:

```python
# cafe/resilient.py (part 1 of 2)
import threading
import anthropic
from anthropic.types import Message, MessageParam
from cafe.prompts import SYSTEM_PROMPT
from cafe.tools import TOOLS

client = anthropic.Anthropic(max_retries=4, timeout=60.0)
LUNCH_RUSH = threading.BoundedSemaphore(4)  # at most 4 requests from this app at once
BUSY = "Sorry, we can't take orders by chat right now. Please order at the counter."
```

Four retries instead of two give a busy API more time to recover. A 60-second timeout stops one
stuck request from holding a customer forever. (For long jobs, the errors page recommends streaming
instead of a long timeout; lesson 19.5 covers streaming.)

## When retries run out

> **Key idea:** after the last retry, the agent must **hand over**, not crash.

```python
# cafe/resilient.py (part 2 of 2)
def reply(messages: list[MessageParam]) -> Message | None:
    try:
        with LUNCH_RUSH:
            return client.messages.create(
                model="claude-opus-5-5", max_tokens=16000,
                system=SYSTEM_PROMPT, tools=TOOLS, messages=messages)
    except (anthropic.RateLimitError, anthropic.InternalServerError,
            anthropic.APIConnectionError) as error:
        print(f"  [gave up] {type(error).__name__} after the SDK's retries")
        return None  # the caller hands over to staff with BUSY
```

The `except` only sees an error after the SDK has used up its retries. `InternalServerError` covers
500 and above, including `OverloadedError` (529); `APIConnectionError` covers network failures and
timeouts. Errors that retrying can't fix (a 400 for a bad request, a 401 for a bad key) aren't caught
here: they mean a bug to fix, so they should fail loudly in testing.

## Requests at once

> **Key idea:** don't send more requests at once than your limits allow; **queue** the rest.

Rate limits are counted per organization, in "requests per minute (RPM), input tokens per minute
(ITPM), and output tokens per minute (OTPM)". The rate limits page explains that the API uses a
**token bucket**: "your capacity is continuously replenished up to your maximum limit, rather than
being reset at fixed intervals." Twelve agents all firing at 12:00 can empty the bucket in seconds.

`LUNCH_RUSH` is a **semaphore**: a counter that lets at most four threads into the `with` block at
once. The fifth customer's request waits a moment for a free slot instead of joining a burst that
would earn 429s. Four is the café's choice, not a number from Anthropic: pick yours from the limits
shown on the Console's rate limits page and how many requests one order takes.

## Refusals

> **Key idea:** a refusal is a **normal** reply, so `try`/`except` never sees it.

The refusals page: "you receive a normal response, not an error, with `stop_reason: "refusal"`". Its
`stop_details.category` names the policy area, and `content` is empty. The limited loop from lesson
5.3 already treats any stop reason except `end_turn` and `tool_use` as a hand-over. A café order
shouldn't be refused, but a false positive is possible, and the docs suggest a remedy: "You can
usually still get an answer by sending the same request to another Claude model."

On the Claude API, **server-side fallback** does that inside one request (beta as of December 2026):

```python
# cafe/fallback.py
import anthropic

client = anthropic.Anthropic()

response = client.beta.messages.create(
    model="claude-opus-5-5", max_tokens=16000,
    messages=[{"role": "user", "content": "Write today's specials board."}],
    fallbacks="default", betas=["server-side-fallback-2026-07-01"],
)
fallback_ran = any(i.type == "fallback_message" for i in response.usage.iterations or [])
print(response.model, response.stop_reason, "fallback ran:", fallback_ran)
```

With `fallbacks="default"`, when the model declines, the API reruns the request on a model Anthropic
recommends for that refusal category, and the top-level `model` field says which model answered.
Two exceptions from the docs: Claude Haiku 5.5 has no server-side fallback, and a
`reasoning_extraction` refusal needs a changed prompt, not another model. This snippet is
type-checked only.

## Tools safe to run twice

> **Key idea:** a repeated `place_order` must not order **twice**.

Retries repeat *requests*, and lesson 20.5 will repeat *steps* after a crash. If a step that already
placed an order runs again, the customer pays twice. The fix is to make the order tool
**idempotent**: running it twice has the same effect as running it once.

Every `tool_use` block has a unique `id`. Use it as the order's key and remember the result:

```python
# cafe/idempotent.py
import json
import pathlib
from anthropic.types import ToolUseBlock
from cafe import shop
from cafe.tools import run_tool

DONE_FILE = pathlib.Path("done_calls.json")  # tool_use id -> result


def run_tool_once(call: ToolUseBlock) -> str:
    done = json.loads(DONE_FILE.read_text()) if DONE_FILE.exists() else {}
    if call.id in done:  # the same call again, after a retry or a restart
        return done[call.id]
    result = run_tool(call.name, call.input)
    if call.name == "place_order":
        done[call.id] = result
        DONE_FILE.write_text(json.dumps(done))
    return result


def orders_placed() -> str:
    return json.dumps([(o["item"], o["quantity"]) for o in shop.ORDERS])
```

Read-only tools like `check_stock` are already safe to repeat, so only orders are recorded. One gap
remains in this small version: a crash *between* placing the order and writing the file. In a real
shop, save the key and the order in the same database transaction, so either both exist or neither does.

## Try it

This was checked with the course's stand-in model, which answers from a script instead of the API.
The script answered `reply` with "overloaded" twice and then a reply, then "overloaded" five times,
then a refusal. After that, the same `place_order` call ran twice. The output:

```text
busy twice: 3 attempts, 1.2 s -> Two lattes coming up!
  [gave up] OverloadedError after the SDK's retries
busy five times: 5 attempts, 7.2 s -> Sorry, we can't take orders by chat right now. Please order at the counter.
refusal: 1 attempts, 0.0 s -> refusal: hand over to staff
{"id": 1, "item": "latte", "quantity": 2, "total": 7.0}
{"id": 1, "item": "latte", "quantity": 2, "total": 7.0}
orders in the shop: [["latte", 2]]
```

The SDK's backoff is real here: two retries took about a second, four took about seven, and your
timings will differ a little. The refusal wasn't retried, because it isn't an error. And the second
`place_order` returned the first order instead of placing another.

## Common mistakes

- **Wrapping the SDK in your own retry loop.** It already retries; a second loop multiplies attempts.
  Change `max_retries` instead.
- **Catching every exception.** A 400 or 401 is a bug, not a busy moment; let it fail where you'll see it.
- **Letting every request fire at once.** Bursts earn 429s; cap concurrent requests and let the rest wait.
- **Treating a refusal as an error.** It arrives as a normal reply; check `stop_reason`.
- **Tools with effects that aren't idempotent.** Key each order by its `tool_use` id.

## Recap

- The SDK retries connection errors, timeouts, 408, 409, 429 and 5xx; set `max_retries` and `timeout`
  to suit the job.
- When the retries run out, hand over to a person instead of crashing.
- Rate limits refill continuously; a semaphore keeps your own bursts under them.
- Refusals are normal replies; server-side fallback (beta) can rerun them on another model.
- Make tools with side effects idempotent, keyed by the `tool_use` id.

**You now know how to keep the café's agents working when things fail.** Next, lesson 20.5 saves an
agent's progress, so it can carry on after a crash or a long wait.
