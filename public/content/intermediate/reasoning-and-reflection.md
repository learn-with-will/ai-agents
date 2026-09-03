---
id: lesson-14
slug: reasoning-and-reflection
title: "Reasoning and Reflection"
level: intermediate
order: 14
duration: 20
tags:
  - reasoning
  - reflection
  - self-critique
  - evaluator-optimizer
  - verification
summary: "How agents think harder and check themselves — using adaptive thinking and effort to reason before acting, the reflection and evaluator-optimizer patterns where an agent critiques and revises its own work, why self-critique must be grounded in real evidence, and when the extra thinking is worth its cost."
---

# Learning Objectives

By the end of this lesson you will be able to:

- Use **adaptive thinking** and **effort** so the model reasons before answering.
- Apply **reflection** and the **evaluator-optimizer** pattern to improve outputs.
- **Ground** self-critique in evidence (tools, tests) rather than vibes.
- Judge when extra reasoning is **worth its cost**.

# Why It Matters

An agent that answers instantly and never checks itself makes avoidable mistakes on hard problems.
Giving it room to **reason** before acting, and to **reflect** on its own output afterward, measurably
improves quality on complex tasks — the way a person does better on a hard question by thinking it
through and then double-checking. But reasoning costs tokens and time, and naive self-critique can just
rubber-stamp errors. This lesson is about doing it well.

# Concept Explanation

### Reasoning before answering

Current Claude models support **adaptive thinking**: the model reasons internally before producing its
answer, deciding how much to think based on difficulty, steered by **effort** (Lesson 3). For hard
steps — planning, math, tricky tool selection — enabling thinking and raising effort tends to improve
correctness. For trivial steps it's wasted spend, so match it to difficulty.

```python
resp = client.messages.create(
    model="claude-opus-5", max_tokens=4096,
    thinking={"type": "adaptive"},
    output_config={"effort": "high"},      # more deliberation for a hard problem
    messages=[{"role": "user", "content": "Find the bug in this function and explain the fix."}],
)
```

### Reflection and self-critique

**Reflection** means having the agent review its own work and revise it: "Here's a draft answer. Now
critique it against these criteria, then produce an improved version." A single reflection pass often
catches errors, missed requirements, or weak reasoning that the first pass introduced.

### The evaluator-optimizer pattern

A structured form of reflection uses **two roles**: an **optimizer** generates a candidate, and an
**evaluator** scores it against explicit criteria and returns feedback; the optimizer revises; repeat
until the evaluator is satisfied (or a cap is hit). It works best when you can state **clear criteria**
for a good answer — the same conditions under which a human editor gives useful feedback.

```text
optimizer → draft ─┐
                   ▼
              evaluator (criteria) → "fails req #2; too long" ─┐
                   ▲                                            │
                   └───────────── revise ───────────────────────┘
                        (stop when it passes or after N rounds)
```

### Ground reflection in evidence

Here's the catch: a model critiquing itself can be **confidently wrong about its own errors** — approving
a flawed answer or "fixing" something that wasn't broken. Reflection is far more reliable when grounded
in **external evidence**: run the tests, execute the code, check the retrieved source, validate against
a schema. "The tests still fail" is a real signal; "on reflection this looks correct" is often just the
model agreeing with itself. Prefer verifiable checks over pure self-assessment.

### Worth the cost?

Reasoning and reflection multiply tokens and latency. They pay off on **hard, high-stakes, verifiable**
tasks and are wasteful on **simple** ones. Use effort and reflection where errors are costly and
checkable; skip them where a single pass is reliably fine — and measure the trade-off (Lesson 16).

# Key Terminology

- **Adaptive thinking** — the model reasons internally before answering, depth steered by effort.
- **Reflection** — an agent reviewing and revising its own output.
- **Self-critique** — the model evaluating its own answer against criteria.
- **Evaluator-optimizer** — a loop where one role generates and another critiques until criteria pass.
- **Grounded verification** — checking work against real evidence (tests, tools, sources).
- **Effort** — the setting that trades reasoning depth against cost/latency.

# Options and Trade-offs

| Decision | Option A | Option B | How to choose |
| -------- | -------- | -------- | ------------- |
| Depth | Answer immediately | Reason first (higher effort) | Reason on hard/high-stakes steps; answer directly on simple ones. |
| Checking | Self-critique only | Ground in tests/tools | Grounded verification is far more trustworthy; self-critique alone can rubber-stamp errors. |
| Loop | Single pass | Evaluator-optimizer loop | Loop when you have clear criteria and errors are costly; cap the rounds. |

# Worked Example

Improving a summary with an evaluator-optimizer loop:

```text
Criteria: ≤ 5 bullet points, covers all key numbers, no claim absent from the source.

Round 1  optimizer → 7 bullets, one number wrong
         evaluator → "too many bullets; the revenue figure contradicts the source"
Round 2  optimizer → 5 bullets, revenue corrected
         evaluator → "passes" → stop
```

The evaluator's feedback is **specific and checkable** (count the bullets, compare the number to the
source), so each round genuinely improves the output. Vague criteria ("make it better") would just
produce vague churn.

# Real World Analogy

Reasoning and reflection are **thinking before you speak, then proofreading before you send**. The extra
moment of thought catches the obvious blunder; the proofread catches the typo. But proofreading your
*own* writing has a well-known blind spot — you read what you meant, not what you wrote — which is why
important documents get a **second reader** (the evaluator) or a **fact-check against sources** (grounded
verification). A spell-checker that only asks "does this look right to you?" isn't much of a check.

# Examples

## Example 1 — Basic: a reflection pass

After drafting an answer, the agent is prompted: "List any requirements you may have missed, then
revise." It notices it forgot to include units and fixes them.

**Why this works:** a targeted self-review catches omissions the first pass glossed over.

## Example 2 — Real-world: grounded reflection in coding

A coding agent writes a function, **runs the tests**, sees two fail, reads the errors, and fixes the
code — looping until tests pass. Its "reflection" is anchored to real test results.

**Why this works:** the feedback is external and objective, so each revision is driven by evidence, not
the model's opinion of itself.

## Example 3 — Pitfall: self-congratulatory reflection

An agent is asked "is your answer correct?" and replies "Yes, it's correct" — while the answer is wrong.
No external check was involved, so reflection just reaffirmed the mistake.

**Why this bites:** unaided self-critique can rubber-stamp errors. Ground the check in something the
model can't simply agree with.

# Common Mistakes

- **Reasoning on everything.** High effort on trivial steps wastes tokens; match depth to difficulty.
- **Trusting self-critique alone.** Models can be confidently wrong about their own errors; verify with
  evidence.
- **Vague evaluation criteria.** "Make it better" yields churn; use specific, checkable criteria.
- **Unbounded reflection loops.** Cap the rounds, or an evaluator-optimizer loop can spin.

# Best Practices

- Turn on **adaptive thinking** and raise **effort** for hard, high-stakes steps; keep it low for simple
  ones.
- Add a **reflection pass** with **specific, checkable criteria**.
- **Ground** verification in tests, tools, and sources — not the model's self-opinion.
- **Cap** evaluator-optimizer rounds and measure whether the extra passes actually help.

# Summary

- **Adaptive thinking** + **effort** let the model reason before answering — valuable on hard steps.
- **Reflection** and the **evaluator-optimizer** loop improve outputs when criteria are clear.
- **Ground** self-critique in real evidence; unaided self-assessment can rubber-stamp errors.
- Extra reasoning **costs** tokens and latency — spend it where errors are costly and checkable.

# Flash Cards

Q: What is adaptive thinking?
A: A mode where the model reasons internally before answering and decides how much to think based on difficulty, with depth steered by the effort setting.

Q: What is the evaluator-optimizer pattern?
A: A loop where an optimizer generates a candidate answer and an evaluator scores it against explicit criteria and gives feedback, and the optimizer revises until it passes or a round cap is hit.

Q: Why must reflection be grounded in external evidence?
A: Because a model critiquing itself can be confidently wrong — approving a flawed answer; checks against tests, tools, or sources give feedback the model can't simply agree away.

Q: When is extra reasoning or reflection worth the cost?
A: On hard, high-stakes, verifiable tasks where errors are costly; it's wasteful on simple tasks that a single pass handles reliably.

Q: Why do vague evaluation criteria undermine reflection?
A: Without specific, checkable criteria the critique produces vague churn rather than genuine, verifiable improvements.

Q: What's a risk of an evaluator-optimizer loop, and how do you manage it?
A: It can spin without converging; cap the number of rounds and stop when the criteria pass.

# Exercises

### Easy
Take an answer the model gave you and prompt it to critique that answer against three specific criteria,
then revise. Compare the revision to the original.

### Medium
Build a two-step evaluator-optimizer for a short writing task: one prompt generates, another scores
against explicit criteria and returns feedback, and the first revises. Cap it at three rounds.

### Challenging
Take a task with an objective check (code with tests, or extraction validated by a schema) and build a
grounded reflection loop: generate, run the real check, feed failures back, and revise until it passes or
a cap. Compare its reliability to a version that only asks the model "is this correct?".

# Further Reading

- Anthropic — *Building effective agents* (evaluator-optimizer): <https://www.anthropic.com/engineering/building-effective-agents>
- Anthropic — *Extended / adaptive thinking*: <https://docs.claude.com/en/docs/build-with-claude/thinking>
- Anthropic — *Effort*: <https://docs.claude.com/en/docs/build-with-claude/effort>
- Anthropic Cookbook: <https://github.com/anthropics/anthropic-cookbook>
