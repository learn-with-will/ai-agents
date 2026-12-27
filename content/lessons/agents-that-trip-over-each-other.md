---
slug: agents-that-trip-over-each-other
title: "Agents that trip over each other"
topic: multi-agent
kind: troubleshoot
summary: "Several agents do the same work twice, disagree, lose details or cost too much: find the cause and fix it with clear tasks, owners and limits."
goal: "Recognize four common problems between agents, trace each to its cause, and fix it with clear tasks, one source per fact, and limits."
requires: [subagents, agent-communication]
youtube: _kxNU2G6rIo
youtubeLength: "2:49"
aliases: [multi-agent-failure-modes]
tags: [multi-agent, debugging, subagents, cost]
related: [subagents, agent-communication, multi-agent-systems, agent-costs]
---
## What you see

The café's lead agent hands lookups to helpers. No program crashes, but the owner notices four things:

1. The log shows two helpers that both read the menu and check every item.
2. One helper reports 12 croissants and another reports 11, and the quote uses the wrong number.
3. A customer wrote that 10 of the 40 guests are vegan, and the quote doesn't mention it.
4. One question took far more requests than planned.

Each agent did what it was told. The trouble is in what they were told and in how their work fits together.

## Why it happens

A [study from 2025](https://arxiv.org/abs/2503.13657) examined more than 1,600 runs of multi-agent systems and sorted what went wrong into three groups: the
design of the system, misunderstandings between agents, and missing checks of the result. The café's four problems fit in there.

**Work is done twice because the tasks overlap.** Two helpers that both get "check what we have for 40 people" will do the same thing. Anthropic saw this in
[its research system](https://www.anthropic.com/engineering/multi-agent-research-system) when the lead agent gave short, vague instructions.

**Answers differ because the facts changed.** The helpers read the stock at different moments, and an order came in between. Neither is wrong. There is just no
rule for which number counts.

**Details disappear when they are retold.** The lead agent knew about the vegan guests and didn't put it into the helper's task. The helper can't know what isn't
there.

**Costs multiply.** Every helper has its own loop. If each may take ten steps, five helpers may take fifty.

## How to fix it

**Write tasks with limits.**

| Vague | Clear |
|---|---|
| "Check what we have for 40 people." | "Drinks only: latte, flat white, tea. Return item and portions. Leave out food." |

Put this into the lead agent's instructions and into the description of the delegate tool. If the parts never change, let your code write the tasks.

**Give each fact one source.** Read facts that change, such as the stock, in one place and as late as possible. For the final quote, code reads the stock again
(lesson 12.4).

**Pass on the customer's own words.** Copy conditions such as "10 of them vegan" into every task they matter for, or store the original request where every helper
can read it.

**Limit the whole job.** Each helper has a step limit. Add one for the whole job, because the lead agent can start more helpers than you expected. You can share a
single `Limits` object among all of them.

**Check the result.** The study counts missing or weak checks among the main causes. Compare the final quote with the original request, in code where you can.

**Ask whether you need several agents.** If most of the work goes into coordination, one agent with good tools may be better.

**Look for it in your own runs.** Run `try_subagents.py` from lesson 14.2 three times and write down each task
that the lead agent gave its helpers. Do two of them overlap? Did "for 40 people" arrive in both? Then change the lead agent's instructions and compare.

In the run shown in lesson 14.2, the two tasks didn't overlap. But neither of them mentioned the 40 people. The lead agent did the comparison itself, so it went well this time. A helper that had to judge whether there was enough would have been missing the number.

## Recap

- Overlapping tasks lead to work done twice. Say what belongs to each task and what doesn't.
- Facts that change need one source, read as late as possible.
- Details get lost when agents retell them, so pass on the customer's own words.
- Limit each helper and the job as a whole.
- Check the final result against the original request.

Next, project 14.5 brings Track 2 together.
