---
slug: task-decomposition
title: "Task decomposition"
topic: planning-and-reasoning
kind: concept
summary: "How to break a big goal into sub-tasks an agent can finish and check, and how to replan when a step fails or new facts arrive."
goal: "Break a goal into sub-tasks of the right size, each with a checkable result, and replan when a result changes what the plan assumed."
requires: [planning]
aliases: [hierarchical-task-decomposition, dynamic-replanning]
tags: [planning, decomposition, replanning, design]
related: [planning, orchestrator-workers, subagents, self-correction]
---
## Why you need it

> **Key idea:** a plan is only as good as its **steps**.

Lesson 12.1 gave the catering agent a plan tool. But "write a plan" leaves the hard part open:
which steps? "Do the catering order" is one step and useless. "Look at the word 'vegan'" is a step
and pointless. Somewhere between is a list of steps an agent can actually finish, one at a time,
and know when each one is done.

And plans meet reality. On the first catering run, the agent learned that only 6 vegan wraps can
be ready on Friday, with 10 vegan guests to feed. A plan that can't change at that moment either
promises food the café can't make or stops in confusion.

## Goals, sub-goals and steps

> **Key idea:** split until each step has **one** result you can check.

Breaking a goal into smaller parts is called **task decomposition**. Doing it in levels (a goal,
the sub-goals it needs, the steps for each) is hierarchical decomposition. Here is the catering
request broken down that way:

```tree
Lunch for 40 on Friday, 10 vegan
  Know what we can serve
    [1] Read the catering menu | prices, vegan or not
    [2] Check Friday stock | one call per item
  Cover every guest
    [3] Mains for 30 guests | stock allows it?
    [4] Vegan mains for 10 | stock allows it?
  Answer the customer
    [5] Price the order | checked by code (12.4)
    [6] Send the quote or a question
```

The leaves are the steps that go in the plan. Each one passes a simple test: it ends in **one
result you could check**. "Check Friday stock of vegan wraps" ends in a number. "Price the order"
ends in a total that code can recompute (lesson 12.4). "Make the customer happy" ends in nothing
checkable, so it's not a step; it's what the steps are for.

## The right size

> **Key idea:** a step should fit **one** tool call, one model call, or one helper.

Steps that are too big hide work inside them, and the agent skips parts. Steps that are too small
turn a plan into noise: twenty ticks for a two-minute job. A useful guide for agents is to size a
step to one unit of work the system can do:

| Size | Example at the café |
|---|---|
| One tool call | check Friday stock of lemonade |
| One model call | write the quote for the customer |
| One helper or subagent | price all the vegan options (chapter 14) |

That last row is where decomposition leads next. Anthropic's *Building effective agents* describes
a workflow in which "a central LLM dynamically breaks down tasks, delegates them to worker LLMs, and
synthesizes their results" (lesson 13.4). The decomposition is the same; only who carries out each
step changes.

## Fixed plans and changing plans

> **Key idea:** decide up front what you **can**; decide on the way what you can't.

Some sub-tasks are known before the agent starts. Every catering request needs the menu and stock,
so those steps can even be fixed in code. Others only appear once a result comes in: nobody knew
there would be a vegan shortage until `friday_stock` said so. Anthropic's guide puts the line in
the same place: use agents when "it's difficult or impossible to predict the required number of
steps".

So good plans have a fixed start and an open end. The agent writes the steps it can foresee, and the
system prompt tells it what to do when a result surprises it. The café's prompt from lesson 12.1
says: "If a step turns up a problem (an item runs short), change the plan instead of carrying on."

## Replanning

> **Key idea:** when a result breaks an **assumption**, the plan changes before the next step.

Here is the moment from the stand-in run in lesson 12.1. Before checking stock, the plan ended with
"Draft the quote". Then:

```text
  [tool] friday_stock {'item': 'vegan wrap'}
         -> 6 portions of vegan wrap can be ready on Friday.
  [tool] update_plan {'steps': [...]}
         -> Plan saved, 3 of 5 steps left:
- [x] Read the catering menu
- [x] Check Friday stock of vegan mains
- [ ] Check Friday stock of the other mains
- [ ] Check Friday stock of lemonade
- [ ] Ask the customer how to cover the 4 vegan guests without a wrap
```

The last step changed: instead of drafting a quote that couldn't be met, the agent now plans to ask
a question. The run continued with the remaining checks and ended with that question (Claude's
wording was scripted for this run; a real run phrases it its own way):

```text
We can do lunch for 40 on Friday, but only 6 vegan wraps can be ready, and you need 10 vegan mains. Could 4 of your vegan guests have two fruit cups instead, or would another day suit you?
```

Three kinds of result should trigger a replan: a **shortage** (stock, time, money), a **failure** (a
tool returned an error), and **new information** (the customer adds "and a cake"). Writing these into
the system prompt helps the model notice them.

> **You might think:** "A good agent sticks to its plan."
>
> **Actually:** a plan is a guess made before the facts were in. Anthropic's guide says agents need
> "'ground truth' from the environment at each step (such as tool call results or code execution) to
> assess its progress". Changing the plan when that ground truth disagrees is the point.

## Common mistakes

- **Steps without a checkable result.** "Handle the vegan guests" can't be ticked honestly; "check
  vegan stock" can.
- **Too many tiny steps.** A plan longer than the work wastes tokens and hides the important steps.
- **Plans that can't change.** If the prompt never mentions replanning, the agent tends to finish the
  old plan even when it no longer makes sense.
- **Replanning without saying so.** Make every change go through the plan tool, so staff can see what
  changed and why.

## Recap

- Task decomposition splits a goal into sub-goals and steps; the leaves go in the plan.
- A good step ends in one result you can check.
- Size steps to one tool call, one model call or one helper.
- Plan up front what you can; let the agent add steps when results surprise it.
- Replan on shortages, failures and new information, and record each change in the plan.

**You now know how to break a job into steps and change the plan when the facts change.** Next,
lesson 12.3 looks at ReAct, the research idea behind reasoning between steps.
