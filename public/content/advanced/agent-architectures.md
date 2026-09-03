---
id: lesson-17
slug: agent-architectures
title: "Agent Architectures and Workflow Patterns"
level: advanced
order: 17
duration: 22
tags:
  - architecture
  - workflows
  - routing
  - orchestrator-workers
  - patterns
summary: "The reusable building blocks for structuring agentic systems — prompt chaining, routing, parallelization, orchestrator-workers, and evaluator-optimizer — what each is good for, how they compose, and the guiding principle to start with the simplest workflow and add autonomy only when the task demands it."
---

# Learning Objectives

By the end of this lesson you will be able to:

- Recognize the five common **workflow patterns** and what each is for.
- Choose a pattern (or an autonomous agent) that fits a task.
- **Compose** patterns into larger systems.
- Apply the principle of **starting simple** and adding complexity deliberately.

# Why It Matters

You now know the pieces — prompts, tools, loops, memory, evaluation. **Architecture** is how you arrange
them. Anthropic's guidance identifies a handful of proven patterns that solve most real problems, and
knowing them keeps you from either under-building (a fragile single prompt) or over-building (a
free-roaming agent where a three-step pipeline would be more reliable and cheaper). These patterns are
the vocabulary experienced builders use to design agentic systems.

# Concept Explanation

### Workflows vs. agents, revisited

Recall Lesson 1: **workflows** orchestrate LLMs through code paths you define; **agents** let the model
direct itself. Most of the patterns below are *workflows* — more predictable and cheaper — and you
should prefer them until a task genuinely needs an agent's open-ended autonomy.

### The five patterns

- **Prompt chaining** — split a task into a fixed sequence of steps, each step's output feeding the
  next (outline → draft → polish). Add checks ("gates") between steps. Best when the task decomposes
  cleanly and predictably.
- **Routing** — classify the input, then send it to a specialized handler (billing vs. technical
  support; easy → cheap model, hard → capable model). Best when inputs fall into distinct categories.
- **Parallelization** — run subtasks at the same time and combine results. Two flavors: **sectioning**
  (split into independent parts) and **voting** (run the same task several times and aggregate). Best
  for speed or for reducing variance.
- **Orchestrator-workers** — a central LLM **dynamically** breaks a task into subtasks, delegates each
  to a worker, and synthesizes the results. Best when the subtasks aren't known in advance.
- **Evaluator-optimizer** — one call generates, another critiques against criteria, loop until it
  passes (Lesson 14). Best when you have clear evaluation criteria and iteration helps.

```text
Chaining:      A → B → C
Routing:       classify → { billing | technical | sales }
Parallel:      ┌ B1 ┐
           A → ┤ B2 ├ → combine
               └ B3 ┘
Orchestrator:  orchestrator → spawn workers dynamically → synthesize
Evaluator:     generate ⇄ evaluate  (loop)
```

### Choosing and composing

Match the pattern to the task's shape: predictable steps → chaining; distinct categories → routing;
independent parts or variance reduction → parallelization; unknown subtasks → orchestrator-workers;
clear criteria + iteration → evaluator-optimizer. And they **compose**: a router can send a request into
a chain; an orchestrator's workers can each be evaluator-optimizer loops. Build the smallest arrangement
that solves the problem, then add structure only where measurement shows you need it.

# Key Terminology

- **Prompt chaining** — a fixed sequence of steps, each feeding the next.
- **Routing** — classifying input and dispatching to a specialized handler.
- **Parallelization** — running subtasks concurrently (sectioning) or repeatedly (voting).
- **Orchestrator-workers** — a central LLM dynamically delegates subtasks to workers.
- **Evaluator-optimizer** — a generate/critique loop against explicit criteria.
- **Gate** — a check between chained steps that must pass to continue.

# Options and Trade-offs

| Decision | Option A | Option B | How to choose |
| -------- | -------- | -------- | ------------- |
| Predictable steps | Prompt chaining (workflow) | Autonomous agent | Chaining is more reliable and cheaper when steps are known; agent only when they aren't. |
| Subtasks | Fixed (sectioning) | Dynamic (orchestrator-workers) | Sectioning when parts are known up front; orchestrator when the model must decide them. |
| Structure | Single pattern | Composed patterns | Start with one; compose only when a single pattern can't express the task. |

# Worked Example

A content pipeline that turns a topic into a published article:

```text
Route by content type → { blog | changelog | FAQ }        (routing)
  For "blog":
    outline → draft → SEO pass → final                    (prompt chaining, with a gate after outline)
    draft step uses generate ⇄ evaluate against a style rubric   (evaluator-optimizer)
Fan out image + summary generation in parallel, then combine.   (parallelization)
```

No single free-roaming agent here — just composed **workflows**, each predictable and testable. The
result is cheaper, more reliable, and easier to debug than one autonomous agent doing everything, and
each stage can be evaluated on its own (Lesson 16).

# Real World Analogy

These patterns map onto how **organizations** get work done. **Prompt chaining** is an assembly line
(each station adds to the last). **Routing** is a receptionist directing visitors to the right
department. **Parallelization** is handing copies of a task to several people and merging their work.
**Orchestrator-workers** is a manager who breaks a project into assignments on the fly and integrates
the results. **Evaluator-optimizer** is the writer-and-editor pair. A good company doesn't make every
task a free-roaming project — it uses the simplest structure that fits, and so should you.

# Examples

## Example 1 — Basic: routing

A support system classifies each ticket and routes it: password issues to a reset workflow, billing to
a billing handler, everything else to a general agent. Each handler is simpler and more reliable than
one do-everything prompt.

**Why this works:** distinct input categories map cleanly to specialized handlers, improving accuracy
and letting you optimize each path.

## Example 2 — Real-world: orchestrator-workers

A coding agent faces "add feature X across the codebase." An orchestrator identifies the files to
change (not known in advance), spawns a worker per file, and synthesizes the edits into a coherent
change set.

**Why this works:** the subtasks depend on the codebase, so they must be decided dynamically — exactly
what orchestrator-workers is for.

## Example 3 — Pitfall: an agent where a workflow would do

A team builds a fully autonomous agent to "process invoices," which sometimes wanders or loops. The
task is actually a fixed sequence — extract → validate → enter — that a simple chain does faster,
cheaper, and predictably.

**Why this bites:** autonomy adds cost and unpredictability. When the steps are known, a workflow beats
an agent.

# Common Mistakes

- **Defaulting to an autonomous agent.** Prefer a workflow when the steps are predictable.
- **Forcing one pattern.** Some tasks need composition; others are simpler than the pattern you reached
  for.
- **No gates in a chain.** Without checks between steps, an early error propagates to the end.
- **Orchestrating when sectioning would do.** Dynamic delegation is overhead if the subtasks are fixed.

# Best Practices

- **Match the pattern to the task's shape**; prefer workflows over agents when steps are known.
- **Add gates** between chained steps to catch errors early.
- **Compose** patterns for complex systems, but start with the smallest that works.
- **Evaluate each stage** independently so you know where quality comes from (Lesson 16).

# Summary

- Five reusable patterns cover most agentic systems: **prompt chaining, routing, parallelization,
  orchestrator-workers, and evaluator-optimizer.**
- Most are **workflows** (predictable, cheaper); use an **autonomous agent** only when steps can't be
  predefined.
- Patterns **compose** — routers into chains, workers as loops.
- **Start simple** and add structure only where measurement justifies it.

# Flash Cards

Q: What is the routing pattern?
A: Classifying the input and dispatching it to a specialized handler — e.g. billing vs. technical support, or easy requests to a cheap model and hard ones to a capable model.

Q: When should you use orchestrator-workers instead of fixed sectioning?
A: When the subtasks aren't known in advance and a central LLM must decide them dynamically, then delegate and synthesize — versus sectioning, where the independent parts are known up front.

Q: What is prompt chaining?
A: Splitting a task into a fixed sequence of steps where each step's output feeds the next, often with a gate (check) between steps to catch errors early.

Q: Why prefer a workflow over an autonomous agent when possible?
A: Workflows follow code paths you define, so they're more predictable, cheaper, and easier to test; an agent's open-ended autonomy adds cost and unpredictability you only want when steps can't be predefined.

Q: What are the two flavors of parallelization?
A: Sectioning (split a task into independent parts run concurrently) and voting (run the same task several times and aggregate to reduce variance).

Q: What does it mean that patterns compose?
A: You can nest them — a router can dispatch into a chain, and an orchestrator's workers can each run an evaluator-optimizer loop — building complex systems from simple, testable pieces.

# Exercises

### Easy
For three tasks you can think of, name which pattern fits best (chaining, routing, parallelization,
orchestrator-workers, or evaluator-optimizer) and why.

### Medium
Design a routing workflow for customer messages with at least three categories, and describe the
specialized handler for each. Note how you'd evaluate the classifier separately.

### Challenging
Take a task currently built as one autonomous agent and redesign it as composed workflows (e.g. routing
+ chaining + a gate). Argue where this is more reliable and cheaper, and where — if anywhere — real
autonomy is still needed.

# Further Reading

- Anthropic — *Building effective agents* (the patterns): <https://www.anthropic.com/engineering/building-effective-agents>
- Anthropic Cookbook — *Agent patterns*: <https://github.com/anthropics/anthropic-cookbook>
- Anthropic — *Tool use overview*: <https://docs.claude.com/en/docs/agents-and-tools/tool-use/overview>
- Anthropic — *Managed Agents*: <https://docs.claude.com/en/docs/managed-agents/overview>
