---
id: lesson-22
slug: cost-and-performance-at-scale
title: "Cost and Performance at Scale"
level: advanced
order: 22
duration: 22
tags:
  - prompt-caching
  - batching
  - model-routing
  - rate-limits
  - optimization
summary: "Making agents affordable and fast at production volume — prompt caching and the prefix-stability rules that make it work, batching for bulk jobs, model routing and cascades, concurrency within rate limits, tuning effort, and the discipline of profiling before optimizing and judging cost per completed task."
---

# Learning Objectives

By the end of this lesson you will be able to:

- Use **prompt caching** and keep prefixes stable so it actually hits.
- Apply **batching**, **model routing**, and **concurrency** at scale.
- Respect **rate limits** and handle throttling.
- **Profile before optimizing** and measure cost per completed task.

# Why It Matters

Lesson 8 introduced the cost levers; at production scale they become the difference between a viable
product and an unaffordable one. A prompt-caching mistake can silently cost you 10× on input tokens; a
smart routing scheme can cut a bill in half. The techniques here are how teams run agents over millions
of requests without the economics falling apart — and the recurring theme is **measure, then optimize**.

# Concept Explanation

### Prompt caching, properly

**Prompt caching** lets the API reuse a previously processed **prefix** of your prompt, charging cache
reads at a fraction of normal input (roughly 0.1× as of writing; even less on some models). Because
agents resend a large, stable context (system prompt, tools, long instructions) on every call, caching
that prefix is often the single biggest cost win. But it only works if you understand **prefix
matching**:

- The cache matches from the **start** of the prompt; any byte change *invalidates everything after it*.
- Render order is **tools → system → messages**, so put **stable** content first (frozen system prompt,
  fixed tool list) and **volatile** content (timestamps, per-request data, the user's question) **last**.
- **Verify hits** with `usage.cache_read_input_tokens`; if it's zero across repeated calls, a silent
  invalidator (a `datetime.now()` in the system prompt, an unsorted JSON blob, a varying tool order) is
  defeating the cache.

```python
# Put the big stable block first and mark it cacheable; keep volatile bits after it.
resp = client.messages.create(
    model="claude-opus-5", max_tokens=1024,
    system=[{"type": "text", "text": BIG_STABLE_INSTRUCTIONS,
             "cache_control": {"type": "ephemeral"}}],
    messages=[{"role": "user", "content": user_question}],   # volatile → after the cached prefix
)
# Check resp.usage.cache_read_input_tokens > 0 on repeat calls.
```

### Batching

For non-urgent, high-volume work, the **Batch API** processes requests asynchronously at ~50% off. If
users aren't waiting on each result (bulk classification, nightly enrichment), batching is nearly free
money.

### Model routing and cascades

Route by difficulty (Lesson 8): a cheap model handles the easy majority, a capable model the hard
minority. A **cascade** tries the cheap model first and escalates on low confidence. Two cautions:
measure **cost per completed task**, since a cascade adds calls; and remember **caches are
model-scoped**, so a cascade splitting traffic across models forfeits cache reuse — sometimes one
capable model at **lower effort** beats a cascade.

### Concurrency and rate limits

Independent calls (parallel subagents, batch of documents) should run **concurrently** to cut
wall-clock time — but within your **rate limits** (requests/tokens per minute, by tier). Handle `429
Too Many Requests` with **exponential backoff and retry**, and design so throttling degrades gracefully
rather than dropping work.

### Tune effort, and profile first

Lower **effort** on simple, high-volume steps saves tokens; reserve high effort for hard reasoning. And
above all: **profile before optimizing.** Measure where tokens and latency actually go (per step, per
task), then attack the biggest cost — not the one that's easiest to tweak. Premature micro-optimization
wastes effort on things that don't move the bill.

# Key Terminology

- **Prompt caching** — reusing a processed prefix so repeats cost a fraction of input price.
- **Prefix matching** — the cache matches from the start; any earlier change invalidates the rest.
- **Cache hit** — a request that reads cached tokens (`cache_read_input_tokens > 0`).
- **Batch API** — asynchronous bulk processing at a discount (~50%).
- **Cascade** — try a cheap model first, escalate to a capable one when needed.
- **Rate limit** — the cap on requests/tokens per minute for your tier.

# Options and Trade-offs

| Decision | Option A | Option B | How to choose |
| -------- | -------- | -------- | ------------- |
| Repeated context | No caching | Prompt caching | Cache stable prefixes almost always; verify hits so it's real. |
| Model strategy | Cascade (cheap→capable) | One capable model at lower effort | Measure both per task; cascades forfeit cache reuse and add calls. |
| Bulk work | Real-time | Batch (async, ~50% off) | Batch anything non-urgent; real-time only when a user waits. |

# Worked Example

A classifier runs 1,000,000 times a month with a 20,000-token instruction block and a ~200-token input.

```text
Without caching:  20,200 input tokens × 1e6 calls  → huge input bill (the 20k block paid every time).

With caching (stable 20k block cached, ~0.1× on reads, as of writing):
   The 20k block is charged at a fraction on each repeat; only the ~200-token input is full price.
   → input cost drops toward ~10% of the block's share.  Verify with cache_read_input_tokens.

Add the Batch API (non-urgent) → another ~50% off. Route easy cases to a cheaper model → less still.
```

Same task, a fraction of the cost — by caching the stable prefix, batching, and routing. Note the whole
win depends on keeping that 20k block **byte-identical** across calls; drop a timestamp into it and the
cache never hits.

# Real World Analogy

Prompt caching is **mise en place** in a busy kitchen: you chop the onions and measure the spices once
at the start of service, then every order reuses that prep instead of redoing it from scratch. But it
only works if the prep is *stable* — if the recipe's base changed every order, you couldn't reuse
anything. **Batching** is carpooling non-urgent errands to save trips; **routing** is sending the simple
orders to the quick line and the elaborate ones to the head chef. And no good kitchen re-engineers its
workflow without first watching where the time actually goes.

# Examples

## Example 1 — Basic: cache the system prompt

An agent with a large, fixed system prompt marks it cacheable and puts the user's question after it.
Repeat calls read the prefix from cache, and `cache_read_input_tokens` confirms the hit.

**Why this works:** the expensive, unchanging part is paid once and reused, while only the small
volatile part is full price.

## Example 2 — Real-world: a high-volume pipeline

A support triage pipeline caches its instructions, runs on a cheap model, and batches overnight
backlogs. Cost per ticket falls dramatically with no quality loss on the easy majority; hard tickets
escalate to a capable model.

**Why this works:** stacking caching + cheap model + batching compounds savings, each lever multiplying
the others.

## Example 3 — Pitfall: the cache that never hits

A team adds prompt caching but includes `"Current time: {now}"` at the top of the system prompt. Every
request has a different prefix, so the cache never matches and they pay full price while thinking
they're saving.

**Why this bites:** a single volatile byte in the cached prefix invalidates the whole thing. Keep
volatile content after the cache breakpoint and verify hits.

# Common Mistakes

- **Volatile content in the cached prefix.** A timestamp or per-request id defeats caching silently.
- **Not verifying cache hits.** Assuming caching works without checking `cache_read_input_tokens`.
- **Cascades that cost more.** Extra calls and lost cache reuse can outweigh the cheap-model savings;
  measure per task.
- **Optimizing before profiling.** Tuning the wrong thing wastes effort; find the biggest cost first.

# Best Practices

- **Cache stable prefixes** (tools → system → early context); keep volatile content **last**; verify
  hits.
- **Batch** non-urgent bulk work; **route/cascade** by difficulty and measure per completed task.
- Run independent calls **concurrently** within rate limits; handle **429** with backoff.
- **Profile first**, then optimize the biggest cost; tune **effort** to each step's difficulty.

# Summary

- **Prompt caching** is often the biggest win — but only with a **stable prefix**; volatile content goes
  last and you must **verify hits**.
- **Batching** (~50% off), **model routing/cascades**, and **concurrency** cut cost and latency at scale.
- Respect **rate limits**; handle throttling with backoff; tune **effort** per step.
- **Profile before optimizing** and judge everything by **cost per completed task**.

# Flash Cards

Q: How does prompt caching decide what it can reuse?
A: By prefix matching from the start of the prompt (order: tools, then system, then messages); any byte change earlier invalidates everything after it, so stable content must come first and volatile content last.

Q: How do you confirm prompt caching is actually working?
A: Check usage.cache_read_input_tokens on repeated requests; if it stays zero, a silent invalidator (like a timestamp or unsorted JSON in the prefix) is defeating the cache.

Q: What's a caution about model cascades for cost?
A: They add extra calls and, because caches are model-scoped, forfeit cache reuse across models — so sometimes one capable model at lower effort beats a cheap-to-capable cascade. Measure cost per completed task.

Q: When is the Batch API a good fit and what does it save?
A: For non-urgent, high-volume work where asynchronous processing is acceptable; it discounts input and output by roughly 50%.

Q: Why profile before optimizing?
A: So you attack the biggest actual cost rather than the easiest-to-tweak one; premature micro-optimization wastes effort on things that don't move the bill.

Q: What's the classic prompt-caching bug?
A: Putting volatile content (like the current time or a per-request id) inside the cached prefix, which changes every request and prevents any cache hits.

# Exercises

### Easy
Identify, in a prompt you use, which parts are stable (cacheable) and which are volatile. Describe how
you'd order them so caching can hit.

### Medium
Add prompt caching to an agent with a large system prompt and confirm hits via
`cache_read_input_tokens`. Then deliberately insert a timestamp into the prefix and observe hits drop to
zero.

### Challenging
Profile a high-volume agent: measure where tokens and latency go per step, then apply caching, batching,
and routing. Report the cost-per-task before and after, and explain which lever helped most and why —
including any place a cascade would have hurt due to lost cache reuse.

# Further Reading

- Anthropic — *Prompt caching*: <https://docs.claude.com/en/docs/build-with-claude/prompt-caching>
- Anthropic — *Batch processing*: <https://docs.claude.com/en/docs/build-with-claude/batch-processing>
- Anthropic — *Pricing* (caching & batch rates): <https://docs.claude.com/en/docs/about-claude/pricing>
- Anthropic — *Rate limits*: <https://docs.claude.com/en/api/rate-limits>
