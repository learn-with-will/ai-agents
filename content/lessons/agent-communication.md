---
slug: agent-communication
title: "Agent communication"
topic: multi-agent
kind: concept
summary: "Four ways agents pass on work and information (results, handoffs, shared state, structured messages), and what the A2A protocol is for."
goal: "Compare four ways agents share information, choose one for a job at the café, and say how the A2A protocol differs from MCP."
requires: [subagents, structured-outputs]
youtube: veLzIjeCk_I
youtubeLength: "2:46"
aliases: [agent-communication-protocols]
tags: [multi-agent, handoff, shared-state, a2a]
related: [subagents, agents-that-trip-over-each-other, the-model-context-protocol, structured-outputs]
---
## Why you need it

In lesson 14.2, two helpers answered with a few lines each. That works for small things. A catering job may need a dozen recipes, the stock of every
ingredient and three supplier quotes. If all of that goes through the lead agent as text, its conversation fills up, and details get lost each time somebody
sums them up.

This lesson compares four ways to pass on work and information.

| Way | Fits when |
|---|---|
| Return a result | the answer is short and one agent stays in charge |
| Handoff | another agent should talk to the customer |
| Shared state | results are large, or several agents need them |
| Structured message | code or another agent relies on exact values |

## Return a result

This is what lesson 14.2 does. The helper's final answer becomes the result of the lead agent's tool call. There is one agent in charge, so it's easy to
follow. The lead agent reads every report in full, so the reports have to be short.

## Hand over the conversation

> **Handoff:** passing a conversation to another agent, which then answers the user directly.

The order assistant isn't made for an angry customer. When a message turns out to be a complaint, it can hand over to a complaints agent with its own
instructions and tools. The customer keeps writing and gets answers from a different agent.

In OpenAI's [Agents SDK](https://openai.github.io/openai-agents-python/handoffs/), a handoff is a tool that the model calls, and the new agent sees the whole
conversation unless you filter it. Decide on purpose what goes along. Everything means old tool results too. A summary can lose details. The customer's own
messages and a short note are often a good middle way.

## Share state

> **Shared state:** data in a place that several agents can read, such as a file or a database.

A helper can save its result and return only where it is: "Saved 12 recipes to catering/recipes.json." The lead agent opens the file if it needs a detail, and
the next helper can read it too. Nothing gets lost by retelling.

It needs a rule about who may write. If two agents change the same file, one can overwrite the other's work. Give each file one owner.

## Use a fixed form

"Plenty of lattes" makes the next agent guess. Data in a fixed form doesn't:

| Free text | Structured |
|---|---|
| "plenty of lattes" | `{"item": "latte", "portions": 40}` |
| "scones are out, I think" | `{"item": "scone", "portions": 0}` |

Use structured outputs for a helper's answer (lesson 7.1), and check it before anyone relies on it. This works together with all the other ways.

## Agents from different companies

So far, all the agents are in the café's own program. A supplier could have an agent of its own that takes orders. For agents from different makers there is
an open standard.

> **Agent2Agent protocol (A2A):** an open standard that lets agents from different makers find each other and exchange tasks and results.

[A2A](https://a2a-protocol.org/latest/) is run by the Linux Foundation. An agent describes itself in an **Agent Card**, a small JSON document with its skills, its
address and how to sign in. MCP, from chapter 11, is about something else: it connects an agent to tools and data, while A2A connects agents to each other.

The café doesn't need A2A for its catering agent. It would matter once the café's agent had to talk to somebody else's.

## Common mistakes

- Sending large results through the lead agent.
- Handing over without enough background, so that the customer has to repeat everything.
- Free text for numbers that somebody will calculate with.
- A shared file that everyone may change.
- Setting up a protocol for agents that live in the same program.

## Recap

- Returning a short result is the simplest way, with one agent in charge.
- In a handoff, another agent takes over the conversation.
- Shared state suits large results, if each piece has one owner.
- A fixed form keeps numbers exact.
- A2A connects agents from different makers. MCP connects an agent to tools.

Next, lesson 14.4 looks at what goes wrong between agents.
