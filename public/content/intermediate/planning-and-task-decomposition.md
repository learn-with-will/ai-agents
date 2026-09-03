---
id: lesson-13
slug: planning-and-task-decomposition
title: "Planning and Task Decomposition"
level: intermediate
order: 13
duration: 20
tags:
  - planning
  - decomposition
  - subtasks
  - replanning
  - reasoning
summary: "How agents tackle work too big for a single step — breaking a goal into sub-tasks, the choice between planning up front and interleaving reasoning with action, tracking a task list, replanning when steps fail, and the discipline of not over-planning simple work or trusting a plan blindly."
---

# Learning Objectives

By the end of this lesson you will be able to:

- Explain why **decomposing** a complex goal into steps improves reliability.
- Compare **plan-then-execute** with **interleaved** reasoning and acting.
- Track a **task list** and **replan** when reality diverges from the plan.
- Avoid over-planning and know when a plan is untrustworthy.

# Why It Matters

The agent loop (Lesson 6) can handle one step at a time, but many real goals — "migrate this service,"
"research and write a report" — are too big to solve in a single leap. Without structure, an agent
wanders, forgets sub-goals, or does them in a broken order. **Planning and decomposition** give the
agent a backbone: a set of smaller, checkable steps. It's the difference between an agent that flails
on hard tasks and one that makes steady progress.

# Concept Explanation

### Why decompose

Breaking a goal into sub-tasks helps for the same reasons it helps humans: each piece is **simpler**
(fewer ways to go wrong), the pieces can be **ordered** and **checked** individually, and progress is
**visible**. A model asked to write a 20-page report in one shot does worse than one that outlines,
drafts each section, then assembles — the classic **prompt-chaining** pattern.

### Plan-then-execute vs. interleaved

Two shapes:

- **Plan-then-execute** — the agent first produces an explicit plan (a numbered list of steps), then
  carries them out. Good when the steps are knowable up front; the plan is inspectable and steerable.
- **Interleaved (reason-and-act)** — the agent reasons a little, acts, observes, and decides the next
  step on the fly. This is the default agent loop; it adapts naturally to what it finds.

```text
Plan-then-execute:   [make plan: 1,2,3] → do 1 → do 2 → do 3
Interleaved:         think → act → observe → think → act → …    (plan emerges as it goes)
```

Many agents combine them: sketch a rough plan, then execute it step-by-step, **replanning** when a step
reveals something new.

### Tracking and replanning

For multi-step work, have the agent maintain a **task list** (a TODO it can read and update) so it
doesn't lose track across a long context. Crucially, plans meet reality: a step fails, a tool returns
something unexpected, an assumption was wrong. A good agent **replans** — updates the remaining steps
rather than marching off a cliff. Treat the plan as a living hypothesis, not a contract.

### Don't over-plan

Planning is a cost. For a one-step task, an elaborate plan is wasted tokens and latency — just do it.
And a plan is only as good as the model's understanding: it can invent steps that reference tools that
don't exist or skip a necessary one. Keep plans **grounded in the real tools and constraints**, and
prefer the *smallest* plan that organizes the work.

# Key Terminology

- **Task decomposition** — breaking a goal into smaller, ordered sub-tasks.
- **Plan-then-execute** — produce an explicit plan first, then carry it out.
- **Interleaved reasoning (reason-and-act)** — decide each next step during execution.
- **Prompt chaining** — feeding one step's output into the next as a fixed sequence.
- **Task list / TODO** — a tracked list of steps the agent updates as it works.
- **Replanning** — revising remaining steps when a step fails or reveals new information.

# Options and Trade-offs

| Decision | Option A | Option B | How to choose |
| -------- | -------- | -------- | ------------- |
| Structure | Plan up front | Interleave step-by-step | Plan when steps are knowable and worth inspecting; interleave for exploratory tasks. |
| Adaptivity | Fixed plan | Replan as you go | Replanning suits changing conditions; a fixed plan only fits stable, well-understood tasks. |
| Granularity | Few big steps | Many small steps | Small steps are checkable but add overhead; size steps to what you can verify. |

# Worked Example

Goal: *"Write a competitive analysis of three products."* A decomposed approach:

```text
Plan:
  1. For each product: gather features, pricing, reviews (tool: web_search / fetch)
  2. Summarize each product into a structured profile
  3. Compare across a common set of dimensions
  4. Write the analysis with a recommendation

Execute step 1 → discover product C was discontinued.
Replan: drop C, add "find a comparable alternative" → continue.
```

Each step is simpler and checkable, the order is sensible, and the agent **replanned** when it learned
C was discontinued instead of writing a report about a dead product. That adaptivity is what separates a
robust agent from a brittle script.

# Real World Analogy

Planning is what a **project manager** does with a big project: break it into a work-breakdown
structure, sequence the tasks, and track them on a board. But every experienced PM knows the first plan
never survives contact with reality — a supplier is late, a requirement changes — so they **replan**
weekly rather than clinging to the original Gantt chart. And no PM writes a 12-phase plan to change a
light bulb. Structure the work to fit the work.

# Examples

## Example 1 — Basic: outline then write

Asked for an essay, the agent first produces an outline, then writes each section from it. The result is
more coherent and complete than a single-shot draft.

**Why this works:** decomposition lets the model focus on one manageable piece at a time — the
prompt-chaining pattern.

## Example 2 — Real-world: a coding agent that replans

A coding agent plans "add feature → write tests → run suite." Running the suite reveals an unrelated
failing test; it replans to "fix the flaky test first," then resumes. It reached the goal by adapting
the plan mid-flight.

**Why this works:** interleaving execution with replanning lets the agent handle surprises that a fixed
plan couldn't anticipate.

## Example 3 — Pitfall: a rigid or hallucinated plan

An agent commits to a 7-step plan, one step of which calls a `deploy()` tool it doesn't actually have.
It follows the plan anyway, "pretending" the step succeeded, and produces a broken result.

**Why this bites:** a plan is a hypothesis, not truth. Ground plans in real tools, verify each step
actually happened, and replan when one can't.

# Common Mistakes

- **Over-planning simple tasks.** Elaborate plans for one-step jobs waste tokens and time.
- **Rigid plans.** Refusing to replan when a step fails leads the agent off a cliff.
- **Hallucinated steps.** Plans can reference nonexistent tools or skip necessary ones; ground them.
- **No progress tracking.** On long tasks, an agent without a task list loses track of what's done.

# Best Practices

- **Decompose** complex goals into simple, checkable, ordered steps.
- Keep a **task list** the agent updates; verify each step actually completed.
- **Replan** when steps fail or reveal new information — treat the plan as a hypothesis.
- **Right-size** the planning to the task; ground every step in real tools and constraints.

# Summary

- **Decomposition** turns a hard goal into simpler, ordered, checkable sub-tasks.
- **Plan-then-execute** suits knowable steps; **interleaved reasoning** adapts as it goes — often
  combined.
- Track a **task list** and **replan** when reality diverges; a plan is a hypothesis.
- Don't **over-plan** simple work, and keep plans **grounded** in real tools.

# Flash Cards

Q: Why decompose a complex goal into sub-tasks?
A: Each piece is simpler and less error-prone, the pieces can be ordered and checked individually, and progress becomes visible — much like breaking down a project.

Q: What's the difference between plan-then-execute and interleaved reasoning?
A: Plan-then-execute produces a full plan up front and then carries it out; interleaved reasoning decides each next step during execution, adapting to what it observes.

Q: What is replanning and why does it matter?
A: Revising the remaining steps when a step fails or reveals new information; it matters because a first plan rarely survives contact with reality, and a rigid plan leads the agent astray.

Q: Why is over-planning a mistake?
A: Planning costs tokens and latency; for simple, one-step tasks an elaborate plan is wasted effort — you should just do the task.

Q: Why treat a plan as a hypothesis rather than a contract?
A: The model can misjudge the task or invent steps (even referencing tools that don't exist), so each step must be verified and the plan revised when it doesn't hold.

Q: What is prompt chaining?
A: A pattern where a task is split into a fixed sequence of steps and each step's output feeds the next — e.g. outline, then draft, then assemble.

# Exercises

### Easy
Take a multi-part goal ("organize a small event") and write a 4–6 step plan. Mark which steps depend on
earlier ones.

### Medium
Write a prompt that asks the model to first output a numbered plan and then execute it step by step.
Run it on a task and note whether the explicit plan improved the result over a single-shot attempt.

### Challenging
Design an agent that maintains a task list and replans. Specify how it marks steps done, how it detects
a failed step, and the rule it uses to revise the plan. Then walk through a scenario where a mid-task
discovery forces a replan.

# Further Reading

- Anthropic — *Building effective agents* (workflow patterns): <https://www.anthropic.com/engineering/building-effective-agents>
- Anthropic — *Extended / adaptive thinking*: <https://docs.claude.com/en/docs/build-with-claude/thinking>
- Anthropic Cookbook — *Agents*: <https://github.com/anthropics/anthropic-cookbook>
- Anthropic — *Tool use overview*: <https://docs.claude.com/en/docs/agents-and-tools/tool-use/overview>
