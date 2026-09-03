---
id: lesson-23
slug: deploying-to-production
title: "Deploying Agents to Production"
level: advanced
order: 23
duration: 22
tags:
  - production
  - reliability
  - deployment
  - managed-vs-self-hosted
  - rollout
summary: "Taking an agent from prototype to a dependable service — reliability engineering with retries, timeouts, and idempotency, handling rate limits and model changes, pinning versions, choosing self-hosted versus managed hosting, and rolling out gradually behind eval gates and monitoring with humans in the loop."
---

# Learning Objectives

By the end of this lesson you will be able to:

- Add **reliability** to an agent: retries, timeouts, idempotency, fallbacks.
- Handle **rate limits** and **model changes** safely.
- Choose between **self-hosted** and **managed** deployment.
- **Roll out** gradually behind eval gates, monitoring, and human oversight.

# Why It Matters

A prototype that works on your machine is not a product. Production means **other people depend on it**:
it must handle failures, throttling, bad inputs, model hiccups, and traffic spikes without falling over
or doing harm. This lesson brings together everything — tools, guardrails, evals, observability, cost —
into the engineering that makes an agent trustworthy enough to ship. It's the last mile, and the one
most demos skip.

# Concept Explanation

### Reliability engineering

Agents call external services (the model API, tools), so treat every call as fallible:

- **Retries with backoff** — transient failures (network blips, `429`, `5xx`) should retry with
  exponential backoff, not immediately or forever.
- **Timeouts** — bound every call so a hung request can't stall the whole agent.
- **Idempotency** — make actions safe to retry (Lesson 9) so a retry can't double-charge or double-send.
- **Graceful degradation** — when something fails, degrade to a safe fallback (a cached answer, a
  simpler model, "please try again," a human handoff) rather than crashing or guessing.

### Handling model realities

- **Pin model snapshots** — deploy against a specific model ID so behavior doesn't shift under you when
  a new version ships; upgrade deliberately, re-running your evals first.
- **Rate limits** — respect per-minute request/token caps; queue or shed load under pressure.
- **Refusals and fallbacks** — the model may decline a request or a model may be temporarily
  overloaded; handle these paths (a fallback model or a graceful message) instead of erroring out. Check
  the current mechanisms in the docs **as of writing**.

### Config, secrets, and versioning

Keep **secrets** in a secret manager (never in code), and treat **prompts, tools, and model choice as
versioned artifacts** — a prompt change is a deploy that should be reviewed, tested against evals, and
rollback-able. Config (models, limits, feature flags) belongs outside the code so you can change it
without a full redeploy.

### Self-hosted vs. managed

Two ways to run the agent loop:

- **Self-hosted** — you run the loop and host the tool execution (Claude API + tool use). Maximum
  control; you own reliability, scaling, and the sandbox.
- **Managed** — a managed agents platform runs the loop *and* hosts a per-session sandbox for tool
  execution; you provide the config. Less infrastructure to own; billed for tokens **and** session
  runtime. Choose managed to move fast without building the harness; self-hosted when you need custom
  control or your own compute.

### Rollout and oversight

Don't flip a new agent on for everyone at once:

- **Gate deploys on evals** — the eval suite (Lesson 16) runs in CI; a regression blocks the release.
- **Canary / gradual rollout** — release to a small percentage first, watch the metrics (Lesson 21),
  then expand.
- **Human oversight & incident response** — keep humans in the loop for consequential actions, and have
  a plan (and a kill switch) for when the agent misbehaves in the wild.

# Key Terminology

- **Exponential backoff** — increasing wait between retries to avoid hammering a failing service.
- **Graceful degradation** — falling back to a safe, simpler behavior on failure.
- **Model pinning** — deploying against a specific model snapshot for stable behavior.
- **Managed agents** — a platform that runs the agent loop and hosts tool execution.
- **Canary rollout** — releasing to a small subset before full rollout.
- **Eval gate** — a CI check that blocks deploys failing the eval suite.

# Options and Trade-offs

| Decision | Option A | Option B | How to choose |
| -------- | -------- | -------- | ------------- |
| Hosting | Self-hosted loop | Managed agents | Managed to skip infra and move fast; self-hosted for custom control or your own compute. |
| Model version | Pinned snapshot | Always latest | Pin for stable behavior; upgrade deliberately after re-running evals. |
| Rollout | Big-bang | Canary/gradual | Gradual by default — limit blast radius and watch metrics before expanding. |

# Worked Example

A production-readiness checklist for a support agent:

```text
Reliability:   retries w/ backoff on 429/5xx · timeouts on every call · idempotent actions
Model:         pinned snapshot · fallback model on overload · refusal path handled
Guardrails:    least-privilege tools · human approval for refunds · output checks (Lesson 19-20)
Cost:          prompt caching · cheap model for triage · budget/iteration caps (Lesson 22)
Observability: step-level traces · dashboards · alerts on error/cost/loop spikes (Lesson 21)
Quality gate:  eval suite green in CI before deploy (Lesson 16)
Rollout:       canary 5% → watch metrics → 100% · kill switch ready
Secrets:       in a secret manager · prompts/tools versioned and reviewed
```

Shipping is checking every row, not just "the demo worked." Each item traces back to a lesson — this
checklist *is* the course, assembled for production.

# Real World Analogy

Deploying an agent is like **putting a new aircraft into commercial service**. The prototype flew, but
before it carries passengers it needs redundancy (retries, fallbacks), tested emergency procedures
(incident response, kill switch), a maintenance and versioning regime (pinned models, reviewed changes),
instruments and monitoring (observability), and a gradual introduction on limited routes (canary) before
the full schedule. "It flew once in a test" is where the work *begins*, not ends.

# Examples

## Example 1 — Basic: a reliable call wrapper

Every model/tool call goes through a wrapper that adds a timeout and retries `429`/`5xx` with
exponential backoff. Transient failures no longer break runs.

**Why this works:** isolating flakiness in one wrapper makes the whole agent resilient to the inevitable
transient errors of networked services.

## Example 2 — Real-world: eval-gated canary rollout

A team ships a prompt change: CI runs the eval suite (must pass), then the change goes to 5% of traffic
while dashboards watch quality and cost. Metrics hold, so it expands to 100%; a regression would have
triggered rollback.

**Why this works:** eval gates catch regressions pre-deploy and canaries limit the blast radius of
anything the evals missed.

## Example 3 — Pitfall: the unpinned, unmonitored deploy

An agent runs against "latest" with no eval gate or monitoring. A model update subtly changes tool-use
behavior, quality drops, and no one notices until customers complain.

**Why this bites:** without pinning, evals, and monitoring, behavior can shift silently and failures go
undetected. Production needs all three.

# Common Mistakes

- **No retries/timeouts.** Transient failures and hung calls break runs that should have recovered.
- **Running against "latest."** Model updates can shift behavior; pin and upgrade deliberately.
- **No eval gate or monitoring.** Regressions ship and failures go unnoticed.
- **Big-bang rollout.** Releasing to everyone at once maximizes the blast radius of a bad change.

# Best Practices

- Wrap calls with **timeouts and backoff retries**; make actions **idempotent**; degrade **gracefully**.
- **Pin** model snapshots; handle **rate limits, overload, and refusals**; version prompts/tools.
- Choose **managed vs. self-hosted** deliberately; keep **secrets** in a secret manager.
- **Gate on evals**, roll out via **canary**, monitor, keep **humans in the loop**, and have a **kill
  switch**.

# Summary

- Production means dependable: add **retries, timeouts, idempotency, and graceful degradation**.
- **Pin** model versions and handle **rate limits, overload, and refusals**; version prompts and tools.
- Pick **self-hosted** (own the loop) or **managed** (platform runs the loop and sandbox) to fit your
  needs.
- **Gate deploys on evals**, roll out **gradually**, monitor, and keep **human oversight** with a kill
  switch.

# Flash Cards

Q: What reliability techniques should wrap an agent's external calls?
A: Timeouts on every call, retries with exponential backoff on transient failures (429/5xx), idempotent actions so retries are safe, and graceful degradation to a safe fallback on failure.

Q: Why pin a model snapshot in production?
A: So the agent's behavior stays stable and doesn't shift unexpectedly when a new model version ships; you then upgrade deliberately after re-running your evals.

Q: What's the difference between self-hosted and managed agent deployment?
A: Self-hosted means you run the agent loop and host tool execution yourself; managed means a platform runs the loop and hosts a per-session sandbox for tools, billing tokens plus session runtime.

Q: What is a canary rollout and why use it?
A: Releasing a change to a small percentage of traffic first and watching metrics before expanding, so the blast radius of a bad change is limited.

Q: What is an eval gate?
A: A CI check that runs the eval suite on every change and blocks the deploy if it regresses, catching quality drops before they reach users.

Q: Why is 'the demo worked' not enough to ship?
A: Production adds real dependents and failure modes — throttling, transient errors, model changes, bad inputs — so you need reliability, guardrails, evals, monitoring, and a safe rollout, not just a successful demo.

# Exercises

### Easy
List the production-readiness items you'd require before shipping an agent, grouped into reliability,
safety, cost, and observability. Tie each to an earlier lesson.

### Medium
Write a wrapper for model/tool calls that adds a timeout and retries `429`/`5xx` with exponential
backoff. Describe how you'd make a state-changing tool idempotent.

### Challenging
Design a rollout plan for a new agent version: the eval gate in CI, a canary schedule, the metrics that
would trigger rollback, how you handle model overload/refusals with a fallback, and a kill switch. Note
whether you'd self-host or use a managed platform and why.

# Further Reading

- Anthropic — *Building effective agents*: <https://www.anthropic.com/engineering/building-effective-agents>
- Anthropic — *Managed Agents*: <https://docs.claude.com/en/docs/managed-agents/overview>
- Anthropic — *Rate limits*: <https://docs.claude.com/en/api/rate-limits>
- Anthropic — *Models overview* (snapshots & versioning): <https://docs.claude.com/en/docs/about-claude/models/overview>
