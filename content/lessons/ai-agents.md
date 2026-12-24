---
slug: ai-agents
title: "AI agents"
topic: agent-basics
kind: concept
summary: "What an AI agent is: a language model with tools, working in a loop, where the model picks each next step and your code carries it out."
goal: "Explain what makes a program an AI agent, name its three working parts, and describe one turn of the loop between your code, the model and its tools."
aliases: [what-is-an-agent, the-agent-cycle]
tags: [agents, tools, agent-loop, fundamentals]
related: [workflows-and-agents, agent-trade-offs, tool-use, the-agent-loop]
youtube: OUiYV8ssazo
youtubeLength: "2:39"
---
## Why you need it

Corner Café wants customers to order by chat: "Two lattes and a scone, please." To answer well,
something has to read today's menu, check whether any scones are left, place the order and say what
it costs.

A language model can't do that alone. It has never seen the café's stock list, and it can't press
the buttons on the till. It can read the request, work out what needs to happen, and say so. Connect
it to a program that does those things, and you have an **AI agent**. This course builds one for the
café.

## What people mean by "agent"

There is no single official definition. Four companies that build agent tools describe them like
this, in short:

| Source | An agent is… |
|---|---|
| [OpenAI](https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf) | a system that carries out tasks for you independently |
| [Google Cloud](https://cloud.google.com/discover/what-are-ai-agents) | software that uses AI to pursue goals and finish tasks for a user |
| [AWS](https://aws.amazon.com/what-is/ai-agents/) | a program that chooses its own actions to reach goals people set |
| [Anthropic](https://www.anthropic.com/engineering/building-effective-agents) | a system where a language model directs its own steps and tool use |

They agree on the main point: you give the goal, and the system decides how to get there. In the
agents this course builds, a language model makes those decisions. Besides the model, an agent needs
tools and a loop.

## The model

> **Large language model (LLM):** a program trained on a huge amount of text that continues a
> conversation by writing a reply. GPT, Gemini, Claude and Qwen are families of such models.

You send a model a message and it writes a reply. On its own, that is all it does. It doesn't open
your files, and it remembers earlier messages only if they are sent to it again (lesson 2.3).

So if a customer asks "are there scones left?", a model on its own can only guess or say it doesn't
know. It has what it learned in training and what is in the message. Today's stock is in neither.

## Tools

> **Tool:** a function in your program that the model may ask you to run, described by a name,
> a short explanation and the inputs it takes.

The café's program can offer three tools: `get_menu` (today's items and prices), `check_stock` (how
many of one item are left) and `place_order` (order a quantity of one item). The model reads their
descriptions along with the customer's message. If a tool would help, it replies with a request:
"please run `check_stock` with `item = scone`".

**Your code** then runs the function and sends the result back.

> **You might think:** "The model runs my functions."
>
> **Actually:** it only asks. [Google's guide](https://ai.google.dev/gemini-api/docs/interactions/function-calling)
> makes running the function your responsibility, and so do
> [OpenAI's](https://developers.openai.com/api/docs/guides/function-calling) and
> [Anthropic's](https://platform.claude.com/docs/en/agents-and-tools/tool-use/how-tool-use-works).
> Because your code sits in between, it can check a request before acting on it (chapter 16).

## The loop

One tool call is rarely enough. For the lattes and the scone, the model needs the stock before it can
order. So your program repeats the same steps: send the conversation, run the tools the model asked
for, send the results back. It stops when the model gives its final answer.

Here is that order, step by step. Lesson 5.1 writes the loop in Python.

```sequence
@steps
actor app: Your code | the agent loop @primary
actor model: Model | picks each step @neutral
actor shop: Shop | menu, stock, orders @amber
app -> model: the request and the tool list
= Your code sends the customer's message and describes the three tools.
model --> app: check_stock(latte), check_stock(scone)
= The model needs facts first, so it asks for two lookups.
app -> shop: runs both lookups
= Your code calls the real functions.
shop --> app: 40 lattes, 0 scones
app -> model: the two results
= The model now knows the scones are sold out.
model --> app: place_order(latte, 2)
= It picks the next step from those results.
app -> shop: places the order
shop --> app: order 1, €7.00
app -> model: the result
model --> app: the answer for the customer
= No more tool calls, so the loop ends and the customer gets the reply.
```

The model chose these steps one result at a time. With scones in stock, it could have ordered one
too. Your code runs the tools and stops at the final answer. The order isn't written anywhere in it.

## What isn't an agent

A chatbot that answers only from its training and your message has no tools, so it can't act.
OpenAI's guide leaves simple chatbots out for a similar reason: the model isn't controlling any work.

A program can also use a model while *your code* fixes the steps: check the stock, then order, then
reply. Anthropic calls that a **workflow**, and lesson 1.2 compares the two. Many jobs are better off
without an agent (lesson 1.3).

## The café's assistant

One example runs through the whole course. Track 1 builds the order assistant from the diagram and
ends with a version you run in your terminal (project 5.5). Track 2 adds the café's documents,
memory, better tools and a planner for catering orders. Track 3 prepares it for real customers, with
defenses against tricky messages, approval for risky actions, tests, tracing and cost control.

You choose the model. Chapter 2 shows Gemini, OpenAI, Claude and a model that runs on your own
computer, and the café's code works with all four. The same request can get different wording, or
different steps, on another model or simply on another run.

## Common mistakes

- Calling any chatbot an agent. Check whether it has tools, and whether the model picks the next step.
- Expecting the model to do the work. If your code doesn't run a tool, no order is placed.
- Expecting the same steps every time. Two runs can take different routes to the same result.

## Recap

- Companies define "agent" differently, but agree that it works toward a goal and chooses its own steps.
- A language model on its own only reads and writes text.
- A tool is a function your program offers the model. The model asks for it and your code runs it.
- The loop sends each result back until the model gives a final answer.

Next, lesson 1.2 compares agents with workflows, where your code chooses the steps.
