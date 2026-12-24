---
slug: workflows-and-agents
title: "Workflows and agents"
topic: agent-basics
kind: concept
summary: "Three ways to use a model: one call, a workflow where your code sets the steps, and an agent where the model does, with a café job for each."
goal: "Tell a single model call, a workflow and an agent apart by who decides the steps, and pick the level that fits a given café job."
requires: [ai-agents]
youtube: SaEl8fKpM7Y
youtubeLength: "2:44"
aliases: [agents-vs-workflows]
tags: [agents, workflows, fundamentals, design]
related: [ai-agents, agent-trade-offs, prompt-chaining, routing]
---
## Why you need it

The café's owner has a list of jobs for a model: write the specials board each morning, sort the
messages that arrive through the website, and answer customers who want to order by chat. An agent
could do all three. For the first two it would be slower, more expensive and harder to test than a
simpler program.

An agent is one of three ways to use a model in a program. This lesson compares them, so you can pick
the simplest one that does the job.

## Three levels

| Level | Who decides the next step |
|---|---|
| Single call | nobody, there is one step |
| Workflow | your code, written in advance |
| Agent | the model, while it runs |

**A single model call.** Your code sends one request and uses the reply. The specials board works like
this: send the day's items, get back three friendly lines.

**A workflow.** Your code joins several model calls, and maybe some tools, with a fixed order and fixed
branches. The model does the work inside each step.

**An agent.** The model chooses each next step, using tools inside a loop (lesson 1.1). Your code runs
the tools and sets limits.

The split between workflows and agents comes from Anthropic's 2024 article
[Building effective agents](https://www.anthropic.com/engineering/building-effective-agents). It
describes workflows as following "predefined code paths", while in an agent the model directs its own
process and tool use. Other companies draw a similar line.
[OpenAI's guide](https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf)
calls something an agent only if the model controls how the work is carried out. Microsoft's
[Agent Framework docs](https://learn.microsoft.com/en-us/agent-framework/overview/)
suggest an agent for open-ended or conversational tasks and a workflow for a process with well-defined
steps.

The word "workflow" isn't used the same way everywhere. OpenAI's guide uses it for any series of steps
that reaches a goal, including the ones an agent takes. In this course it has the narrower meaning: your
code sets the path.

## A workflow at the café

Orders, complaints and questions about opening hours all arrive through the café's website. A workflow
can handle them like this:

```flow
@steps
msg: Customer message @primary
sort: Model call 1 | which kind is it?
order: Order handling | its own prompt and tools @blue
complaint: Complaint reply | its own prompt @amber
question: Question answer | from the FAQ @green
msg -> sort
= Every message goes to the same first step.
sort -> order: order
= Your code reads the label and picks the branch.
sort -> complaint: complaint
sort -> question: question
= Three branches, all written in advance.
```

The model reads and writes, but the shape stays the same: one call that sorts the message, then one of
three branches. This pattern is called **routing**. Chapter 13 builds it and four other workflow
patterns.

Because the path is fixed, you can test each branch, you know roughly what a message costs, and when
something goes wrong you know which step to look at.

## An agent at the café

Ordering by chat is different. "Two lattes and a scone" needs a stock check and then an order. "Is
anything under €3, and can I have two of it?" needs the menu, a comparison, the stock and an order.
"Same as last time" needs a lookup in the customer's history. You could write a branch for each case, but
customers will keep finding cases you missed.

An agent handles each request by choosing steps from the tools it has. You pay for that. More steps mean
more requests, and an early mistake can carry through to the end. Lesson 1.3 looks at both costs.

> **You might think:** "An agent is the most advanced option, so it's the best one."
>
> **Actually:** the companies selling these models advise against starting there. Anthropic recommends
> the simplest solution that works, and Microsoft's docs say to write an ordinary function if one can do
> the job.

## Mixing levels

You can combine the three. The website workflow can send its "order" branch to the order assistant,
which is an agent. An agent can use a single model call as one of its tools. In chapter 14, agents pass
work to other agents.

For each job, ask who should decide the next step. If you can write the steps down today, let your code
decide. Otherwise let the model decide, inside limits you set.

## Common mistakes

- Calling every program with a model in it an agent. If your code fixes the steps, this course calls it
  a workflow, however many model calls it makes.
- Building an agent for a process that never changes. A workflow does it for less, and more predictably.
- Adding branch after branch to a workflow. If new cases keep coming, the job is probably open-ended,
  and an agent may fit better.

## Recap

- A single call is one request and one reply.
- A workflow joins several calls along a path your code sets.
- In an agent, the model chooses each step.
- Workflows are easier to predict and test. Agents handle steps you can't plan, at a higher cost.
- Pick the simplest level that does the job, and mix them where it helps.

Next, lesson 1.3 looks at what an agent costs and when it is worth it.
