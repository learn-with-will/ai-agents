---
slug: agent-communication
title: "Agent communication"
topic: multi-agent
kind: concept
summary: "How agents pass work and information: returns from a tool, handoffs, shared state and structured messages, plus the A2A protocol in brief."
goal: "Compare four ways agents share information, pick one for a café job, and say what the A2A protocol standardizes and how it differs from MCP."
requires: [subagents, structured-outputs]
aliases: [agent-communication-protocols]
tags: [multi-agent, handoff, shared-state, a2a]
related: [subagents, agents-that-trip-over-each-other, the-model-context-protocol, structured-outputs]
---
## Why you need it

> **Key idea:** agents that work together have to **pass** information, and every pass can lose some.

In lesson 14.2 the lead agent asked two helpers about drinks and food, and each answered with a
short text summary. That works for two helpers and five lines each. It gets harder when the catering
agent needs a dozen recipes, stock for each ingredient and three supplier quotes. Text summaries
lose details, and pushing every detail through the lead agent fills its context.

Anthropic's multi-agent post calls this the "game of telephone": each retelling can change the
message. This lesson covers the main ways agents pass work and information, and when each fits.

## Returning results

> **Key idea:** the simplest channel is a subagent's **answer**, returned as a tool result.

This is what lesson 14.2 built: the lead agent calls `delegate`, the subagent runs, and its final
reply comes back as the tool's result. Control always returns to the lead agent, which decides what
happens next.

It's easy to reason about, because there is one boss and one direction. Its weakness is size: the
lead agent reads every report in full, so long reports defeat the point of having subagents.

## Handoffs

> **Key idea:** in a handoff, one agent **passes** the conversation to another and steps out.

> **Handoff:** passing the rest of a conversation to another agent, which then answers the user
> directly instead of reporting back.

The café's order assistant isn't built to deal with an angry customer. When a message is a
complaint, it can hand the conversation to a complaints agent with its own prompt and tools (lesson
13.2 routed messages the same way, before any agent was involved). The customer keeps talking; a
different agent answers.

What travels with a handoff matters. Send the whole conversation, and the new agent inherits all the
order assistant's tool results. Send a summary, and details can be lost. A good middle ground is the
customer's own messages plus a short note from the agent that is handing over.

## Shared state

> **Key idea:** agents can **write** results to a shared place and pass only a reference.

Instead of returning everything, a subagent can save its work somewhere both agents can reach (a
file, a database table) and return only where it put it. Anthropic's post recommends this: "Subagents
call tools to store their work in external systems, then pass lightweight references back to the
coordinator." It names the benefit too: this "prevents information loss during multi-stage
processing and reduces token overhead".

For the catering job, the recipe helper could write `catering/recipes.json` and reply "Saved 12
recipes to catering/recipes.json". The lead agent opens that file only if it needs a detail, and the
next helper can read it directly.

Shared state needs rules, though. If two agents can write the same file, one may overwrite the
other's work (lesson 14.4). Give each agent its own file, or one owner per piece of state.

## Structured messages

> **Key idea:** a report in a **fixed shape** is harder to misread than free text.

Whichever channel you use, the content can be text or data. A helper that returns "about a dozen
croissants" makes the lead agent guess. A helper that returns data in a schema leaves no room to:

| Free text | Structured report |
|---|---|
| "plenty of lattes" | `{"item": "latte", "portions": 40}` |
| "scones are out, I think" | `{"item": "scone", "portions": 0}` |

Chapter 7's tools work here too: give the subagent's final answer a schema with structured outputs,
then validate it before the lead agent uses it. Numbers stay numbers, and missing fields are caught
in code, not noticed by the model later.

| Channel | Fits when |
|---|---|
| Returned result | short answers, one lead agent in control |
| Handoff | another agent should talk to the user |
| Shared state | large or reusable results |
| Structured message | anything code or another agent must rely on |

## Agent-to-agent protocols

> **Key idea:** MCP connects an agent to **tools**; A2A connects an agent to **other agents**.

So far every agent lived in the café's own program. Sometimes the other agent belongs to someone
else: a supplier might run an ordering agent of its own. For that case there is the **Agent2Agent
(A2A) protocol**. Its site describes it as "an open standard for communication between AI agents"
that "gives agents a common language, whatever framework or vendor built them". As of December 2026
it is governed by the Linux Foundation, under the Apache 2.0 licence, with a version 1.0 specification.

The A2A site draws the line with MCP (chapter 11) this way: "MCP is vertical. It deepens a single
agent", while "A2A is horizontal. It connects agents across that boundary", to other teams or
organizations. An A2A agent describes itself in an **Agent Card**, "a JSON document that serves as a
digital 'business card'", listing its skills, its address and the sign-in it requires.

The café doesn't need A2A to build its catering agent; everything stays in one program. It becomes
relevant only if the café's agent should talk to agents run by other companies.

## Common mistakes

- **Passing everything through the lead agent.** Large results fill its context; store them and pass
  a reference.
- **Handing off without context.** The receiving agent needs enough of the conversation to answer;
  pass the customer's messages and a short note.
- **Free-text reports for numbers.** Use a schema when code or another agent must rely on the values.
- **Shared files with no owner.** Two agents writing the same file will overwrite each other. Give
  each piece of state one owner.

## Recap

- A subagent's returned answer is the simplest channel, with one agent in control.
- A handoff passes the conversation to another agent, which then answers the user.
- Shared state lets agents store large results and pass only a reference.
- Structured reports keep numbers and fields exact and checkable.
- A2A is an open standard for agents from different vendors to talk; MCP connects agents to tools.

**You now know the ways agents share work.** Next, lesson 14.4 looks at what goes wrong when they
don't share it well.
