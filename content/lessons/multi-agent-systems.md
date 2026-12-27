---
slug: multi-agent-systems
title: "Multi-agent systems"
topic: multi-agent
kind: concept
summary: "Several agents, each with its own conversation: two common shapes, when splitting a job helps, what it costs, and when one agent is better."
goal: "Explain what a multi-agent system is, name two ways to arrange one, and weigh its cost against what it gives for a certain job."
requires: [orchestrator-workers, context-window]
youtube: a9dwo4enrRw
youtubeLength: "2:53"
aliases: [why-multi-agent]
tags: [multi-agent, subagents, architecture, cost]
related: [subagents, agent-communication, agents-that-trip-over-each-other, orchestrator-workers]
---
## Why you need it

A catering request can need a lot: the menu, the stock of every item, recipes and allergens from the documents, quantities, prices and an order for the
supplier. One agent can do all of it, but every result ends up in the same conversation. By the end, the details that matter are buried under stock lists
(chapter 8).

You could split the job between several agents. This lesson looks at when that helps, and when it only costs more.

> **Multi-agent system:** several agents, each with its own instructions, tools and conversation, working on one job.

## Two shapes

[OpenAI's guide to agents](https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf) describes two common ones:

| Shape | How it works |
|---|---|
| Manager | one agent stays in charge and calls the others like tools |
| Handoff | an agent passes the conversation to another, which takes over |

In the first shape, the helpers are often called **subagents**, and the agent in charge the lead agent or orchestrator. Google's ADK and other frameworks
offer both shapes. Lesson 14.2 builds the first and lesson 14.3 explains the second.

## What it gives you

Each helper starts with an empty conversation that holds only its task. It makes its own tool calls and returns a short report. The lead agent reads the
report and never sees the raw results, so its own conversation stays small.

The helpers can also have different tools and instructions, and they can work at the same time. A helper that only reads documents can't place an order by
mistake.

Anthropic described its own research system in
[an article from 2025](https://www.anthropic.com/engineering/multi-agent-research-system): a lead agent with several helpers beat a single agent by 90.2
percent on the company's internal test. That test consisted of research questions with many independent parts, and it used the models of that time.

## What it costs

The same article reports that, in Anthropic's data, agents used about 4 times as many tokens as a chat, and multi-agent systems about 15 times as many.
Every helper has its own instructions, its own tool definitions and its own growing conversation.

There is also more that can go wrong. A [study of multi-agent failures](https://arxiv.org/abs/2503.13657) looked at more than 1,600 runs of seven
frameworks. It found that the gains over simpler set-ups were often small, and sorted the failures into 14 kinds, from unclear roles to agents that
misunderstood each other. Lesson 14.4 looks at some of them.

> **You might think:** "More agents give better results."
>
> **Actually:** often they don't. OpenAI's guide recommends getting the most out of a single agent first, and splitting it when it stops following
> complicated instructions or keeps picking the wrong tool.

## One agent or several

| Job | Choice |
|---|---|
| Taking one customer's order | one agent, because every step depends on the last |
| Catering with many separate lookups | several may help |
| Nightly sales report | no agent, just code |

Write the parts down. Could a helper do each one without asking about the others? Then splitting may help. If each part needs the result of the one before,
keep them together.

## Common mistakes

- Starting with several agents. Build one, find out where it struggles, and split that part.
- Ignoring the cost. Measure tokens per job, for all agents together.
- Splitting steps that depend on each other.
- Taking published numbers as a promise. They describe somebody else's task and models.

## Recap

- In a multi-agent system, several agents with their own conversations share a job.
- A manager calls helpers like tools. In a handoff, another agent takes over the conversation.
- Separate conversations keep each one small and focused.
- They cost more tokens and bring new kinds of mistakes.
- Start with one agent, and split only where it clearly helps.

Next, lesson 14.2 builds the café's first subagent.
