---
slug: loop-limits
title: "Loop limits"
topic: agent-loop
kind: task
summary: "Stop an agent before it runs away: limits on steps, time and tokens, and a clear message for the customer when one is reached."
goal: "Add step, time and token limits to an agent loop, accept only finished answers, and hand over to a person when a limit is reached."
requires: [the-agent-loop, parallel-tool-calls]
youtube: _GGtFoF8KoY
youtubeLength: "2:34"
api: ["Limits", "reply.stop"]
aliases: [loop-limits-and-guardrails]
tags: [agent-loop, limits, cost, safety]
related: [the-agent-loop, agent-that-goes-in-circles, agent-costs, human-approval]
---
## Why you need it

A customer asks "Is there anything with scones?" The scones are sold out. A good run checks once and says so.
A confused one checks again, and again, hoping for a different answer. Each check is another request, and the
customer is waiting.

The model decides whether to call another tool, so the loop runs as long as the model wants. Lesson 5.1
stopped it after ten requests. This lesson adds two more limits and decides what the customer sees when one
is reached.

## Three limits

| Limit | What it catches |
|---|---|
| Steps | an agent that keeps calling tools |
| Time | slow tools, or a customer kept waiting |
| Tokens | a run that is getting expensive |

Steps are the number of requests. Time counts from the start of the run and includes the time your tools
take. Tokens are what a hosted provider bills, added up over the whole run.

No provider tells you what the numbers should be. Take them from the job. A café order needs a few steps and
several seconds, so ten steps and a minute are generous. With a slow local model, allow more time.

## The limits in code

```python
# cafe/limits.py (part 1 of 2)
import time
from dataclasses import dataclass, field
from cafe.model import Reply


@dataclass
class Limits:
    max_steps: int = 10
    max_seconds: float = 60.0
    max_tokens: int = 200_000  # read + written, summed over the whole run
    started: float = field(default_factory=time.monotonic)
    steps: int = 0
    tokens: int = 0
```

The first three fields are the limits. The other three count the run. Two methods do the work:

```python
# cafe/limits.py (part 2 of 2)
    def record(self, reply: Reply) -> None:
        self.steps += 1
        self.tokens += reply.input_tokens + reply.output_tokens

    def exceeded(self) -> str | None:
        if self.steps >= self.max_steps:
            return "step limit"
        if time.monotonic() - self.started > self.max_seconds:
            return "time limit"
        if self.tokens >= self.max_tokens:
            return "token limit"
        return None
```

`time.monotonic()` is a clock that never jumps back, so it is safe for measuring how long something took. Now
the loop runs until a limit is reached:

```python
# cafe/limited_assistant.py (part 1 of 2)
from cafe.assistant import SYSTEM
from cafe.config import get_model
from cafe.limits import Limits
from cafe.model import Message
from cafe.run_tools import run_tools
from cafe.tools import TOOLS

HANDOVER = "Sorry, I couldn't finish that. A member of staff will help you."
```

The loop checks the limits before every request:

```python
# cafe/limited_assistant.py (part 2 of 2)
def ask(request: str, limits: Limits) -> str:
    model = get_model()
    messages: list[Message] = [request]
    while (reason := limits.exceeded()) is None:
        reply = model.reply(SYSTEM, messages, TOOLS)
        limits.record(reply)
        messages.append(reply)
        if reply.stop == "answer":
            return reply.text
        if reply.stop != "tools":
            reason = f"reply {reply.stop}"
            break
        messages.append(run_tools(reply.tool_calls))
    print(f"  [stopped] {reason} after {limits.steps} steps, {limits.tokens} tokens")
    return HANDOVER
```

There is one more change from lesson 5.1. Only `"answer"` counts as a finished reply. If the reply was cut
off or refused, the customer gets a person instead of half a sentence.

## What the customer sees

When a limit stops the loop, there is no answer to show. An error message or an empty line would leave the
customer stuck. The café hands over politely and prints a line for the staff that says which limit it was.

Other programs may do something else. A research agent could return what it has found so far, and a nightly job
could try again later. Decide before it happens.

## Try it

A real model rarely runs in circles on such a simple question. This script uses a stand-in that asks for
the scone stock every time:

```python
# try_limits.py
from cafe import limited_assistant
from cafe.limits import Limits
from cafe.model import Reply, ToolCall


class Confused:
    """Stands in for a model that checks the scones again and again."""

    def reply(self, system, messages, tools, schema=None) -> Reply:
        call = ToolCall("call_1", "check_stock", {"item": "scone"})
        return Reply("", [call], "tools", 400, 20, [])


limited_assistant.get_model = Confused
print(limited_assistant.ask("Is there anything with scones?", Limits(max_steps=3)))
```

```text
  [stopped] step limit after 3 steps, 1260 tokens
Sorry, I couldn't finish that. A member of staff will help you.
```

The loop stopped after three requests. Then call `ask` with your real model and `Limits(max_seconds=0.1)`.
The first request takes longer than that, so the run ends after it.

## Limits the provider offers

Some providers can also limit or guide a run from their side. Gemini and OpenAI let you cap the length of a
single reply, and Claude requires such a cap. Claude also has
[task budgets](https://platform.claude.com/docs/en/build-with-claude/task-budgets), a beta feature that tells
the model how many tokens it has for the whole loop. Anthropic describes it as a hint, so the model may go
over.

None of these replaces your own limits. Your loop is the only place that sees the whole run.

## Common mistakes

- Having no limit at all. With a hosted model, `while True` is a bill without an upper bound.
- Treating every ending as a success. A reply that was cut off or refused isn't an answer.
- Showing the customer a technical error. Choose a clear message ahead of time.
- Setting the limits so tight that normal orders fail. Look at a few real runs first.

## Recap

- Limit the steps, the time and the tokens of every run.
- Choose the numbers from the job, not from the provider.
- Only a finished answer goes to the customer.
- When a limit stops the run, hand over clearly and record which limit it was.

Next, lesson 5.4 looks at packages that write the loop for you.
