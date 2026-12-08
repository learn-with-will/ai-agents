---
slug: ai-agents
title: "AI agents"
topic: agent-basics
kind: concept
summary: "What an AI agent is: a language model with tools, working in a loop, where the model picks each next step and your code carries it out."
goal: "Explain what makes a program an AI agent, name its three parts, and describe one turn of the loop between your code, the model and its tools."
aliases: [what-is-an-agent, the-agent-cycle]
tags: [agents, tools, agent-loop, fundamentals]
related: [workflows-and-agents, agent-trade-offs, tool-use, the-agent-loop]
---
## Why you need it

> **Key idea:** a language model can only **write**; an agent can also look things up and act.

Corner Café wants customers to order by chat: "Two lattes and a scone, please." To answer well,
something has to read today's menu, check whether any scones are left, place the order and say
what it costs.

A language model on its own can't do any of that. It has never seen the café's stock list, and it
can't press the till's buttons. What it can do is read the request, decide what needs to happen,
and say so. Give it a way to ask for those things, and a program that does them, and you have an
**AI agent**. This course builds one for the café, step by step.

## A model on its own

> **Key idea:** a model turns text in into text **out**, and nothing else.

> **Large language model (LLM):** a program trained on a huge amount of text that continues a
> conversation by writing a reply. Claude is one.

When you send Claude a message, it sends back a reply. That's the whole exchange. It doesn't go
online in the middle of it, it doesn't open your files, and it doesn't remember you next time
unless you send the earlier messages again (lesson 2.3).

So if a customer asks "are there scones left?", a model on its own can only guess, or say it
doesn't know. Its knowledge stops at what it learned in training plus whatever you put in the
message. Today's stock is in neither.

## Tools

> **Key idea:** a tool is a function your code **offers** the model, with a description of what it does.

> **Tool:** a function in your program that the model may ask you to run, described by a name,
> a short explanation and the inputs it takes.

The café's program can offer three tools: `get_menu` (today's items and prices), `check_stock`
(how many of one item are left) and `place_order` (order a quantity of one item). Claude reads
their descriptions with the customer's message. If it decides a tool would help, its reply isn't
an answer but a request: "please run `check_stock` with `item = scone`".

Then **your code** runs the function and sends the result back. Anthropic's documentation puts it
plainly: "The model can't run your code, so every tool call is a round trip: the model asks, you
execute, you report back, the model continues."

> **You might think:** "The model runs my functions."
>
> **Actually:** the model only asks. Your program decides whether to run each call, runs it, and
> sends back the result. That is also where you put the checks that keep an agent safe (chapter 16).

## The loop

> **Key idea:** an agent **repeats** decide, act, observe until the job is done.

One tool call is rarely enough. To take the lattes-and-scone order, Claude needs the stock first,
then it can order. So your program runs a loop: send the conversation, run whatever tools the model
asked for, send the results back, and repeat until the model gives its final answer.

Here is one order, step by step. Lesson 5.1 writes this loop in about 25 lines of Python.

```sequence
@steps
actor app: Your code | the agent loop @primary
actor model: Claude | the model @neutral
actor shop: Shop | menu, stock, orders @amber
app -> model: the request and the tool list
= Your code sends the customer's message and describes the three tools.
model --> app: check_stock(latte), check_stock(scone)
= Claude decides it needs facts first. It asks; it runs nothing itself.
app -> shop: runs both lookups
= Your code calls the real functions.
shop --> app: 40 lattes, 0 scones
app -> model: the two results
= Claude now sees what actually happened: it observes.
model --> app: place_order(latte, 2)
= It decides the next step from those results.
app -> shop: places the order
shop --> app: order 1, €7.00
app -> model: the result
model --> app: the answer for the customer
= No more tool calls: the loop ends and the customer gets the reply.
```

Notice what decided the steps: not your code, but the model, one result at a time. Had there been
scones, it could have ordered them too. Your code only knows how to run tools and when to stop.

## What makes it an agent

> **Key idea:** in an agent, the **model** chooses the next step.

Anthropic's engineering guide *Building effective agents* (December 2024) gives the definition
this course uses: agents are "systems where LLMs dynamically direct their own processes and tool
usage, maintaining control over how they accomplish tasks". It also says how simple they are
underneath: "typically just LLMs using tools based on environmental feedback in a loop".

That gives three parts, and you need all of them:

| Part | Its job at the café |
|---|---|
| The model | reads the request and picks the next step |
| Tools | look up the menu and stock, place orders |
| The loop | runs the tools and feeds results back until done |

Not everything with a model in it is an agent. A chatbot that only answers from what it was told
has no tools. A program where *your code* fixes the steps (first check stock, then order, then
reply) uses a model, but the model doesn't choose what happens next. Anthropic calls that a
**workflow**, and lesson 1.2 compares the two. Both are useful; agents are the right choice only
for some jobs (lesson 1.3).

## The café's assistant

> **Key idea:** one agent **grows** through the whole course.

Track 1 builds the **order assistant** sketched above, ending with a working version you run in
your terminal (project 5.5). Track 2 gives it the café's documents, memory, better tools and a
planner for catering orders. Track 3 makes it safe to run for real: defenses against tricky
messages, approvals for risky actions, tests, tracing and cost control.

Every lesson's code runs, and every API detail is checked against Anthropic's documentation as of
December 2026. Replies from Claude in the lessons are examples of what a run can look like: the same
request can get different wording, or even different steps, on another run.

## Common mistakes

- **Calling any chatbot an agent.** Without tools and a loop where the model picks the next step,
  it's a model call, however clever the prompt.
- **Thinking the model does the work.** It decides and asks; your code acts. If your code doesn't
  run a tool, nothing happens in the real world.
- **Expecting the same steps every time.** The model chooses the path from what it sees, so two
  runs can take different routes to the same result.

## Recap

- A language model on its own only reads and writes text; it can't look up live facts or act.
- A tool is a function your program offers the model, with a name, a description and inputs.
- The model asks for a tool call; your code runs it and sends back the result.
- An agent loops (decide, act, observe) until the model gives a final answer.
- What makes it an agent: the model, not your code, chooses each next step.

**You now know what an AI agent is and what its three parts do.** Next, lesson 1.2 sets agents next
to workflows, where your code chooses the steps instead.
