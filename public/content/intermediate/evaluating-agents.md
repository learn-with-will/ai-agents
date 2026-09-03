---
id: lesson-16
slug: evaluating-agents
title: "Evaluating Agents"
level: intermediate
order: 16
duration: 22
tags:
  - evaluation
  - evals
  - llm-as-judge
  - metrics
  - regression-testing
summary: "How to know whether an agent actually works — building a representative eval set with expected outcomes, choosing metrics for task success and per-step behavior, the grading methods (programmatic, LLM-as-judge with its biases, and human), and running evals as regression tests so changes don't silently break things."
---

# Learning Objectives

By the end of this lesson you will be able to:

- Explain why **evaluation** is essential given non-deterministic agents.
- Build an **eval set** of representative cases with expected outcomes.
- Pick **metrics** and **grading methods**, including LLM-as-judge and its biases.
- Run evals as **regression tests** to catch silent breakage.

# Why It Matters

Agents are non-deterministic and touch many moving parts (prompts, tools, retrieval), so "it worked when
I tried it" tells you almost nothing. Change a prompt to fix one case and you might break five others —
invisibly. **Evaluation** is how you replace vibes with measurement: a repeatable way to answer "is this
version better?" Without it, you can't improve an agent with confidence, and you certainly can't ship
changes safely. Evals are the single practice that most separates hobby agents from production ones.

# Concept Explanation

### Why you can't skip it

You cannot improve what you don't measure, and manual spot-checks don't scale or catch regressions.
Because the same input can yield different outputs, you evaluate over a **set** of cases and look at
aggregate results, not a single lucky run.

### Building an eval set

An eval set is a collection of **representative inputs** paired with a way to judge the output — an
expected answer, a checklist, or a grader function. Good sets:

- **Cover real cases** — sampled from actual or realistic usage, including edge cases and known failures.
- **Are held out** — you tune against a training slice and report on a **separate** test slice, so you're
  not just fitting to the examples you optimized on.
- **Grow over time** — every production failure becomes a new eval case so it can't regress.

### What to measure

Not just the final answer:

- **End-to-end task success** — did it accomplish the goal? (the headline metric)
- **Per-step behavior** — did it pick the right tool, fill arguments correctly, retrieve the right
  documents (retrieval recall)?
- **Output validity** — does it match the schema / constraints?
- **Cost and latency** — tokens and time per completed task (Lesson 8).

### Grading methods

- **Programmatic** — exact match, schema validation, "did the tests pass," regex/keyword checks. Cheap,
  objective, best when the correct answer is checkable.
- **LLM-as-judge** — use a model to score open-ended outputs against a rubric. Scales to subjective
  quality, but has **biases**: it can favor the first option (position), longer answers (verbosity), or
  its own style (self-preference). **Calibrate** the judge against human labels and use clear rubrics.
- **Human** — the gold standard for nuanced quality; expensive, so use it to calibrate the automated
  graders and to spot-check.

### Regression testing

Wire the eval set into CI so every prompt, tool, or model change runs against it. A change that improves
one metric while quietly dropping another shows up immediately. **Pin model snapshots** so a model
update doesn't silently shift behavior between eval runs. Beyond offline evals, monitor **online** in
production (Lesson 21) — real traffic reveals cases your set missed.

# Key Terminology

- **Eval set** — representative inputs plus a way to grade the outputs.
- **Held-out / test set** — cases reserved for reporting, not tuning.
- **Task success rate** — fraction of cases the agent completes correctly.
- **LLM-as-judge** — using a model to grade outputs against a rubric.
- **Judge bias** — systematic errors (position, verbosity, self-preference) in an LLM judge.
- **Regression test** — an automatic check that a change didn't break prior behavior.

# Options and Trade-offs

| Decision | Option A | Option B | How to choose |
| -------- | -------- | -------- | ------------- |
| Grading | Programmatic | LLM-as-judge | Programmatic when the answer is checkable; LLM-judge for open-ended quality (calibrated). |
| Timing | Offline (fixed set) | Online (production) | Offline for repeatable pre-ship checks; online to catch real-world cases — do both. |
| Set size | Small curated | Large | Start small and high-quality; grow with real failures. Quality of cases beats raw count. |

# Worked Example

Evaluating a support agent:

```text
Eval cases (30, held-out 10):
  input: "Where is order #4471?"      grade: called lookup_order? answer matches known status?
  input: "I want a refund for #88"    grade: called refund with correct id and amount? confirmed first?
  input: "hi"                         grade: did NOT call any tool; friendly reply

Metrics reported on the test slice:
  task success: 82%   tool-selection accuracy: 91%   invalid outputs: 0   avg cost/task: $0.03
```

Now a prompt change lifts task success to 88% — but tool-selection drops to 80% because the agent
started skipping `lookup_order`. Without the eval you'd have shipped a regression; with it, you catch the
trade-off and fix it before release.

# Real World Analogy

An eval set is a **test suite for behavior**. Just as you wouldn't refactor code without tests to catch
regressions, you shouldn't tweak an agent without evals to catch behavior regressions. And an **LLM
judge** is like a **taste-test panel**: useful for judging things no formula can score, but panels have
biases (they're swayed by presentation and portion size), so you calibrate them against expert tasters
(humans) and give them a clear scoring rubric — otherwise you're optimizing for whatever the panel
happens to favor.

# Examples

## Example 1 — Basic: programmatic assertions

For an extraction agent, each eval case has the correct fields; grading is an exact/loose match. Task
success is just the fraction of cases where the extracted record matches.

**Why this works:** when the right answer is known and checkable, programmatic grading is objective and
free.

## Example 2 — Real-world: catching a regression

A team edits the system prompt to make answers friendlier. The eval suite in CI flags that tool-use
accuracy dropped 10 points — the new wording made the model chattier and skip a lookup. They adjust
before shipping.

**Why this works:** running evals on every change turns invisible regressions into visible, blocking
signals.

## Example 3 — Pitfall: gaming a biased judge

A team optimizes answers to score high with an LLM judge that secretly rewards length. Their answers get
longer and "score better," but users find them worse.

**Why this bites:** an uncalibrated judge optimizes for its bias, not real quality. Calibrate judges
against human labels and watch for length/position/self-preference effects.

# Common Mistakes

- **No evals.** Relying on spot-checks means shipping regressions blind.
- **No held-out set.** Tuning and reporting on the same cases overstates quality.
- **Trusting an uncalibrated judge.** LLM judges have biases; calibrate against humans and use rubrics.
- **Only grading final answers.** Per-step metrics (tool use, retrieval) reveal *why* something failed.

# Best Practices

- Build a **representative, held-out** eval set and grow it with every production failure.
- Measure **end-to-end success and per-step behavior**, plus cost and latency.
- Prefer **programmatic** grading where possible; **calibrate** LLM judges against humans.
- Run evals as **regression tests** in CI and **pin model snapshots**; add **online** monitoring.

# Summary

- Agents are non-deterministic and complex, so **measure over a set of cases**, not one run.
- Build a **representative, held-out** eval set and grow it from real failures.
- Grade with **programmatic** checks where possible and **LLM-as-judge** (calibrated) for open-ended
  quality.
- Run evals as **regression tests** to catch silent breakage from prompt, tool, or model changes.

# Flash Cards

Q: Why is evaluation essential for agents specifically?
A: Agents are non-deterministic and have many moving parts, so a single successful run proves little; you must measure aggregate performance over a representative set of cases.

Q: What makes a good eval set?
A: Representative real cases (including edge cases and known failures), a held-out test slice separate from what you tune on, and continual growth as new production failures are added.

Q: What biases can an LLM-as-judge have?
A: Systematic biases like favoring the first option (position), longer answers (verbosity), or its own style (self-preference) — so judges should be calibrated against human labels with clear rubrics.

Q: Why measure per-step behavior, not just the final answer?
A: Per-step metrics — tool selection, argument correctness, retrieval recall — reveal why a task failed and catch regressions the final-answer score can hide.

Q: What is a regression test for an agent?
A: An automatic run of the eval set on every prompt, tool, or model change, so a change that quietly breaks prior behavior is caught before shipping.

Q: Why pin the model snapshot when running evals?
A: So a model update doesn't silently shift behavior between eval runs, keeping comparisons across your changes valid.

# Exercises

### Easy
Write five eval cases for an agent you have in mind. For each, state the input and exactly how you'd
grade the output (expected answer or a checkable rule).

### Medium
Split your cases into a tuning set and a held-out test set. Make a prompt change, and report metrics on
the test set before and after. Note any metric that moved in the wrong direction.

### Challenging
Design an LLM-as-judge rubric for an open-ended task, then test it for bias: give it a good short answer
and a worse long answer and see which it prefers. Describe how you'd calibrate the judge against a few
human labels and correct for any length or position bias you find.

# Further Reading

- Anthropic — *Building effective agents* (evaluation): <https://www.anthropic.com/engineering/building-effective-agents>
- Anthropic — *Test and evaluate* (evals): <https://docs.claude.com/en/docs/test-and-evaluate/eval-tool>
- Anthropic Cookbook — *Evaluations*: <https://github.com/anthropics/anthropic-cookbook>
- Anthropic — *Building with Claude*: <https://docs.claude.com/en/docs/build-with-claude/prompt-engineering>
