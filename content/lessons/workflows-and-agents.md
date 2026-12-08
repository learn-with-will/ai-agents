---
slug: workflows-and-agents
title: "Workflows and agents"
topic: agent-basics
kind: concept
summary: "Three ways to use a model: one call, a workflow where your code sets the steps, and an agent where the model does, with a café job for each."
goal: "Tell a single model call, a workflow and an agent apart by who decides the steps, and pick the level that fits a given café job."
requires: [ai-agents]
aliases: [agents-vs-workflows]
tags: [agents, workflows, fundamentals, design]
related: [ai-agents, agent-trade-offs, prompt-chaining, routing]
---
## Why you need it

> **Key idea:** "use AI" can mean three very **different** programs.

The café's owner has a list of jobs for a model: write the specials board each morning, sort the
messages that arrive through the website, answer customers who want to order by chat. It's
tempting to build an agent for all of them, because agents are what everyone talks about.

But an agent is only one of three ways to put a model to work, and the most expensive one. Each
job on the list fits a different level. Knowing the three levels, and what separates them, saves
you from building a complicated system where a single request would do.

## Three levels

> **Key idea:** the levels differ in **who** decides the steps.

**A single model call.** Your code sends one request and uses the reply. There are no steps to
decide. Writing the specials board is this: send the day's items, get back three friendly lines.

**A workflow.** Several model calls (and maybe tools), joined by your code in a fixed order with
fixed branches. Your code decides what happens next; the model does the work inside each step.

**An agent.** The model decides what happens next, one step at a time, using tools inside a loop
(lesson 1.1). Your code runs the tools and enforces limits, but it doesn't choose the path.

Anthropic's guide *Building effective agents* (December 2024) draws the same line. It calls both
kinds "agentic systems", then separates them:

- **Workflows** "are systems where LLMs and tools are orchestrated through predefined code paths."
- **Agents** "are systems where LLMs dynamically direct their own processes and tool usage,
  maintaining control over how they accomplish tasks."

| Level | Who decides the next step |
|---|---|
| Single call | nobody: there is one step |
| Workflow | your code, written in advance |
| Agent | the model, while it runs |

## The building block

> **Key idea:** all three levels start from one **augmented** model call.

The same guide calls its basic building block the **augmented LLM**: "an LLM enhanced with
augmentations such as retrieval, tools, and memory". In plain words, a model call that can look
things up (in the café's documents, chapter 10), use tools (chapter 4) and remember things
(chapter 9).

A single call uses one of these blocks. A workflow joins several of them with code. An agent puts
one in a loop and lets it steer. So everything you learn about making one call good (clear prompts,
good tool descriptions) pays off at every level.

## A workflow at the café

> **Key idea:** in a workflow, the **path** is written in your code before anything runs.

Messages arrive through the café's website: orders, complaints, questions about opening hours. A
workflow can handle them like this:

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

The model does the reading and writing, but the shape never changes: one sorting call, then one of
three branches. That's a workflow pattern called **routing**. Chapter 13 builds it, along with four
others from the same guide: chaining, parallel calls, orchestrator and workers, a writer with a
checker.

Because the path is fixed, a workflow is predictable. You can test each branch, you know roughly
what each message costs, and when something goes wrong you know which step to look at.

## An agent at the café

> **Key idea:** an agent is for jobs where the steps **can't** be written in advance.

Ordering by chat is different. "Two lattes and a scone" needs a stock check before the order. "Is
anything vegan, and can I have two of it?" needs the menu, then a judgement, then stock, then an
order. "Same as last time" needs a memory lookup first. You could try to write a branch for every
case, but customers will always find one you missed.

The guide's advice matches: agents suit "open-ended problems where it's difficult or impossible to
predict the required number of steps, and where you can't hardcode a fixed path." An agent handles
each request by choosing its own steps from the tools it has.

The price is in the same sentence of the guide: "The autonomous nature of agents means higher
costs, and the potential for compounding errors." Lesson 1.3 looks at those costs.

> **You might think:** "An agent is the more advanced choice, so it's the better one."
>
> **Actually:** Anthropic's guide recommends "finding the simplest solution possible, and only
> increasing complexity when needed", and notes this "might mean not building agentic systems at all."

## Mixing levels

> **Key idea:** real systems **combine** levels.

The levels aren't rival products; they nest. The café's website workflow can send its "order"
branch to the order assistant agent. An agent can use a single, cheap model call as one of its
tools. Chapter 14 goes further, with agents that hand work to other agents.

The question to ask for each job is the same: who should decide the next step? If you can write it
down today, let your code decide. If you can't, let the model decide, inside limits you set.

## Common mistakes

- **Calling every system with a model in it an agent.** If your code fixes the steps, it's a
  workflow, however many model calls it makes.
- **Building an agent for a fixed process.** If the steps never change, a workflow does the job
  more cheaply and predictably.
- **Writing a workflow with endless branches.** When you keep adding `if` statements for new cases,
  the job is probably open-ended, and an agent may fit better.

## Recap

- A single call is one request and one reply; a workflow joins calls along a path your code fixes;
  an agent lets the model choose each step.
- Anthropic's definitions: workflows use "predefined code paths"; agents "dynamically direct their
  own processes and tool usage".
- All three are built from the augmented LLM: a model call with retrieval, tools and memory.
- Workflows are predictable and easier to test; agents handle steps you can't predict, at a higher cost.
- Pick the simplest level that does the job, and mix levels where it helps.

**You now know the three levels and what separates them.** Next, lesson 1.3 weighs what an agent
costs against what it gives, so you can decide when one is worth building.
