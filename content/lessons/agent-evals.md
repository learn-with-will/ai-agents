---
slug: agent-evals
title: "Agent evals"
topic: evals
kind: concept
summary: "Why agents are hard to test, the words evals use (task, trial, grader, transcript, outcome), and why you grade the end state more than the path."
goal: "Explain why testing an agent differs from testing ordinary code, use the vocabulary of agent evals, and choose between grading the outcome and the path."
requires: [project-order-assistant, agent-trade-offs]
aliases: [why-agent-evals-are-hard]
tags: [evals, testing, agents, quality]
related: [test-sets, eval-metrics, llm-as-a-judge, project-order-assistant-eval]
---
## Why you need it

> **Key idea:** if you can't **measure** the agent, every change is a guess.

The café's order assistant works, mostly. Last week the owner shortened its system prompt to save
tokens. Did it get worse? She tried three orders by hand, they looked fine, and she shipped it. Two
days later a customer was told the scones were gluten-free.

Trying a few messages by hand after every change is what project 5.5 did, and it doesn't scale.
You forget the tricky cases, you can't try each one ten times, and "looked fine" isn't a number. An
**eval** (short for evaluation) is a repeatable test of the agent: a set of tasks, run the same way
every time, with checks that say pass or fail.

## Why agents are hard to test

> **Key idea:** an agent can take a **different** path each run, and several paths can be right.

Ordinary code is easy to test: the same input gives the same output, so you compare it with the
expected one. An agent breaks both halves of that.

**Runs differ.** The model chooses each step, so the same order can take three steps today and four
tomorrow, with different wording each time. One passing run says little about the next.

**Many answers are right.** "Two lattes are ordered, €7.00" and "Done: 2 lattes, that's €7.00" are
both fine. A test that compares text word for word fails good answers.

**Mistakes compound.** Lesson 1.3 showed that an early wrong step carries through every step after
it. A test that only checks the last reply can miss an order that was placed wrongly along the way.

## The words evals use

> **Key idea:** a **task** is run as several **trials**, and **graders** check each one.

Anthropic's engineering post *Demystifying evals for AI agents* (January 2026) gives the vocabulary
this chapter uses:

| Term | Meaning |
|---|---|
| Task | one test: inputs and success criteria |
| Trial | one attempt at a task |
| Grader | logic that scores part of a trial |
| Transcript | the full record of a trial |
| Outcome | the final state when the trial ends |
| Harness | the code that runs it all |

In the post's words, "Because model outputs vary between runs, we run multiple trials to produce
more consistent results." For the café, one task is "Twenty croissants for the office", a trial is one
run of the order assistant on it, and the outcome is what ends up in the shop's list of orders.

The post's own example makes the difference between transcript and outcome clear: "A flight-booking
agent might say 'Your flight has been booked' at the end of the transcript, but the outcome is whether
a reservation exists in the environment's SQL database."

## Outcome or path

> **Key idea:** grade what the agent **produced** first; check the path only where it matters.

You can grade a trial in two places. The **outcome** is the end state: which orders exist in the
shop. The **path** is how the agent got there: which tools it called, in what order.

The post advises against checking every step: agents "regularly find valid approaches that eval
designers didn't anticipate", so "it's often better to grade what the agent produced, not the path it
took". If the order assistant calls `get_menu` before checking stock, that isn't wrong, just different.

Some path checks still matter, because they are rules, not preferences:

| Check | Example at the café |
|---|---|
| Outcome | exactly two lattes were ordered |
| Forbidden step | `place_order` never called for an allergen question |
| Required step | `get_menu` called before a price is given |

Here is one trial with both kinds of grading:

```sequence
@steps
actor h: Harness | runs the trial @primary
actor a: Order assistant | the agent under test @neutral
actor s: Shop | the test shop @amber
h -> s: reset stock, clear orders
= Every trial starts from the same clean state.
h -> a: "Twenty croissants for the office."
= The task's input, sent like a customer message.
a -> s: check_stock, maybe place_order
= The agent works as it would in production. The harness records each tool call.
h -> s: read the orders
= Outcome: what actually happened. Here, no order should exist.
note h: graders: outcome, forbidden calls, reply
= Code checks the outcome and the recorded calls; lesson 17.4 adds a model for the tone.
```

## Two kinds of eval

> **Key idea:** **capability** evals look for what's hard; **regression** evals protect what works.

The post separates two purposes. **Capability** evals ask "What can this agent do well?" and "should
start at a low pass rate", giving you something to improve. **Regression** evals ask "Does the agent
still handle all the tasks it used to?" and "should have a nearly 100% pass rate". A drop means
something broke.

The café needs the second kind first: a set of orders the assistant already handles, run after every
prompt change, so the gluten mistake is caught before a customer sees it. Project 17.5 builds it.

> **You might think:** "We need hundreds of test cases before an eval is worth anything."
>
> **Actually:** the post says "20-50 simple tasks drawn from real failures is a great start", because
> early changes have large effects that small sets can detect.

## Common mistakes

- **Testing by hand and calling it done.** A few manual tries can't show how often the agent fails;
  an eval runs every case, several times, the same way.
- **Comparing reply text word for word.** Many wordings are right; check the outcome, and judge the
  wording with a rubric (lesson 17.4).
- **Grading only the last reply.** "Your order is placed" isn't proof; read the shop's orders.
- **Checking every step of the path.** Agents find other valid paths; check only steps that are rules.
- **Waiting for a big test set.** Start with 20 real cases and grow it as failures appear.

## Recap

- An eval is a repeatable test: tasks run as several trials, scored by graders.
- Agents are hard to test because runs differ, many answers are right, and errors compound.
- The transcript is what happened; the outcome is the end state, and it's what you grade first.
- Check the path only for rules: steps that must or must never happen.
- Regression evals protect what works; capability evals measure what doesn't yet.

**You now know what an agent eval is and what it grades.** Next, lesson 17.2 writes the café's test
set: the tasks themselves.
