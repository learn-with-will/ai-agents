---
slug: agent-costs
title: "Agent costs"
topic: cost-and-speed
kind: concept
summary: "Why each step of an agent costs more than the last, how to price a run from its usage, and why the number to watch is cost per finished task."
goal: "Explain why an agent's input grows with every step, price a run from its usage with the current per-token prices, and judge costs per finished task."
requires: [agent-trade-offs, context-window]
api: ["usage.input_tokens", "usage.output_tokens"]
aliases: [agent-economics, cost-per-task-metric]
tags: [cost, tokens, pricing, agents]
related: [prompt-caching, cost-levers, production-monitoring, multi-agent-systems]
---
## Why you need it

> **Key idea:** an agent's bill grows **faster** than its number of steps.

After a month of chat orders, the café's API bill is higher than the owner expected. Each order is
only "a few model calls". So where does the money go?

Lesson 1.3 named the reason in one line: every step resends the whole conversation. This lesson
makes it concrete. You'll price a run from its token counts, see how the total grows with the
number of steps, and learn which number to watch instead of "cost per request".

## What you pay for

> **Key idea:** you pay per **token**, at different prices for input and output.

Every reply's `usage` field says what the request used: `input_tokens` (what you sent) and
`output_tokens` (what Claude wrote, thinking included). Anthropic's pricing page, as of December
2026, in US dollars per million tokens:

| Model | Input / output |
|---|---|
| Claude Opus 5.5 | $4 / $20 |
| Claude Sonnet 5.5 | $2 / $10 |
| Claude Haiku 5.5 | $0.10 / $0.50 |

The Haiku price is for prompts up to 100,000 tokens; longer prompts cost more. Output costs five
times as much as input on all three. Two more lines matter for agents: cache reads and writes, in
lesson 19.2, and the batch discount, in lesson 19.4. Prices change, so check the pricing page before
you rely on them.

A small module turns usage into dollars:

```python
# cafe/costs.py
from anthropic.types import Usage

# US dollars per million tokens: input, 5-minute cache write, cache read, output.
# From Anthropic's pricing page as of 2026-12-08; check it before you rely on them.
PRICES = {
    "claude-opus-5-5": (4.00, 5.00, 0.20, 20.00),
    "claude-sonnet-5-5": (2.00, 2.50, 0.10, 10.00),
    "claude-haiku-5-5": (0.10, 0.125, 0.01, 0.50),  # prompts up to 100,000 tokens
}


def cost(usage: Usage, model: str) -> float:
    base, write, read, out = PRICES[model]
    return (usage.input_tokens * base
            + (usage.cache_creation_input_tokens or 0) * write
            + (usage.cache_read_input_tokens or 0) * read
            + usage.output_tokens * out) / 1_000_000


def task_cost(usages: list[Usage], model: str) -> float:
    return sum(cost(u, model) for u in usages)
```

## Why input grows

> **Key idea:** step *n* sends everything from steps 1 to *n* **again**.

The model keeps nothing between requests (lesson 2.3), so each step of the loop sends the system
prompt, the tool definitions, the customer's message, and every tool call and result so far. The
first request is the smallest; each later one carries all of the earlier ones.

Here is that growth, priced with `cafe/costs.py`. The token numbers are **example values** chosen
to make the shape visible, not measurements: 3,000 tokens of system prompt and tools, 500 more per
step for a tool call and its result, 150 tokens written per step.

```python
# try_costs.py
from anthropic.types import Usage
from cafe.costs import task_cost

FIXED, PER_STEP, OUT = 3_000, 500, 150  # example values, not measurements


def run(steps: int) -> list[Usage]:
    return [Usage(input_tokens=FIXED + PER_STEP * i, output_tokens=OUT) for i in range(steps)]


for steps in (1, 3, 10, 30):
    usages = run(steps)
    sent = sum(u.input_tokens for u in usages)
    print(f"{steps:>2} steps: {sent:>7,} input tokens sent, "
          f"${task_cost(usages, 'claude-opus-5-5'):.4f} on Opus 5.5, "
          f"${task_cost(usages, 'claude-haiku-5-5'):.4f} on Haiku 5.5")
```

```text
 1 steps:   3,000 input tokens sent, $0.0150 on Opus 5.5, $0.0004 on Haiku 5.5
 3 steps:  10,500 input tokens sent, $0.0510 on Opus 5.5, $0.0013 on Haiku 5.5
10 steps:  52,500 input tokens sent, $0.2400 on Opus 5.5, $0.0060 on Haiku 5.5
30 steps: 307,500 input tokens sent, $1.3200 on Opus 5.5, $0.0330 on Haiku 5.5
```

Ten times the steps (3 to 30) cost about 26 times as much. Anthropic's cost guide describes the same
shape: "A 40-turn task sends its first turn 40 times, so task cost grows with roughly the square of
turn count." Lesson 19.2's caching doesn't stop the resending, but makes each resend much cheaper.

## Cost per finished task

> **Key idea:** you pay for **finished** tasks, so measure cost per finished task.

Cost per request misleads. A cheap model that needs twice the steps, or fails and gets retried, can
cost more per finished order than a dearer one that gets it right first time. The guide says it
plainly: "Compare models on cost per completed task, not per token, because you pay for completed
tasks."

So the café's number is: total spend on the order assistant, divided by the orders it actually
completed (not handed over). The usage on every reply, or the token counts on the SDK's spans
(lesson 18.1), give the spend; the hand-over rate (lesson 18.3) gives the completions.

> **You might think:** "The cheapest model per token is the cheapest choice."
>
> **Actually:** the guide reports that a more capable model "can finish a task with less work, which
> can offset much of the per-token premium". Compare on your own tasks, per finished task.

## Common mistakes

- **Budgeting per request.** A request is not a task; the later steps of a run cost more than the
  first. Price whole runs.
- **Forgetting output tokens.** Output costs five times as much as input on these models, and
  thinking counts as output.
- **Comparing models per token.** Compare cost per finished task, including retries and hand-overs.
- **Hard-coding prices without a date.** Prices change; keep them in one place with the date you
  checked them.

## Recap

- Every reply's `usage` gives the input and output tokens you pay for.
- As of December 2026: Opus 5.5 $4/$20, Sonnet 5.5 $2/$10, Haiku 5.5 $0.10/$0.50 per million.
- Each step resends the whole conversation, so a run's cost grows faster than its step count.
- Measure cost per finished task, not per request or per token.
- Caching (19.2), cheaper levers (19.3) and batches (19.4) bring the bill down.

**You now know where an agent's money goes.** Next, lesson 19.2 makes every resend cheaper with prompt
caching.
