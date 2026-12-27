---
slug: agent-costs
title: "Agent costs"
topic: cost-and-speed
kind: concept
summary: "Why each step of an agent costs more than the one before, how to turn tokens into money, and why to watch the cost of a finished task."
goal: "Explain why an agent's cost grows with every step, calculate the price of a run from its tokens, and compare models by finished task."
requires: [agent-trade-offs, context-window]
youtube: QscUmPsNRbg
youtubeLength: "2:36"
api: ["cost()", "run_cost()"]
aliases: [agent-economics, cost-per-task-metric]
tags: [cost, tokens, pricing, agents]
related: [prompt-caching, cost-levers, production-monitoring, multi-agent-systems]
---
## Why you need it

After a month of chat orders, the café's bill for the model is higher than expected. Every order is "just a few requests", so where does the money go?

Lesson 1.3 gave the short answer: every step sends the whole conversation again. This lesson puts numbers on it.

## What you pay for

Hosted providers charge by the token, with one price for what the model reads and a higher one for what it writes. Reasoning counts as written. These were the standard prices on 22 December 2026, in US dollars per million tokens:

| Model | Read / written |
|---|---|
| `gemini-helium` | $1.50 / $7.50 |
| `gemini-3.5-flash-lite` | $0.30 / $2.50 |
| `gpt-6.2-sol` | $2.00 / $10.00 |
| `gpt-6-luna` | $0.10 / $0.50 |
| `claude-opus-5-6` | $4.00 / $20.00 |
| `claude-haiku-5-5` | $0.10 / $0.50 |

These prices change, and some rise for very long requests, so look at the pages before you rely on them: [Gemini](https://ai.google.dev/gemini-api/docs/pricing), [OpenAI](https://developers.openai.com/api/docs/pricing) and [Claude](https://platform.claude.com/docs/en/about-claude/pricing). Built-in tools such as web search cost extra (lesson 4.4). A model on your own computer has no price per token. You pay with your hardware, electricity and time.

Don't compare the prices across providers line by line. Each splits text into tokens in its own way, and models need different amounts of reasoning for the same job.

This module turns tokens into dollars:

```python
# cafe/costs.py
from cafe.model import Reply

# US dollars per million tokens (read, written), checked on 22 December 2026.
PRICES = {
    "gemini-helium": (1.50, 7.50), "gemini-3.5-flash-lite": (0.30, 2.50),
    "gpt-6.2-sol": (2.00, 10.00), "gpt-6-luna": (0.10, 0.50),
    "claude-opus-5-6": (4.00, 20.00), "claude-haiku-5-5": (0.10, 0.50),
    "qwen3:8b": (0.0, 0.0),  # runs on your own computer
}


def cost(model: str, tokens_read: int, tokens_written: int) -> float:
    read, written = PRICES[model]
    return (tokens_read * read + tokens_written * written) / 1_000_000


def run_cost(model: str, replies: list[Reply]) -> float:
    return sum(cost(model, r.input_tokens, r.output_tokens) for r in replies)
```

## Why the cost grows faster than the steps

The first request holds the instructions, the tools and the customer's message. The second holds all of that plus the first tool call and its result. The tenth holds everything from the first nine.

This script calculates how that adds up. The token numbers are examples that we chose to show the pattern: 3,000 tokens at the start, 500 more with each step, and 150 written per step.

```python
# try_costs.py
from cafe.costs import PRICES, cost

FIXED, PER_STEP, WRITTEN = 3_000, 500, 150  # example values, not measurements
for steps in (1, 3, 10, 30):
    read = sum(FIXED + PER_STEP * step for step in range(steps))
    dollars = {m: cost(m, read, WRITTEN * steps) for m in ("gemini-helium", "gpt-6.2-sol", "claude-opus-5-6")}
    print(f"{steps:>2} steps: {read:>7,} tokens read,", ", ".join(f"{m} ${d:.4f}" for m, d in dollars.items()))
```

```text
 1 steps:   3,000 tokens read, gemini-helium $0.0056, gpt-6.2-sol $0.0075, claude-opus-5-6 $0.0150
 3 steps:  10,500 tokens read, gemini-helium $0.0191, gpt-6.2-sol $0.0255, claude-opus-5-6 $0.0510
10 steps:  52,500 tokens read, gemini-helium $0.0900, gpt-6.2-sol $0.1200, claude-opus-5-6 $0.2400
30 steps: 307,500 tokens read, gemini-helium $0.4950, gpt-6.2-sol $0.6600, claude-opus-5-6 $1.3200
```

From 3 steps to 30, the steps grow tenfold and the cost about 26 times. Providers can reuse the part that repeats, for a much lower price, and lesson 19.2 shows how.

## The number to watch

The price of one request tells you little. What counts is the cost of a **finished task**: everything you spent on orders, divided by the orders that were completed.

A cheap model that needs twice as many steps, or fails and has to start again, can cost more per order than an expensive one. You can only find out by measuring both on your own tasks. The traces from chapter 18 hold the tokens, and the evals from chapter 17 tell you which tasks succeeded.

> **You might think:** "The model with the lowest price per token is the cheapest."
>
> **Actually:** it is if it finishes the same tasks with about as many tokens. Often it doesn't.

## Try it

Use `run_cost` on a real conversation. After `take_turn` in project 5.5, collect the replies with `[m for m in messages if isinstance(m, Reply)]` and pass them on with the name of your model. With Ollama, use the name of a hosted model to see what the same tokens would cost there. The result is a rough estimate, because the token counts differ.

## Common mistakes

- Planning the budget per request instead of per task.
- Forgetting written tokens and reasoning, which cost several times more than read ones.
- Comparing models by their price per token alone.
- Prices in the code without a date.

## Recap

- You pay for tokens read and, at a higher price, for tokens written, reasoning included.
- Each step sends the whole conversation again, so costs grow faster than the number of steps.
- Compare models by the cost of a finished task, on your own tasks.
- Keep prices in one place, with the date you checked them.

Next, lesson 19.2 makes the repeated part cheaper.
