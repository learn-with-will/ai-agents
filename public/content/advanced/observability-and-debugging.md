---
id: lesson-21
slug: observability-and-debugging
title: "Observability and Debugging"
level: advanced
order: 21
duration: 20
tags:
  - observability
  - tracing
  - logging
  - debugging
  - monitoring
summary: "Seeing inside an agent so you can fix it — why non-deterministic, multi-step agents are hard to debug, how tracing records every step (prompt, model output, tool call, result, tokens, latency), how to read a trace to find where a run went wrong, and how production monitoring and feedback loops catch problems in the wild."
---

# Learning Objectives

By the end of this lesson you will be able to:

- Explain why agents are **hard to debug** and why observability matters.
- **Trace** an agent run: capture each step's prompt, output, tool call, and metrics.
- Use a trace to **find where** a run went wrong.
- Set up production **monitoring** and feedback loops.

# Why It Matters

When an agent gives a wrong answer or takes a bad action, "why?" is a genuinely hard question: it ran
many steps, called several tools, and might behave differently on a re-run. Without visibility into what
happened *inside* the run, you're debugging blind. **Observability** — tracing, logging, and monitoring
— is what turns "it sometimes messes up" into "on step 3 it picked the wrong tool because retrieval
returned an empty result." It's the difference between fixing agents and guessing at them.

# Concept Explanation

### Why agents are hard to debug

Three properties compound: agents are **non-deterministic** (a bug may not reproduce), **multi-step**
(the failure could be in any of a dozen steps), and **stateful** (the error may stem from context built
up earlier). A single final output tells you *that* it failed, not *where* or *why*.

### Tracing a run

A **trace** is a structured record of everything an agent did in one run. For each step, capture:

```text
step 3
  prompt sent:     [system + history + tool results]   (or a hash/reference)
  model output:    text + any tool_use blocks
  stop_reason:     tool_use
  tool called:     search_docs({"query": "refund policy"})
  tool result:     []   ← empty!
  tokens:          input 4,120  output 180
  latency:         0.9s
```

Do this for every step and you can *watch the agent think*. Include tool inputs and outputs, token
usage, latency, and `stop_reason` — the empty `search_docs` result above instantly explains a bad final
answer.

### Logging and structured traces

Emit **structured** logs (JSON, not free text) with a **run/trace id** so all of a run's steps
correlate, and so you can filter and aggregate across runs. Mature setups use tracing tools built for
LLM apps (many speak the OpenTelemetry standard) and provider dashboards (e.g. the Claude Console) to
view runs, token usage, and errors — but even simple structured logging beats none.

### Debugging with traces

To debug a failure: pull its trace, walk the steps to the first thing that went wrong (a bad tool call,
an empty retrieval, a misread result), and fix *that* — not the symptom at the end. **Replaying** a
saved trace (feeding the same inputs) helps reproduce non-deterministic bugs, and comparing a failing
run against your eval set (Lesson 16) shows whether it's a one-off or a pattern.

### Production monitoring

Offline traces aren't enough — real traffic surprises you. In production, monitor **cost, latency, error
rates, tool failure rates, guardrail triggers, and loop lengths**, and alert on anomalies (a spike in
iterations or spend often means an agent is stuck or under attack). Capture **user feedback** and real
failures and feed them back into your eval set, closing the loop from Lesson 16.

# Key Terminology

- **Observability** — the ability to understand a system's internal state from its outputs.
- **Trace** — a structured record of every step in one agent run.
- **Span/step** — one unit of work in a trace (a model call, a tool call).
- **Structured logging** — machine-readable logs (e.g. JSON) with correlating ids.
- **Replay** — re-running a saved trace's inputs to reproduce behavior.
- **Monitoring** — tracking metrics and alerting on anomalies in production.

# Options and Trade-offs

| Decision | Option A | Option B | How to choose |
| -------- | -------- | -------- | ------------- |
| Detail | Trace every step fully | Log final output only | Full traces for debuggability; final-only is nearly useless for multi-step failures. |
| Volume | Trace all runs | Sample | Trace all in dev and for errors; sample high-volume production to control cost/noise. |
| Tooling | Dedicated LLM-tracing tool | Roll your own logs | Dedicated tools save time at scale; structured logs are a fine start. |

# Worked Example

A user reports the agent gave a wrong refund policy. You pull the trace:

```text
step 1  user asks about refund policy
step 2  model → tool_use search_docs({"query": "returns"})   ← queried "returns", not "refund"
step 3  tool result: [] (no matches)
step 4  model → answers from its own priors (wrong)          ← hallucinated because retrieval was empty
```

The trace pinpoints the root cause: a poor query led to empty retrieval, and the agent answered
ungrounded instead of saying "I don't know." The fix isn't the final wording — it's improving the
retrieval query and adding a "no results → say you don't know" rule. Without the trace, you'd have
guessed.

# Real World Analogy

Observability is the **flight data recorder** of an agent. When something goes wrong, you don't just
have "the plane had a problem" — you have a second-by-second record of every instrument and control
input, so investigators can find the exact moment and cause. A trace is that black box for an agent run;
monitoring is the cockpit dashboard watching the gauges in real time so you notice trouble *before* it
becomes a crash.

# Examples

## Example 1 — Basic: log every step

An agent logs each step's tool call, arguments, result, and token count with a shared run id. When a run
misbehaves, the developer reads its steps and sees exactly what happened.

**Why this works:** step-level, correlated logs make a multi-step run inspectable instead of opaque.

## Example 2 — Real-world: tracing catches wrong tool selection

Traces across many runs reveal the agent frequently calls `search` when it should call `lookup_order`.
The team improves the tool descriptions, and the metric recovers — a fix found by aggregating traces,
not by staring at one output.

**Why this works:** aggregated observability surfaces systematic issues that single runs hide.

## Example 3 — Pitfall: only logging the final answer

An agent logs just its final reply. When it fails intermittently, there's no record of the steps, tool
results, or context — so the bug can't be reproduced or located, and "fixes" are guesses.

**Why this bites:** the final output is the *symptom*. Without step-level traces you can't find the
cause of a multi-step, non-deterministic failure.

# Common Mistakes

- **Logging only the final output.** You lose the ability to locate multi-step failures.
- **Unstructured logs without run ids.** You can't correlate a run's steps or aggregate across runs.
- **No production monitoring.** Cost spikes, stuck loops, and rising error rates go unnoticed.
- **Not feeding failures back.** Real failures should become eval cases so they can't silently recur.

# Best Practices

- **Trace every step**: prompt, output, tool call/args/result, tokens, latency, and `stop_reason`.
- Use **structured logs with run ids**; adopt an LLM-tracing tool as you scale.
- **Monitor** cost, latency, error and tool-failure rates, guardrail triggers, and loop lengths; alert
  on anomalies.
- **Replay** traces to reproduce bugs and **feed real failures back** into your eval set.

# Summary

- Agents are **non-deterministic, multi-step, and stateful**, so a final output alone can't be debugged.
- A **trace** records every step (prompt, output, tool call/result, tokens, latency) — enough to see
  *where* a run went wrong.
- Use **structured logs with run ids** and, at scale, dedicated tracing tools and dashboards.
- **Monitor** production metrics, alert on anomalies, and turn real failures into eval cases.

# Flash Cards

Q: Why are agents especially hard to debug?
A: They're non-deterministic (bugs may not reproduce), multi-step (the failure could be in any step), and stateful (errors can stem from earlier context) — so a single final output doesn't reveal where or why it failed.

Q: What should a trace capture for each step?
A: The prompt sent, the model's output (including tool_use blocks), the stop_reason, each tool call with its arguments and result, and metrics like token usage and latency.

Q: How do you use a trace to debug a failure?
A: Walk the steps to the first thing that actually went wrong (a bad tool call, empty retrieval, misread result) and fix that root cause, rather than patching the final symptom.

Q: Why log with a structured format and a run id?
A: So all of a run's steps correlate and you can filter and aggregate across many runs to find systematic issues — free-text logs without ids can't be correlated.

Q: What should you monitor in production?
A: Cost, latency, error and tool-failure rates, guardrail triggers, and loop lengths, with alerts on anomalies like a spike in iterations or spend that signals a stuck or attacked agent.

Q: How do observability and evaluation connect?
A: Real failures found through monitoring should be captured and added to the eval set, closing the loop so the same failure is caught automatically in the future.

# Exercises

### Easy
List the fields you'd record for each step of an agent trace. For a hypothetical run that gave a wrong
answer, which field would you check first and why?

### Medium
Add structured, step-level logging (with a run id) to a small agent. Trigger a failure and use the log
to identify which step caused it.

### Challenging
Design a production monitoring plan for an agent: the metrics to track, the anomaly conditions that
should alert, and a pipeline that turns flagged real-world failures into new eval cases. Include how
you'd sample traces to control cost while keeping enough visibility.

# Further Reading

- Anthropic — *Claude Console* (usage & logs): <https://docs.claude.com/en/docs/get-started>
- Anthropic — *Building effective agents*: <https://www.anthropic.com/engineering/building-effective-agents>
- OpenTelemetry — *Observability primer*: <https://opentelemetry.io/docs/concepts/observability-primer/>
- Anthropic Cookbook: <https://github.com/anthropics/anthropic-cookbook>
