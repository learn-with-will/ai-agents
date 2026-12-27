---
slug: agent-platforms
title: "Agent platforms"
topic: deployment
kind: concept
summary: "Four ways to run an agent (your own loop, a runner, a framework, a hosted service), how to choose, and three ways to start one."
goal: "Compare ways to run an agent by who runs the loop and the tools, and choose one, with a way to start it, for a certain job."
requires: [agent-runners, sandboxes]
youtube: "-vZkyfUILCw"
youtubeLength: "2:39"
aliases: [deployment-topologies]
tags: [deployment, platforms, frameworks, hosting]
related: [agent-frameworks, managed-agents, agent-runners, resilience]
---
## Why you need it

The café has several agents by now, and the owner wants two more: a helper for questions about sales, and a report every evening, even when nobody's computer is on.

Each needs something that runs its loop, something that runs its tools, and something that starts it. You have a choice for each. This lesson compares them, and the next two build examples.

## Four ways to run an agent

| Way | Who runs the loop | Who runs the tools |
|---|---|---|
| Your own loop | you | you |
| A runner in an SDK | the package, in your program | you |
| A framework | the package, in your program | you, and often built-in tools |
| A hosted service | the provider | the provider, and you for your own tools |

**Your own loop** is what this course builds. You see and control every step.

**A runner** saves you from writing the loop (lesson 5.4).

**A framework** adds more around it: several agents, saved conversations, approval, tracing. The line between a runner and a framework isn't sharp. The packages that contain runners also offer much of this. Lesson 20.2 compares four of them.

**A hosted service** runs the whole agent for you, including a sandbox for its files and programs. OpenAI, Google and Anthropic each have one, all of them in a beta or preview stage in December 2026 (lesson 20.3).

## How to choose

Start with the simplest that does the job. These questions help:

- Do you need control over single steps, such as an approval or a special check? Then your own loop or a framework with that feature.
- Do you want to be able to change the model or the provider? Your own interface and some frameworks allow it. A hosted service ties you to one provider.
- Does the agent need to work with files and run programs? Some frameworks and all the hosted services bring tools and a sandbox for that.
- Where may the data be? With a hosted service, conversations and files are stored at the provider.

At the café:

| Job | Choice |
|---|---|
| Order assistant, with approval and tracing | own loop |
| Questions about sales files | a framework |
| Long jobs with files and programs, no server of ours | a hosted service |

> **You might think:** "A bigger platform makes a smarter agent."
>
> **Actually:** the model does the thinking, and your tools and instructions decide what it can do. The platform decides who looks after the rest.

## Three ways to start an agent

**On request.** A customer writes and waits. The agent has to answer quickly, so it needs tight limits and a plan for errors (lesson 20.4).

**In the background.** The catering agent may need minutes. Put the request into a queue, tell the customer that the quote will follow, and let a separate program do the work. That program must be able to continue after an interruption (lesson 20.5).

**On a schedule.** The sales report starts every evening at 22:00. A scheduled job on a server can do that, and the hosted services have schedules too.

## Try it

Take an agent you would like to build at work. Write one line for each: who runs the loop, who runs the tools, what starts it, and where its data may be stored. If one of them is hard to answer, clear that up before you choose a product.

## Common mistakes

- Choosing the largest platform first.
- Running a job of several minutes inside a web request.
- Not asking where conversations and files are stored.
- Using a framework without knowing what it sends to the model. When something goes wrong, you need to be able to look.

## Recap

- You can run an agent with your own loop, a runner, a framework or a hosted service.
- They differ in who runs the loop and the tools, and in how much you control.
- Start simple, and move on when something is missing.
- Agents start on request, in the background or on a schedule.

Next, lesson 20.2 builds the sales helper with four frameworks.

Sources, checked 22 December 2026: overviews of agents at [OpenAI](https://developers.openai.com/api/docs/guides/agents), [Google](https://ai.google.dev/gemini-api/docs/agents) and [Anthropic](https://platform.claude.com/docs/en/managed-agents/overview), and Anthropic's advice to [start simple](https://www.anthropic.com/engineering/building-effective-agents).
