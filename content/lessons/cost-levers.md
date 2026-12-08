---
slug: cost-levers
title: "Cost levers"
topic: cost-and-speed
kind: concept
summary: "The ways to make an agent cheaper, in the order Anthropic recommends: free wins first, then trade-offs like effort and model choice, measured per finished task."
goal: "Order the cost levers from free wins to trade-offs, pick the right one for a café job, and know why each change must be measured on your own tasks."
requires: [agent-costs, prompt-caching]
aliases: [cost-reduction-levers, model-cascades-and-routing]
tags: [cost, effort, models, routing]
related: [prompt-caching, batch-processing, routing, multi-agent-systems]
---
## Why you need it

> **Key idea:** there are many ways to cut the bill; the **order** you try them in matters.

Caching made each step of the order assistant cheaper (lesson 19.2). The owner wants more: "Can't
we just use the cheapest model?" Maybe. But some levers cost nothing in quality and others trade
quality for money, and trying the trade-offs first means giving up quality you didn't have to.

Anthropic's guide *Optimizing for cost and intelligence* (as of December 2026) sorts the levers into
two groups. This lesson follows its order, applied to the café.

## Free wins first

> **Key idea:** some levers lower the bill **without** lowering quality.

The guide's first group: "Prompt caching, token hygiene, batch processing, and a prompt audit against
your current model all lower what you pay without lowering output quality."

| Lever | At the café |
|---|---|
| Prompt caching | lesson 19.2, on every step |
| Fewer input tokens | shorter tool results (6.2), fewer tool definitions |
| Batches | overnight jobs (19.4) |
| Prompt audit | remove instructions written for older models |

**Fewer input tokens** means cutting what never influences the answer. The guide's examples include
tool search, which loads tool definitions only when needed: "Every tool definition attached to a
request is input on every turn, and a few MCP servers add up to hundreds of them." For the café's
three tools that's irrelevant; for an agent with a large MCP catalogue it isn't.

Even free levers need checking. The guide notes that context editing, one of the token-trimming
levers, "cost more than it saved on the short run measured in this section". Judge each change by its
net effect.

## Trade-offs: effort

> **Key idea:** lower **effort** is the first lever that trades quality for cost.

Effort (lesson 2.4) controls how much Claude thinks. The guide: "Sweep effort on your own workload
before you add a second model. Lower effort costs less and is often faster, and how much accuracy it
gives up depends on the task."

Its own measurements on a coding benchmark show the shape, for Claude Opus 5.5:

| Effort | Tasks solved, cost per task |
|---|---|
| `low` | 87.4%, $0.11 |
| `medium` (default) | 92.8%, $0.21 |
| `high` | 95.3%, $0.29 |

These are Anthropic's numbers on one benchmark subset, not the café's. What carries over is the
method: try your workload at a lower setting, and keep it only if your own checks still pass.

A related pattern works when you can check outputs automatically: run at low effort and retry only
the failures at high. In the guide's tests that was "about 40% lower cost than everything at `high`,
at the same pass rate". The café's order validation (lesson 7.2) is such a check.

## Trade-offs: the model

> **Key idea:** a cheaper model per token is not always cheaper per **task**.

For high-volume work whose outputs you can check, the guide says "Try Claude Haiku 5.5 first". That
fits the café's routing step (lesson 13.2), which sorts each website message into a few labels and
is checked by code. It also fits the review summaries in lesson 19.4.

For the order assistant itself, the guide's advice for most agent workloads is the opposite starting
point: "start with Claude Opus 5.5 at its default effort (`medium`)". The reason is lesson 19.1's:
"A more capable model can finish a task with less work, which can offset much of the per-token
premium." Compare per finished task.

> **You might think:** "Route every easy step to a small model and the hard ones to a big one."
>
> **Actually:** the guide says to tune one model first, and to "Build a pairing only if it beats the
> single model's whole curve of score against spend." In its measurements, splitting work across
> models came out ahead only in some situations, such as work larger than one context window.

## Trade-offs: caps and budgets

> **Key idea:** limits don't make runs cheaper, but they stop the **expensive** ones.

A few runs that go wrong can cost more than all the ordinary ones. Lesson 5.3's step and token limits
cap a single run. On the account side, a spend limit on the workspace (lesson 2.1) caps everything.
For runs cut off by `max_tokens`, the guide found that raising the cap to 64,000 did not raise cost
per solved task in its tests (only 7 of about 18,000 turns were longer).

## Measuring a change

> **Key idea:** a lever counts only if your **checks** still pass and the cost per task falls.

Each lever changes quality, cost or both, and the guide stresses that its results are "directional,
not guarantees, so measure on your own workload". For the café that means:

1. Pick a fixed set of test conversations (chapter 17 builds one).
2. Run them before and after the change, with the same limits.
3. Compare the pass rate and the cost per finished task (lesson 19.1's `task_cost`).
4. Keep the change only if quality holds and cost per task drops.

## Common mistakes

- **Starting with the cheapest model.** Try the free wins first; then compare models per finished
  task, not per token.
- **Building a model cascade before tuning one model.** Sweep effort on the model you use first.
- **Trusting someone else's numbers.** Benchmarks show the shape; only your own tasks show your costs.
- **Changing several levers at once.** Change one, measure, then the next, or you can't tell which
  one helped.

## Recap

- Free wins first: caching, fewer input tokens, batches, and a prompt audit.
- Then trade-offs: lower effort, a different model, and caps on runaway runs.
- Haiku 5.5 suits checkable, high-volume steps such as routing and summaries; Opus 5.5 at `medium`
  is the guide's starting point for most agents.
- Tune one model before combining models; pairings must beat the single model on score per spend.
- Measure every change on your own test set, per finished task.

**You now know the cost levers and the order to try them in.** Next, lesson 19.4 uses the biggest
free one for work nobody is waiting for: batches.
