---
slug: task-decomposition
title: "Task decomposition"
topic: planning-and-reasoning
kind: concept
summary: "Break a big job into steps that an agent can finish and check, choose the right size, and change the plan when new facts arrive."
goal: "Break a goal into steps of a useful size, each with a result you can check, and say when an agent should change its plan."
requires: [planning]
youtube: k1YFIplFa8Q
youtubeLength: "2:34"
aliases: [hierarchical-task-decomposition, dynamic-replanning]
tags: [planning, decomposition, replanning, design]
related: [planning, orchestrator-workers, subagents, self-correction]
---
## Why you need it

Lesson 12.1 gave the catering agent a plan. "Do the catering order" would be a plan with one step, and it would help nobody. "Look at
the word vegan" is a step too, and a pointless one. Useful steps lie in between.

And a plan is written before the facts are known. Only when the agent checks Friday's stock does it learn that there are 6 vegan wraps
for 10 vegan guests.

> **Task decomposition:** breaking a goal into smaller tasks that can be done and checked one at a time.

## From a goal to steps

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

The numbered items go into the plan. Each one ends with something you can check. "Check Friday's stock of vegan wraps" ends with a
number. "Price the order" ends with a total that code can recompute. "Make the customer happy" ends with nothing you can check, so it
is a wish and not a step.

## How big a step should be

If a step is too big, the work inside it is hidden, and parts can go missing. If steps are too small, the list becomes longer than the
work. A practical guide is what the program can do in one go:

| Size | At the café |
|---|---|
| One tool call | check Friday's stock of lemonade |
| One model call | write the quote |
| One helper | price all the vegan options (chapter 14) |

The split also decides who can do the work. In lesson 13.4, one model call breaks a request into tasks and others carry them out. In
lesson 14.2, a helper agent takes over a whole task.

## Steps you know and steps you don't

Every catering request needs the menu and the stock. If a step is always the same, you can write it in code and not leave it to the
model (lesson 1.2).

Other steps appear along the way. Nobody could know about the missing vegan wraps before the stock check. That is where an agent is
useful, and it has to be allowed to change its plan. The instructions from lesson 12.1 say so: "If a step turns up a problem (an item
runs short), change the plan instead of carrying on."

> **Replanning:** changing the remaining steps when a result shows that the plan no longer fits.

Three kinds of result should lead to a new plan:

- something is missing: stock, time or money;
- something failed: a tool returned an error;
- something changed: the customer adds "and a cake".

After the shortage, "Draft the quote" might become "Ask the customer how to cover the 4 vegan guests without a wrap".

> **You might think:** "A good agent sticks to its plan."
>
> **Actually:** a plan is a guess from before the facts were in. An agent that carries on regardless will promise ten vegan wraps.

## Try it

Look at the run in lesson 12.1, or your own. For each step, ask: could I check that this was done? Then change the request to "Lunch for
40, all of them vegan" and see whether the agent changes its plan when the wraps run short, or just carries on.

## Common mistakes

- Steps without a result you can check, such as "handle the vegan guests".
- Too many tiny steps. The plan then costs more than the work.
- Instructions that never mention changing the plan. Many models will finish the old one.
- Letting the model plan steps that are always the same. Put those in code.

## Recap

- Task decomposition breaks a goal into steps that can be done and checked one at a time.
- A good step is about one tool call, one model call or one helper's job.
- Put steps you know in advance into code, and let the agent find the others.
- Shortages, failures and changes are reasons to replan.

Next, lesson 12.3 looks at the research idea behind reasoning between steps.

Source for agents and fixed steps, checked 22 December 2026: Anthropic's
[Building effective agents](https://www.anthropic.com/engineering/building-effective-agents). The idea of dividing a task before solving it
is tested in [Plan-and-Solve Prompting](https://arxiv.org/abs/2305.04091).
