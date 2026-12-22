---
slug: agent-platforms
title: "Agent platforms"
topic: deployment
kind: concept
summary: "Four ways to run an agent (your own loop, Tool Runner, Agent SDK, Managed Agents) and three ways to start one: on request, in the background, on a schedule."
goal: "Compare the four ways to run a Claude agent by who runs the loop and who hosts the tools, and pick one, with a way to start it, for each café job."
requires: [agent-runners, sandboxes]
aliases: [deployment-topologies]
tags: [deployment, platforms, agent-sdk, managed-agents]
related: [agent-frameworks, managed-agents, agent-runners, resilience]
---
## Why you need it

> **Key idea:** an agent that works on your laptop still needs a **home** where it can run every day.

The café now has several agents: the order assistant from Track 1, the catering agent from Track
2, and two new jobs the owner wants. One is a back-office helper that answers questions about the
sales files. The other is a nightly sales report that should appear every evening, whether or not
anyone's computer is switched on.

Each of these needs something to run its loop, something to run its tools, and something to start
it. This lesson lays out the options Anthropic offers as of December 2026, and the three ways an
agent can be started, so the next lessons can build the two new jobs.

## Four ways to run an agent

> **Key idea:** the options differ in **who** runs the loop and **who** hosts the tools.

| Option | Who runs the loop and the tools |
|---|---|
| Your own loop | you write the loop; you host everything |
| The Tool Runner | the SDK runs the loop; you host it and your tools |
| The Claude Agent SDK | Claude Code's loop and tools, inside your program |
| Managed Agents | Anthropic runs the loop and a sandbox for the tools |

**Your own loop** is what chapter 5 built: `messages.create` in a `while` loop. You see and control
every step, which is why the café's order assistant keeps it: approvals (16.4) and tracing (18.1)
slot straight in.

**The Tool Runner** (lesson 5.4, beta) is part of the same SDK. You write the tools as functions and
the SDK writes the loop. It still runs in your program, with only the tools you give it.

**The Claude Agent SDK** is a different package. Its own docs describe it as "Claude Code as a
library": "the same tools, agent loop, and context management that power Claude Code, programmable
in Python and TypeScript". It comes with built-in tools to read and edit files, run commands and
search, plus permissions, hooks and sessions. It still runs on your machine or server, in a process
you operate. Lesson 20.2 builds the back-office helper with it.

**Managed Agents** moves the whole thing to Anthropic. The docs call it a "pre-built, configurable
agent harness that runs in managed infrastructure", best for "long-running tasks and asynchronous
work". You define an agent once; each run is a **session** in a sandbox that Anthropic hosts (or one
you host yourself). It's in beta as of December 2026. Lesson 20.3 builds the nightly report with it.

## Choosing one

> **Key idea:** start with the **least** machinery that fits the job.

| Café job | A good fit |
|---|---|
| Order assistant (approvals, tracing) | your own loop |
| A quick tool-using helper | the Tool Runner |
| Questions about files on the café's server | the Claude Agent SDK |
| A nightly report, no computer needed | Managed Agents |

Two questions do most of the choosing. **Does the agent need built-in tools** for files and
commands? If yes, the Agent SDK or Managed Agents give you those instead of writing your own.
**Where should it run?** Your own loop, the Tool Runner and the Agent SDK run wherever you run
them. Managed Agents runs on Anthropic's side, which also means its sessions and their history are
stored there.

That last point has a cost side too. Per the pricing page, Managed Agents bills "tokens and session
runtime", where runtime is the time a session spends `running`. The other three options bill only
the tokens of the requests they send. Chapter 19 covers token costs.

> **You might think:** "A bigger platform makes a better agent."
>
> **Actually:** the model and the tools are the same everywhere. The platform decides who looks
> after the loop, the sandbox and the history, not how well the agent thinks.

## Three ways to start an agent

> **Key idea:** an agent runs **on request**, in the **background**, or on a **schedule**.

**On request.** A customer sends a chat message and waits for the reply. The order assistant works
this way. The whole loop has to finish while the customer waits, so it needs the limits from lesson
5.3 and the error handling in lesson 20.4.

**In the background.** The catering agent may take a minute or more of planning and lookups. Instead
of keeping a web request open, the café's website can put the request in a queue; a separate worker
process runs the agent and emails the quote when it's ready. The customer gets "We'll send your
quote shortly" straight away. Work that can wait also needs to survive a restart, which lesson 20.5
covers.

**On a schedule.** The nightly report runs at 22:00 every day. A scheduled job on the café's server
can start it, or Managed Agents can: its **scheduled deployments** start sessions "autonomously, so
the agent can complete tasks on a predictable cadence", using a cron expression and a time zone.

| How it starts | Café example |
|---|---|
| On request | order assistant chat |
| In the background | catering quote by email |
| On a schedule | nightly sales report |

## Other frameworks

> **Key idea:** a framework is a **convenience**, not a requirement.

Many other agent frameworks exist. Anthropic's *Building effective agents* names a few: the Claude
Agent SDK, Strands Agents SDK by AWS, and the visual builders Rivet and Vellum. Its advice applies to
any of them: "We suggest that developers start by using LLM APIs directly: many patterns can be
implemented in a few lines of code. If you do use a framework, ensure you understand the underlying
code." Everything in this course (loops, tools, limits, subagents) is what those frameworks do for
you, so you'll recognize it inside whichever one you meet.

## Common mistakes

- **Picking the biggest platform first.** Start with your own loop or the Tool Runner; move up when
  you need built-in tools, a hosted sandbox or schedules.
- **Running long jobs inside a web request.** A catering quote that takes a minute belongs in a
  background worker, not a request the customer's browser is waiting on.
- **Forgetting where the history lives.** With Managed Agents, sessions and their transcripts are
  stored by Anthropic until you delete them; check that fits your data rules.
- **Using a framework you can't see into.** Know what it sends to the model, or debugging becomes
  guesswork.

## Recap

- Four ways to run an agent: your own loop, the Tool Runner, the Claude Agent SDK, Managed Agents.
- They differ in who runs the loop (you, the SDK, Claude Code's harness, Anthropic) and who hosts the tools.
- Managed Agents (beta) bills session runtime as well as tokens; the others bill tokens only.
- Agents start on request, in the background, or on a schedule; long jobs shouldn't block a request.
- Frameworks help, but understand what they do underneath.

**You now know where an agent can run and how it gets started.** Next, lesson 20.2 builds the
back-office helper with the Claude Agent SDK.
