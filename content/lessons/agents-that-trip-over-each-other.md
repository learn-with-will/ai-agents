---
slug: agents-that-trip-over-each-other
title: "Agents that trip over each other"
topic: multi-agent
kind: troubleshoot
summary: "Duplicated work, contradicting answers, details lost in handoffs and runaway cost in multi-agent systems: what causes them and how to fix each."
goal: "Recognize the four common multi-agent failures, trace each to its cause, and fix it with clearer briefs, one owner per task and state, and limits."
requires: [subagents, agent-communication]
aliases: [multi-agent-failure-modes]
tags: [multi-agent, debugging, subagents, cost]
related: [subagents, agent-communication, multi-agent-systems, agent-costs]
---
## What you see

> **Key idea:** several agents can each do their job and **still** get the whole job wrong.

The café's lead agent now hands catering lookups to helpers (lesson 14.2). It works, mostly. But the
owner notices four kinds of trouble:

1. **The same work twice.** The log shows two helpers both reading the menu and checking every item.
2. **Answers that disagree.** One helper reports 12 croissants, another reports 11, and the quote
   uses the wrong one.
3. **Lost details.** A customer said "10 of the 40 are vegan", but the quote doesn't mention it.
4. **A bigger bill than expected.** One catering question took many more requests than planned.

None of these is a crash. Every agent did what it was told. The trouble is in what they were told,
and in how their work fits together.

## Why it happens

> **Key idea:** subagents know **only** their brief; everything else is a guess.

**Duplicated work comes from overlapping briefs.** Anthropic's multi-agent post describes exactly
this: with short instructions, "subagents misinterpreted the task or performed the exact same
searches as other agents". Its example: one subagent explored a 2021 crisis "while 2 others
duplicated work investigating current 2025 supply chains, without an effective division of labor."

The café reproduces it. Here the lead agent gives two helpers the same vague brief, "Check what we
have for 40 people". The course's stand-in model was scripted so that each helper then reads the menu
and checks all five items, as the post describes. Then the same question with bounded briefs (drinks
only; food only). The counts come from the requests the stand-in recorded:

```text
vague briefs: 8 requests, 12 lookups, 6 repeated
bounded briefs: 6 requests, 5 lookups, 0 repeated
```

The script decides what the helpers do, so this shows what overlapping briefs *cost* when they
overlap, not how often Claude overlaps. But the shape matches the post: same brief, same work, twice
the bill.

**Contradicting answers come from shared state with no owner.** The two helpers read stock at
different moments; an order placed in between changed the count. Neither is wrong; the lead agent
simply has two versions of the truth and no rule for which wins.

**Lost details come from retelling.** Each summary drops something. The customer's "10 vegan"
reached the lead agent, but the lead didn't put it in the food helper's brief, so the helper never
knew. The post calls this the "game of telephone".

**Runaway cost comes from multiplication.** Each subagent has its own loop, prompt and history.
Anthropic's data puts multi-agent systems at "about 15× more tokens than chats". Without limits per
helper, one confused helper multiplies that further.

## How to fix it

> **Key idea:** clear **boundaries**: one owner per task, one source per fact, one limit per agent.

**Write briefs with boundaries.** The post's rule: "Each subagent needs an objective, an output
format, guidance on the tools and sources to use, and clear task boundaries." Compare:

| Vague | Bounded |
|---|---|
| "Check what we have for 40 people." | "Drinks only: latte, flat white, tea. Return item and portions. Leave out food." |

You can put this rule in the lead agent's prompt, and in the `delegate` tool's description, as
lesson 14.2 did ("Say what to find, what to return and what to leave out").

**Give each fact one owner.** Let one helper own stock, or better, read stock in code at the
moment the quote is built and pass the number in. Facts that change during the run should come from
one place, read once, at the time they're used.

**Pass the customer's words, not a retelling.** Put requirements like "10 vegan" in every brief
that needs them, copied from the customer's message. Or store the request in shared state (lesson
14.3) and have each helper read it.

**Limit every agent.** Each `run_loop` call gets its own `Limits`, as `run_lead_tool` already does
with `max_steps=6`. Add a budget for the whole job too: count the requests across lead and helpers,
and stop when the total passes what the job is worth.

**Ask whether you need several agents at all.** If the fixes above feel like a lot of machinery for
the job, lesson 14.1's test applies: if the parts depend on each other, one agent may simply be
better.

## Recap

- Overlapping or vague briefs make subagents repeat each other's work; give each an objective, a
  format, tools and boundaries.
- Facts that change during a run need one owner; read them once, when they're used.
- Details get lost when agents retell them; pass the customer's own words to every brief that needs
  them.
- Every subagent multiplies cost; give each its own limits and the whole job a budget.
- If coordination is most of the work, one agent may be the better design.

**You now know how to keep a team of agents from tripping over each other.** Next, project 14.5 puts
Track 2 together in the café's catering agent.
