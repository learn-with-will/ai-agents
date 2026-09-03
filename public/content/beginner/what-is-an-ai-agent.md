---
id: lesson-01
slug: what-is-an-ai-agent
title: "What Is an AI Agent?"
level: beginner
order: 1
duration: 16
tags:
  - foundations
  - agents
  - workflows
  - autonomy
  - overview
summary: "What an AI agent actually is — a large language model that runs in a loop, deciding for itself which tools to call to reach a goal — how that differs from a single model call and from a fixed workflow, the perceive-decide-act-observe loop at its core, and an honest look at when you do and don't need one."
---

# Learning Objectives

By the end of this lesson you will be able to:

- Define an **AI agent** in plain language and say what makes it different from a plain chatbot.
- Tell apart a **single LLM call**, a **workflow**, and an **agent** — and pick the simplest one.
- Describe the **agent loop**: perceive, decide, act, observe, repeat.
- Give an **honest** account of what agents are good at and where they fail.

# Why It Matters

"AI agent" is one of the most hyped phrases in software, and also one of the most misused. Teams call
a single prompt an "agent," ship something far more complex than the problem needs, and then wonder
why it is slow, expensive, and unpredictable. Before you build anything, you need a clear mental model
of what an agent *is*, what it *is not*, and when a much simpler design would do the job better. This
lesson is that map. Every later lesson — tools, memory, RAG, multi-agent systems — is a stop on it.

# Concept Explanation

### What an agent is

A **large language model (LLM)** is a program that, given some text, predicts more text. On its own it
only talks. An **AI agent** wraps an LLM in a **loop** and gives it **tools** — functions it can call
to observe or change the world (search a database, send an email, run code). The model then decides,
step by step, which tools to use to accomplish a goal you gave it, using the results of each step to
choose the next one. The defining trait is **autonomy over control flow**: the *model*, not your code,
decides what happens next.

### Agents vs. workflows vs. a single call

Anthropic's engineering guidance draws a useful line. Both are "agentic systems," but:

- A **single call** answers in one shot: prompt in, text out. Good for classification, summarizing,
  drafting.
- A **workflow** is a system where LLMs and tools are orchestrated through **predefined code paths**
  *you* write. The steps are fixed; the LLM fills in the blanks. Good when you already know the
  procedure.
- An **agent** is a system where the **LLM dynamically directs its own process and tool use**, keeping
  control over how it accomplishes the task. Good for open-ended problems where the steps can't be
  hard-coded in advance.

```text
Single call:   [prompt] → (LLM) → [answer]

Workflow:      [input] → (LLM) → step A → step B → (LLM) → [answer]     # you wrote the arrows

Agent:         ┌─────────────────────────────────────────┐
               │  (LLM decides) → call a tool → observe   │  ← the LLM draws its own arrows,
               └───────────────▲──────────────┬───────────┘    looping until the goal is met
                               └── repeat ─────┘
```

The rule of thumb: **use the simplest thing that works.** Reach for an agent only when the flexibility
of model-driven decisions is worth its cost in latency, money, and unpredictability.

### The agent loop

Every agent runs the same basic cycle:

1. **Perceive** — read the goal and the current context (conversation, previous results).
2. **Decide** — the LLM chooses the next action: call a tool, or produce a final answer.
3. **Act** — your code executes the chosen tool call.
4. **Observe** — feed the tool's result back into the context.
5. Repeat from step 1 until the model says it's done (or a safety limit stops it).

You'll build this exact loop by hand in Lesson 6. For now, hold the shape in your head: an agent is
**an LLM thinking in a loop with tools**.

### What agents are good (and bad) at

Agents shine on tasks that are **hard to specify step-by-step in advance** but easy to check — for
example, "investigate why this test is failing and propose a fix." They struggle when the task is
simple (a single call is cheaper and more reliable), when errors are costly and hard to catch, or when
the model lacks a capable tool for the job. An agent is only as good as the tools, context, and
guardrails you give it.

# Key Terminology

- **LLM (large language model)** — a model that predicts text from text; the "brain" of an agent.
- **Agent** — an LLM running in a loop with tools, deciding its own steps toward a goal.
- **Tool** — a function the model can call to observe or act on the world (see Lesson 5).
- **Workflow** — LLMs and tools orchestrated through code paths *you* fix in advance.
- **Autonomy** — how much the model, rather than your code, decides what happens next.
- **Agent loop** — the perceive → decide → act → observe cycle, repeated until done.
- **Environment** — everything the agent can sense and affect through its tools.

# Options and Trade-offs

| Decision | Option A | Option B | How to choose |
| -------- | -------- | -------- | ------------- |
| Design | Single LLM call | Agent | Start with a single call; add an agent only when one shot can't do it. |
| Control flow | Fixed workflow (you code the steps) | Agent (model codes the steps) | Known procedure → workflow; open-ended, unpredictable steps → agent. |
| Autonomy | Low (ask before each action) | High (act freely) | More autonomy = more capability *and* more risk; match it to the cost of a mistake. |

# Worked Example

Imagine a customer-support assistant asked: *"Where is my order #4471?"*

```text
Single call:  The LLM has no order data, so it can only guess or apologize. Not good enough.

Workflow:     You always (1) extract the order id, (2) call lookup_order, (3) format the status.
              Reliable — but it only ever does this one procedure.

Agent:        Goal + tools [lookup_order, refund, escalate_to_human].
   Perceive → "They want order #4471's status."
   Decide   → call lookup_order(4471)
   Observe  → {"status": "lost in transit"}
   Decide   → this needs a human; call escalate_to_human(...)
   Answer   → "Your order was lost in transit; I've flagged it for a specialist."
```

The agent handled a case the fixed workflow didn't anticipate (a lost order) by **choosing** a
different tool. That flexibility is the whole point — and also why it's harder to predict.

# Real World Analogy

An agent is like a **capable new intern** on their first day. You don't script their every keystroke;
you give them a goal ("resolve this customer's issue"), access to some tools (the order system, email,
a manager to escalate to), and let them figure out the steps. A **workflow**, by contrast, is a
laminated checklist taped to the desk: reliable for the exact task it covers, useless the moment
something unexpected happens. Good managers — and good engineers — reach for the checklist first and
the free-roaming intern only when the work genuinely needs judgment.

# Examples

## Example 1 — Basic: is it an agent?

A script sends one prompt — "Summarize this article" — and prints the reply. **Not an agent:** no
loop, no tools, no model-driven decisions. It's a single call. Adding a second hard-coded step
("translate the summary") makes it a **workflow**, still not an agent, because *you* decided the steps.

**Why this works:** the test for "agent" is whether the *model* chooses the next action, not whether
AI is involved.

## Example 2 — Real-world: a coding agent

A developer tells a coding assistant, "Find and fix the failing test." The assistant reads files,
runs the test suite, reads the traceback, edits a file, re-runs the tests, and repeats until they
pass — choosing each action itself. **This is an agent:** an LLM looping with tools (read, edit, run)
toward a goal whose steps weren't known in advance.

**Why this works:** the task is open-ended and self-checking (the tests say when it's done), which is
exactly where autonomy pays off.

## Example 3 — Pitfall: agent-washing a simple task

A team wraps "extract the invoice total from this PDF" in a five-tool agent with planning and memory.
It's slower, costs more, and sometimes loops or wanders — all to do what a single structured-output
call does reliably in one step.

**Why this bites:** autonomy is a cost, not a feature. Spending it on a task that doesn't need it buys
you unpredictability for extra money.

# Common Mistakes

- **Calling everything an "agent."** A prompt, a workflow, and an agent are different designs with
  different costs. Name yours honestly.
- **Reaching for an agent first.** Start with the simplest design; add autonomy only when needed.
- **Forgetting the loop can go wrong.** Without limits, an agent can loop forever, repeat actions, or
  take an expensive wrong turn. Guardrails are part of the design, not an afterthought.
- **Assuming more tools = smarter.** Tools the model can misuse add risk, not just power.

# Best Practices

- Write the **goal** in one sentence, then ask: could a single call or a fixed workflow do this? If
  yes, do that.
- Design the **loop and its limits** (max steps, budget, which actions need approval) up front.
- Give the agent the **smallest set of well-described tools** that covers the task.
- Prefer tasks that are **self-checking** (tests, validators) so the agent can tell when it's done.

# Summary

- An **AI agent** is an LLM running in a **loop** with **tools**, deciding its own steps toward a goal.
- The spectrum is **single call → workflow → agent**, by how much the *model* (vs. your code) controls
  the flow. Use the simplest one that works.
- The core cycle is **perceive → decide → act → observe**, repeated until done.
- Autonomy is powerful **and** costly: agents fit open-ended, self-checking tasks, not simple ones.

# Flash Cards

Q: In one sentence, what is an AI agent?
A: An LLM running in a loop with tools, where the model itself decides which actions to take to reach a goal.

Q: How does Anthropic distinguish a workflow from an agent?
A: A workflow orchestrates LLMs and tools through predefined code paths you write; an agent lets the LLM dynamically direct its own process and tool use.

Q: What are the four repeating steps of the agent loop?
A: Perceive the context, decide the next action, act (execute a tool), and observe the result — then repeat until done.

Q: When should you NOT build an agent?
A: When a single call or a fixed workflow can do the task; autonomy adds latency, cost, and unpredictability that simple tasks don't justify.

Q: What makes a task well suited to an agent?
A: It's open-ended (steps can't be hard-coded in advance) and self-checking (something can verify when the goal is met).

Q: Why is "more tools = smarter agent" a mistake?
A: Every tool the model can call is also something it can misuse; extra tools add risk and cost, not just capability.

# Exercises

### Easy
Write down three software features you've used recently. For each, label it a single call, a workflow,
or an agent, and justify the label in one sentence.

### Medium
Take a task you'd like to automate ("triage my inbox"). Sketch it two ways: as a fixed workflow (list
the steps) and as an agent (list the goal and the tools). Note one case the workflow would get wrong
that the agent could handle.

### Challenging
Find a product that advertises "AI agents." Read its description and decide whether it's really
agentic (the model directs its own tool use) or a marketed workflow. Cite the specific wording that
led to your conclusion, and note what evidence would change your mind.

# Further Reading

- Anthropic — *Building effective agents*: <https://www.anthropic.com/engineering/building-effective-agents>
- Anthropic — *Tool use (function calling) overview*: <https://docs.claude.com/en/docs/agents-and-tools/tool-use/overview>
- Anthropic — *Models overview*: <https://docs.claude.com/en/docs/about-claude/models/overview>
- Anthropic Cookbook: <https://github.com/anthropics/anthropic-cookbook>
