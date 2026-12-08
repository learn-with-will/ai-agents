---
slug: loop-limits
title: "Loop limits"
topic: agent-loop
kind: task
summary: "Stop an agent before it runs away: limits on steps, time and tokens, a clear hand-over message, and task budgets in brief."
goal: "Add step, time and token limits to the café's agent loop, end every stop reason safely, and hand over to a person when a limit is hit."
requires: [the-agent-loop, parallel-tool-calls]
api: ["response.usage", "stop_reason", "task_budget"]
aliases: [loop-limits-and-guardrails]
tags: [agent-loop, limits, cost, safety]
related: [the-agent-loop, agent-that-goes-in-circles, agent-costs, human-approval]
---
## Why you need it

> **Key idea:** an agent decides how many steps to take, so **you** decide the maximum.

A customer types "Is there anything with scones?" The scones are sold out. A well-behaved agent
checks once and says so. A confused one might check again, and again, hoping for a different answer.
Each check is another request, each request costs tokens, and the customer is waiting.

Nothing in the API stops this for you. The model chooses whether to call another tool, and the loop
keeps going while it does. Lesson 5.1 already capped the loop at ten requests. This lesson turns that
one line into proper limits, and decides what the customer sees when one is hit.

## Three limits

> **Key idea:** limit **steps**, **time** and **tokens**; each catches a different problem.

| Limit | What it catches |
|---|---|
| Steps | an agent that keeps calling tools |
| Time | slow tools, or a customer kept waiting |
| Tokens | a run that is getting expensive |

**Steps** are the simplest: count the requests. **Time** is wall-clock time since the run started,
including the time your tools take. **Tokens** are what you pay for. Every reply has a `usage` field
with `input_tokens` (what you sent, the whole conversation again) and `output_tokens` (what Claude
wrote). Adding them up over the run gives its size.

None of these numbers comes from Anthropic. Pick them from what the job needs: a café order should
take a handful of steps and a few seconds, so ten steps and a minute are generous.

## The limits in code

> **Key idea:** one small object **counts** the run and says when it has gone too far.

```python
# cafe/limits.py (part 1 of 2)
import time
from dataclasses import dataclass, field
from anthropic.types import Usage


@dataclass
class Limits:
    max_steps: int = 10
    max_seconds: float = 60.0
    max_tokens: int = 200_000  # input + output, summed over the whole run
    started: float = field(default_factory=time.monotonic)
    steps: int = 0
    tokens: int = 0
```

The first three fields are the limits; the last three count the run as it goes. Two methods do the
work:

```python
# cafe/limits.py (part 2 of 2)
    def record(self, usage: Usage) -> None:
        self.steps += 1
        self.tokens += usage.input_tokens + usage.output_tokens

    def exceeded(self) -> str | None:
        if self.steps >= self.max_steps:
            return "step limit"
        if time.monotonic() - self.started > self.max_seconds:
            return "time limit"
        if self.tokens >= self.max_tokens:
            return "token limit"
        return None
```

`time.monotonic()` is a clock that only moves forward, which is what you want for measuring how long
something took. The loop now runs while no limit is exceeded, and handles every stop reason:

```python
# cafe/limited_assistant.py (part 1 of 2)
from anthropic.types import MessageParam
from cafe.assistant import SYSTEM, client
from cafe.limits import Limits
from cafe.run_tools import run_tools
from cafe.tools import TOOLS

HANDOVER = "Sorry, I couldn't finish that. A member of staff will help you."
```

It reuses the client and system prompt from lesson 5.1. Then the loop:

```python
# cafe/limited_assistant.py (part 2 of 2)
def ask(request: str, limits: Limits) -> str:
    messages: list[MessageParam] = [{"role": "user", "content": request}]
    while (reason := limits.exceeded()) is None:
        response = client.messages.create(
            model="claude-opus-5-5", max_tokens=16000,
            system=SYSTEM, tools=TOOLS, messages=messages,
        )
        limits.record(response.usage)
        messages.append({"role": "assistant", "content": response.content})
        if response.stop_reason == "end_turn":
            return "".join(b.text for b in response.content if b.type == "text")
        if response.stop_reason != "tool_use":
            print(f"  [stopped] stop_reason={response.stop_reason}")
            return HANDOVER
        calls = [b for b in response.content if b.type == "tool_use"]
        messages.append({"role": "user", "content": run_tools(calls)})
    print(f"  [stopped] {reason} after {limits.steps} steps")
    return HANDOVER
```

Two changes from lesson 5.1 matter besides the limits. Only `end_turn` counts as a finished answer
now; `max_tokens` (the reply was cut off) and `refusal` hand over to a person instead of showing the
customer half a sentence. And `run_tools` from lesson 5.2 runs the calls.

## What the customer sees

> **Key idea:** hitting a limit is a **normal** outcome, so plan the message.

When a limit stops the loop, there's no answer from Claude to show. Returning an error or an empty
string leaves the customer stuck. The café's choice is a polite hand-over to a person, plus a log
line for staff saying which limit was hit.

Other jobs choose differently. A research agent might return what it found so far; a nightly job
might retry later. What matters is choosing on purpose, before the first runaway run.

## Try it

This run uses a stand-in model that asks for `check_stock` on scones every time, the "confused
agent" from the start of the lesson. With `max_steps=3`, the loop stops after three requests:

```python
# try_limits.py
from cafe.limited_assistant import ask
from cafe.limits import Limits

print(ask("Is there anything with scones?", Limits(max_steps=3)))
```

```text
  [stopped] step limit after 3 steps
Sorry, I couldn't finish that. A member of staff will help you.
```

Against the real API, Claude would normally check once and answer, so you won't easily see a
limit hit. To try the time limit, set `max_seconds=0.1` and add `time.sleep(1)` to `check_stock`.

## Task budgets

> **Key idea:** a task budget **tells** Claude its token allowance, so it can pace itself.

Your `Limits` stop the loop from outside; Claude doesn't know they exist. Anthropic also offers
**task budgets**, a beta feature (as of December 2026) that tells the model how many tokens it has
for the whole loop. In the docs' words, "The model receives a running countdown and uses it to
prioritize work and finish gracefully as the budget is consumed."

Two facts from the same page decide how to use it. It is "a soft hint, not a hard cap": Claude may go
over it to finish an action. And the smallest budget accepted is 20,000 tokens. So a task budget
complements your own limits rather than replacing them. It suits long jobs, such as the research
agent in chapter 21, more than a short café order.

## Common mistakes

- **No limit at all.** `while True` around an agent is a bill with no ceiling. Every loop in this
  course has a step limit at least.
- **Treating every stop reason as success.** `max_tokens` means the reply was cut off, and `refusal`
  means Claude declined. Neither is an answer to show the customer as it is.
- **Showing the customer an error.** Decide what a stopped run returns: a hand-over, partial results
  or a retry.
- **Relying on a task budget as a cap.** It's advisory. Keep your own step, time and token limits.

## Recap

- Limit steps (requests), time (wall clock) and tokens (`usage.input_tokens` + `output_tokens`).
- Choose the numbers from the job; they don't come from the API.
- Only `end_turn` is a finished answer; handle `max_tokens` and `refusal` on purpose.
- When a limit stops the loop, hand over clearly and log which limit it was.
- Task budgets (beta) let Claude pace itself, but they're a hint, not a cap.

**You now know how to keep the café's agent loop on a leash.** Next, lesson 5.4 lets the SDK write the
loop for you with the Tool Runner.
