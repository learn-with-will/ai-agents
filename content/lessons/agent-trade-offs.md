---
slug: agent-trade-offs
title: "Agent trade-offs"
topic: agent-basics
kind: concept
summary: "What an agent costs in tokens, time and predictability, four questions to ask before building one, and café jobs that don't need one."
goal: "Name the three costs of an agent, use four questions to decide whether a job needs one, and choose plain code, one call or a workflow when it doesn't."
requires: [workflows-and-agents]
aliases: [when-to-use-agents]
tags: [agents, design, cost, fundamentals]
related: [workflows-and-agents, loop-limits, agent-costs, human-approval]
---
## Why you need it

> **Key idea:** an agent buys **flexibility** and pays for it three ways.

The order assistant from lesson 1.1 can take any reasonable order without anyone writing a branch
for it. That flexibility is real, and so is its price. Before the café builds a second agent (for
the nightly sales report, say), it's worth knowing what that price is, because for many jobs a
simpler program does better.

## Cost 1: tokens

> **Key idea:** every step of an agent is another **request**, and requests grow.

You pay for a model by the **token**: roughly a short word or part of a word (lesson 2.2 explains
them). Both what you send and what comes back are counted. A single call is one request. An agent's loop
sends one request per step, and each request carries the whole conversation so far: the customer's
message, every tool call and every tool result.

So the order from lesson 5.1, with three steps, sends three requests, and the third repeats almost
everything from the first two. A job that needs twenty steps sends twenty ever-longer requests. Chapter
19 measures this and shows ways to cut it; for now, remember that more steps cost more than the
same number of single calls.

## Cost 2: time

> **Key idea:** steps happen one **after** another, and the customer waits for all of them.

Each request takes time to answer, and an agent usually can't start the next step until it has the
result of the last one. A three-step order waits for three replies in a row, plus the time your tools take. For a
chat that's fine; for a checkout page that must respond at once, it may not be.

## Cost 3: predictability

> **Key idea:** the model chooses the path, so the path **varies**, and so do the mistakes.

A workflow does the same steps every time. An agent may take three steps today and five tomorrow
for the same request, or call the tools in a different order. Usually that's what you want. But it
also means a wrong step early on (misreading "two" as "ten") can carry through everything after it.
Anthropic's *Building effective agents* names exactly these two prices: "higher costs, and the
potential for compounding errors", and recommends "extensive testing in sandboxed environments,
along with the appropriate guardrails".

| Cost | What it looks like at the café |
|---|---|
| Tokens | a bigger bill per order than one call |
| Time | the customer waits for every step |
| Predictability | different paths, and errors that carry forward |

## Four questions

> **Key idea:** build an agent only when you can answer **yes** four times.

Before building one, ask these about the job:

1. **Is it open-ended?** Can you write the steps down in advance? If you can, a workflow or plain
   code is enough. An agent is for jobs whose steps depend on what it finds along the way.
2. **Is it worth it?** Does the result justify more tokens and more waiting? Taking orders all day
   does; a once-a-month label change doesn't.
3. **Can the model do it?** Try the job by hand in a chat with the same information the agent
   would have. If the model struggles there, a loop won't fix it.
4. **Can mistakes be caught?** Is there something that checks the result (a stock count, a total,
   a person who approves), and can a mistake be undone? An order with a confirmation step passes; an
   agent that pays suppliers on its own doesn't, until chapter 16 adds approvals.

The order assistant passes all four. Customers phrase orders in endless ways, and orders are the
café's income. Taking an order is a job models do well. And every order goes through tools that
check stock, and can be cancelled.

> **You might think:** "If the model is good enough, an agent is always the most capable choice."
>
> **Actually:** a more capable model helps inside every level. The question isn't how smart the
> model is but whether the job's steps can be fixed in advance. If they can, fixing them is cheaper,
> faster and easier to test.

## Jobs that don't need an agent

> **Key idea:** the cheapest model call is the one you **don't** make.

Here is the owner's list again, with the simplest program for each job:

```tree
A café job
  Steps never change, no language involved
    [Code] Nightly sales total | a SQL query or a script @green
  One piece of text in, one out
    [Call] Translate the menu | a single model call @blue
  Fixed steps, some need a model
    [Workflow] Sort website messages | routing, chapter 13 @amber
  Steps depend on what it finds
    [Agent] Take orders by chat | the order assistant @primary
```

The nightly sales total is the easy one to get wrong. It sounds like an "AI job" because it ends in
a report, but adding up yesterday's orders is arithmetic. Plain code does it exactly, every time, at
no model cost. A model call can still help afterwards, to turn the numbers into a friendly sentence
for the owner.

## Common mistakes

- **Using an agent for arithmetic or fixed data jobs.** Totals, filters and format changes belong
  in plain code, which never guesses.
- **Ignoring the cost of steps.** An agent that "only" takes ten steps sends ten requests, each
  longer than the last. Measure before you scale it up.
- **Letting an agent act where mistakes can't be undone.** Without a check or an approval, a wrong
  step early on reaches the real world.
- **Skipping the hand test.** If the model can't do the job in a chat with the same information,
  wrapping it in a loop won't help.

## Recap

- An agent costs more tokens, more time and some predictability than a single call or a workflow.
- Each step is a new request that carries the whole conversation so far.
- Errors can compound: an early wrong step affects every step after it.
- Build an agent when the job is open-ended, worth the cost, doable by the model, and its mistakes
  can be caught.
- Otherwise use plain code, a single call or a workflow, and combine them where it helps.

**You now know when an agent is worth building, and when it isn't.** Next, chapter 2 gets you set
up with the Claude API, starting with lesson 2.1 on API access.
