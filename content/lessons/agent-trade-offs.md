---
slug: agent-trade-offs
title: "Agent trade-offs"
topic: agent-basics
kind: concept
summary: "What an agent costs in tokens, time and predictability, the signs that a job needs one, and café jobs that are better off without."
goal: "Name the three costs of an agent, use four questions to decide whether a job needs one, and choose something simpler when it doesn't."
requires: [workflows-and-agents]
youtube: lpMIZqSjT5Q
youtubeLength: "2:45"
aliases: [when-to-use-agents]
tags: [agents, design, cost, fundamentals]
related: [workflows-and-agents, loop-limits, agent-costs, human-approval]
---
## Why you need it

The order assistant from lesson 1.1 can take almost any order without anyone writing a branch for it.
The café's owner likes the idea and wants a second agent, for the nightly sales report. Before building
it, look at what an agent costs. For many jobs, a simpler program does better.

## What an agent costs

**Tokens.** You pay a hosted model by the token, a small piece of text (lesson 2.2). A single call is one
request. An agent sends one request per step, and each one repeats the whole conversation so far: the
customer's message, every tool call and every result. An order that takes three steps sends three
requests, and the third repeats almost everything in the first two. Chapter 19 measures this and shows
how to reduce it. A model on your own computer has no bill, but longer requests still take longer.

**Time.** An agent usually can't start a step until it has the result of the one before. The customer
waits for every step, plus the time your tools take. That is fine in a chat. On a checkout page that must
respond at once, it may not be.

**Predictability.** An agent may take three steps today and five tomorrow for the same request. A wrong
step early on, such as reading "two" as "ten", can affect everything after it.
[Anthropic's article](https://www.anthropic.com/engineering/building-effective-agents) names higher costs
and compounding errors as the price of an agent's freedom, and recommends testing in a safe environment
with guardrails.

## When an agent fits

[OpenAI's guide](https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf)
suggests agents for work that ordinary automation handles badly, and names three signs:

| Sign | At the café |
|---|---|
| Decisions that need judgment | which item to suggest when one is sold out |
| Rules that have become hard to maintain | a chat menu with a branch for every phrasing |
| Input in plain language or documents | "something sweet to go with my coffee" |

If a job shows none of these, the guide says an ordinary program with fixed rules may be enough.

## Four questions

These four questions are this course's own checklist, based on the costs above. Ask them before you
build:

1. Do the steps depend on what turns up along the way? If you can write them down now, use a workflow or
   plain code.
2. Is the result worth more tokens and more waiting? Taking orders all day is. Changing a label once a
   month isn't.
3. Can the model do the job at all? Try it by hand in a chat, with the same information the agent would
   have. If the model struggles there, a loop won't fix it.
4. Can a mistake be caught or undone? An order that the customer confirms is safe enough. An agent that
   pays suppliers on its own isn't, until chapter 16 adds approvals.

The order assistant gets a yes on all four. Customers phrase orders in endless ways, orders are the café's
income, models handle this kind of request well, and every order goes through a tool that checks the
stock.

## Jobs that don't need an agent

Here is the owner's list, with the simplest program for each job:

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

The sales report is the easy one to get wrong. It ends in text, so it sounds like a job for a model. But
adding up yesterday's orders is arithmetic, and plain code does it exactly, every time, for free. A
single model call can then turn the numbers into a friendly sentence for the owner.

## Common mistakes

- Using an agent for arithmetic or fixed data jobs. Totals, filters and format changes belong in plain
  code.
- Forgetting that steps add up. An agent that takes ten steps sends ten requests, and each is longer than
  the last.
- Letting an agent act where a mistake can't be undone, with no check or approval in between.
- Skipping the test by hand. It takes ten minutes and can save you the whole project.

## Recap

- An agent costs more tokens and time than a single call, and it is less predictable.
- Each step is a new request that carries the whole conversation so far.
- Agents fit work that needs judgment, has unmanageable rules or arrives as free text.
- Before building one, check that the steps can't be fixed, the result is worth it, the model can do the
  job and mistakes can be caught.
- Otherwise use plain code, a single call or a workflow.

Next, chapter 2 connects your code to a model, starting with access in lesson 2.1.
